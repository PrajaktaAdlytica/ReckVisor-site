import { PageShell } from "../components";

export const metadata = {
  title: "Terms | ReckVisor",
};

export default function TermsPage() {
  return (
    <PageShell>
      <section className="subhero simple-subhero">
        <p className="eyebrow">Terms</p>
        <h1>Commercial terms for serious infrastructure software.</h1>
        <p>
          ReckVisor terms are structured for B2B SaaS deployments across GPU
          cloud, AI lab, colocation, and enterprise infrastructure teams.
        </p>
      </section>
    </PageShell>
  );
}
