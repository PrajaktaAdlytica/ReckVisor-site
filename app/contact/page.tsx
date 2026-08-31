import { CTASection, DemoForm, PageShell } from "../components";

export const metadata = {
  title: "Contact | Rackvisor",
  description: "Contact Rackvisor for AI infrastructure data center operations software.",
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
            problem you want Rackvisor to solve first.
          </p>
          <div className="contact-cards">
            <article>
              <strong>Sales</strong>
              <a href="mailto:sales@rackvisor.com">sales@rackvisor.com</a>
            </article>
            <article>
              <strong>Company</strong>
              <span>PO Box 34032, Truckee, CA 96160, USA</span>
              <a href="tel:+15305874181">530 587 4181</a>
            </article>
          </div>
        </div>
        <DemoForm />
      </section>
      <CTASection />
    </PageShell>
  );
}
