import { DemoForm, PageShell, ProductVisual } from "../components";

export const metadata = {
  title: "Contact Sales | ReckVisor",
  description:
    "Contact ReckVisor about GPU cloud, AI lab, colocation, or enterprise infrastructure operations.",
};

export default function DemoPage() {
  return (
    <PageShell>
      <section className="subhero demo-layout">
        <div>
          <p className="eyebrow">Contact sales</p>
          <h1>Bring your AI data center operating model into one room.</h1>
          <p>
            We will walk through your inventory, incident, and capacity workflows
            and show where ReckVisor can replace disconnected tools.
          </p>
          <ProductVisual productKey="capacity" />
        </div>
        <DemoForm />
      </section>
    </PageShell>
  );
}
