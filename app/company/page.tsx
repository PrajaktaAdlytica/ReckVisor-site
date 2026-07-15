import { AboutSection, CTASection, PageShell } from "../components";

export const metadata = {
  title: "Company | ReckVisor",
  description:
    "ReckVisor is a Poland and EU-based AI infrastructure data center ops startup.",
};

export default function CompanyPage() {
  return (
    <PageShell>
      <section className="subhero simple-subhero">
        <p className="eyebrow">Company</p>
        <h1>We are building the operating layer for AI data centers.</h1>
        <p>
          GPU infrastructure is now physical, financial, and customer-critical.
          ReckVisor gives the teams behind it a precise shared system of record.
        </p>
      </section>
      <AboutSection />
      <section className="section company-grid">
        <article>
          <h2>Mission</h2>
          <p>
            Help infrastructure teams make faster, calmer decisions when racks,
            power, cooling, capacity, incidents, and customer promises collide.
          </p>
        </article>
        <article>
          <h2>Origin</h2>
          <p>
            ReckVisor is based in Warsaw, Poland, and built for European operators
            that care about reliability, auditability, energy awareness, and trust.
          </p>
        </article>
        <article>
          <h2>Point of view</h2>
          <p>
            AI infrastructure cannot be run from screenshots and spreadsheets.
            The next DCIM platform must understand GPUs, customers, incidents,
            and physical constraints together.
          </p>
        </article>
      </section>
      <CTASection />
    </PageShell>
  );
}
