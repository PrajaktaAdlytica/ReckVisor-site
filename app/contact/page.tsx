import { CTASection, DemoForm, PageShell } from "../components";

export const metadata = {
  title: "Contact | ReckVisor",
  description: "Contact ReckVisor for AI infrastructure data center operations software.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="subhero contact-layout">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Talk to the team building AI infrastructure data center ops.</h1>
          <p>
            Send us your rack count, sites, current tooling, and the operational
            problem you want ReckVisor to solve first.
          </p>
          <div className="contact-cards">
            <article>
              <strong>Sales</strong>
              <a href="mailto:sales@reckvisor.com">sales@reckvisor.com</a>
            </article>
            <article>
              <strong>Company</strong>
              <span>3823 Church Place, Athens, ATT 10557, Greece</span>
              <a href="tel:+12628751631">262 875 1631</a>
            </article>
          </div>
        </div>
        <DemoForm />
      </section>
      <CTASection />
    </PageShell>
  );
}
