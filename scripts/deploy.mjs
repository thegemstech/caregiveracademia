/**
 * Puts the site on a server in its own Docker container.
 *   npm run deploy                  a review copy that search engines skip
 *   npm run deploy -- --public      a copy that search engines may list
 * The build runs on this computer. The server only receives the finished site.
 * If the new version does not answer, the previous one is started again.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

// The server's address stays out of the code: see .env.deploy in the README.
if (existsSync(".env.deploy")) process.loadEnvFile(".env.deploy");
const host = process.env.DEPLOY_HOST;
const sshPort = process.env.DEPLOY_SSH_PORT || "22";
const port = process.env.DEPLOY_PORT || "5000";
if (!host) throw new Error("Set DEPLOY_HOST in .env.deploy, like user@server.");
const name = "caregiver-butwal";
const version = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
if (!/^\d+$/.test(port)) throw new Error("DEPLOY_PORT must be a number.");

function run(command, args, options = {}) {
  const { status, error } = spawnSync(command, args, {
    stdio: "inherit",
    ...options,
  });
  if (error) console.error(error.message);
  if (status !== 0) {
    console.error("\nStopped at: " + command + " " + args[0]);
    process.exit(1);
  }
}

console.log("Building version " + version);
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
run(process.execPath, [next, "build", "--webpack"], {
  env: {
    ...process.env,
    STANDALONE: "true",
    NEXT_PUBLIC_PREVIEW: String(!process.argv.includes("--public")),
  },
});

const box = ".next/deploy";
rmSync(box, { recursive: true, force: true });
mkdirSync(box);
cpSync(".next/standalone", box + "/app", { recursive: true });
cpSync(".next/static", box + "/app/.next/static", { recursive: true });
cpSync("public", box + "/app/public", { recursive: true });
// Settings are already inside the build, so no .env file leaves this computer.
for (const file of [".env", ".env.local", ".env.production"])
  rmSync(box + "/app/" + file, { force: true });
if (!existsSync(box + "/app/server.js"))
  throw new Error("The build has no server.js.");
writeFileSync(
  box + "/Dockerfile",
  `FROM node:24-alpine
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
WORKDIR /app
COPY --chown=node:node app ./
USER node
CMD ["node", "server.js"]
`,
);
run("tar", ["-czf", "site.tgz", "Dockerfile", "app"], { cwd: box });

console.log("Sending it to the server");
const file = "/tmp/" + name + "-" + version + ".tgz";
run("scp", ["-q", "-P", sshPort, "site.tgz", host + ":" + file], { cwd: box });

const remote = `set -eu
work=$(mktemp -d)
trap 'rm -rf "$work" "${file}"' EXIT
tar -xzf "${file}" -C "$work"
docker build -q -t ${name}:${version} "$work"
answers() {
  for i in $(seq 1 30); do
    curl -fs -o /dev/null -m 5 "http://127.0.0.1:$1/fees/" && return 0
    sleep 1
  done
  return 1
}
start() {
  docker run -d --name "$1" -p "$2" --restart unless-stopped --memory 512m \\
    --cap-drop ALL --security-opt no-new-privileges \\
    --log-opt max-size=10m --log-opt max-file=3 ${name}:${version} > /dev/null
}
# Try the new version privately first.
docker rm -f ${name}-try > /dev/null 2>&1 || true
start ${name}-try 127.0.0.1:0:3000
try=$(docker port ${name}-try 3000 | head -1 | sed 's/.*://')
if ! answers "$try"; then
  docker logs --tail 30 ${name}-try; docker rm -f ${name}-try > /dev/null
  echo "The new version did not start. The old one was not touched."; exit 1
fi
docker rm -f ${name}-try > /dev/null
docker rm -f ${name}-old > /dev/null 2>&1 || true
if docker inspect ${name} > /dev/null 2>&1; then
  docker stop ${name} > /dev/null; docker rename ${name} ${name}-old
fi
if start ${name} ${port}:3000 && answers ${port}; then
  docker rm -f ${name}-old > /dev/null 2>&1 || true
else
  docker logs --tail 30 ${name} || true
  docker rm -f ${name} > /dev/null 2>&1 || true
  if docker inspect ${name}-old > /dev/null 2>&1; then
    docker rename ${name}-old ${name}; docker start ${name} > /dev/null
  fi
  echo "The new version failed, so the previous one is back."; exit 1
fi
# Keep this version and the one before it.
docker images ${name} --format '{{.Tag}}' | sort -r | tail -n +3 | while read -r tag; do
  docker rmi ${name}:$tag > /dev/null || true
done
echo "Running: ${name} ${version}"
`;
run("ssh", ["-p", sshPort, host, "bash -s"], {
  input: remote,
  stdio: ["pipe", "inherit", "inherit"],
});
rmSync(box, { recursive: true, force: true });
console.log("Open http://" + host.split("@").pop() + ":" + port + "/");
