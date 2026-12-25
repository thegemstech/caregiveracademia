import { Suspense } from "react";
import { Intro } from "@/components/ui";
import { Admission, AdmissionForm } from "@/components/enquiry";
import { More, Rich } from "@/components/rich";
import { need, pageMeta } from "@/lib/meta";
export const generateMetadata = () =>
  pageMeta("admissions", "/images/students-760.webp");
export default async function Page() {
  const page = await need("admissions");
  const [options, portal, ...more] = page.sections;
  return (
    <>
      <Intro label="Admissions" title={page.title}>
        <Rich nodes={page.lead} />
      </Intro>
      <Suspense fallback={<AdmissionForm options={options} portal={portal} />}>
        <Admission options={options} portal={portal} />
      </Suspense>
      <More sections={more} />
    </>
  );
}
