import { PageShell } from "../components";

export const metadata = {
  title: "Privacy | ReckVisor",
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="subhero simple-subhero">
        <p className="eyebrow">Privacy</p>
        <h1>Privacy for infrastructure teams that need trust by default.</h1>
        <p>
          ReckVisor is designed for USA-based and global infrastructure operators
          with clear data handling, access controls, and audit-ready workflows.
        </p>
      </section>
    </PageShell>
  );
}
