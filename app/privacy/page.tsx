import { Policy } from "@/components/policy";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () => pageMeta("privacy");
export default function Page() {
  return <Policy slug="privacy" />;
}
