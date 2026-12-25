import Advisory from "@/components/advisory";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = () =>
  pageMeta("education-consultant", "/images/advice-760.webp");
export default function Page() {
  return (
    <Advisory
      slug="education-consultant"
      labels={["Education counselling", "Before a referral"]}
      button="Ask about further study"
      enquiry="Hello Caregiver Academia Butwal, could you tell me about education counselling and any separate fees for further study advice?"
    />
  );
}
