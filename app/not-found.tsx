import { Action, Sweep } from "@/components/ui";
export default function Missing() {
  return (
    <section className="paper">
      <div className="wrap section text-center">
        <p className="eyebrow mb-4">Error 404</p>
        <h1>
          We couldn’t find that <Sweep>page</Sweep>
        </h1>
        <div className="actions justify-center mt-12">
          <Action href="/courses" className="btn">
            Find a course
          </Action>
          <Action href="/contact">Contact Butwal</Action>
        </div>
      </div>
    </section>
  );
}
