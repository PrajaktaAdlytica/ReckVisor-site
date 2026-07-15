import { PageShell } from "../components";

export const metadata = {
  title: "Security | ReckVisor",
};

export default function SecurityPage() {
  return (
    <PageShell>
      <section className="subhero simple-subhero">
        <p className="eyebrow">Security</p>
        <h1>Controls for operationally sensitive infrastructure data.</h1>
        <p>
          ReckVisor supports security reviews with SSO-ready architecture,
          role-aware workflows, audit trails, and data minimization practices.
        </p>
      </section>
    </PageShell>
  );
}
