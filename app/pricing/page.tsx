import { CTASection, PageShell, PricingSection } from "../components";

export const metadata = {
  title: "Pricing | ReckVisor",
  description:
    "Demo-led pricing for ReckVisor Inventory, Incidents, and Capacity across GPU cloud, AI lab, colocation, and enterprise infrastructure teams.",
};

export default function PricingPage() {
  return (
    <PageShell>
      <section className="subhero simple-subhero">
        <p className="eyebrow">Pricing</p>
        <h1>Pricing built around sites, racks, and operational maturity.</h1>
        <p>
          ReckVisor pricing reflects the number of facilities, racks, integrations,
          users, and modules your AI infrastructure operations team needs.
        </p>
      </section>
      <PricingSection full />
      <CTASection />
    </PageShell>
  );
}
