const days = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];
const name = (i: number) => days[i][0].toUpperCase() + days[i].slice(1);
export type Hours = { open: number[]; from: number; to: number };

/** Reads text such as "Sunday–Friday, 7 am–6 pm". Minutes are optional. */
export function readHours(text: string): Hours | undefined {
  const found = [
    ...text.toLowerCase().matchAll(/\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*/g),
  ].map((m) => days.findIndex((d) => d.startsWith(m[1])));
  const times = [
    ...text.toLowerCase().matchAll(/(\d{1,2})(?::(\d\d))?\s*([ap])\.?m/g),
  ].map(
    ([, h, m, half]) =>
      ((Number(h) % 12) + (half === "p" ? 12 : 0)) * 60 + Number(m || 0),
  );
  if (found.length !== 2 || times.length !== 2 || times[0] >= times[1])
    return undefined;
  const open = [];
  for (let d = found[0]; ; d = (d + 1) % 7) {
    open.push(d);
    if (d === found[1]) break;
  }
  return { open, from: times[0], to: times[1] };
}
const clock = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return (
    (h % 12 || 12) +
    (m ? ":" + String(m).padStart(2, "0") : "") +
    (h < 12 ? " am" : " pm")
  );
};
/** Open or closed right now, in Nepal time. */
export function status({ open, from, to }: Hours, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)!.value;
  const today = days.indexOf(part("weekday").toLowerCase());
  const minute = Number(part("hour")) * 60 + Number(part("minute"));
  if (open.includes(today) && minute < to)
    return minute >= from
      ? { open: true, text: "Usually open now, until " + clock(to) }
      : { open: false, text: "Closed now, opens at " + clock(from) };
  let wait = 1;
  while (!open.includes((today + wait) % 7)) wait++;
  return {
    open: false,
    text:
      "Closed now, opens " +
      (wait === 1 ? "tomorrow" : name((today + wait) % 7)) +
      " " +
      clock(from),
  };
}
/** The opening hours format search engines read. */
export function schemaHours({ open, from, to }: Hours) {
  const time = (m: number) =>
    [Math.floor(m / 60), m % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
  const short = (d: number) => name(d).slice(0, 2);
  return (
    short(open[0]) +
    "-" +
    short(open.at(-1)!) +
    " " +
    time(from) +
    "-" +
    time(to)
  );
}
