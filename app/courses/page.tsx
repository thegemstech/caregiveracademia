import { Intro, Enquire } from "@/components/ui";
import Directory from "@/components/directory";
import { More, Rich } from "@/components/rich";
import { need, pageMeta } from "@/lib/meta";
export const generateMetadata = () =>
  pageMeta("courses", "/images/practical-760.webp");
export default async function Page() {
  const page = await need("courses");
  return (
    <>
      <Intro label="Courses" title={page.title}>
        <Rich nodes={page.lead} />
      </Intro>
      <Directory />
      <More sections={page.sections} />
      <Enquire title="Unsure where to start?" />
    </>
  );
}
