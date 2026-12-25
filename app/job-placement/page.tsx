import Advisory from "@/components/advisory";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () =>
  pageMeta("job-placement", "/images/students-760.webp");
export default function Page() {
  return (
    <Advisory
      slug="job-placement"
      labels={["Student services", "After your course"]}
      button="Ask about career support"
      enquiry="Hello Caregiver Academia Butwal, could you tell me about career support after training?"
    />
  );
}
