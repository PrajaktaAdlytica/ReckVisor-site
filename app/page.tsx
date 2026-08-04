import {
  AboutSection,
  CTASection,
  EntranceHero,
  FAQSection,
  FeatureGrid,
  FundingAnnouncement,
  Hero,
  HeroSpotlight,
  PageShell,
  PricingSection,
  ProductOverview,
  SolutionsSection,
  Testimonials,
  TrustedBy,
  VideoButton,
  WorkflowSection,
} from "./components";

export default function Home() {
  return (
    <PageShell>
      <EntranceHero />
      <FundingAnnouncement />
      <HeroSpotlight />
      <Hero />
      <TrustedBy />
      <ProductOverview />
      <FeatureGrid />
      <WorkflowSection />
      <SolutionsSection />
      <Testimonials />
      <PricingSection />
      <AboutSection />
      <FAQSection />
      <section className="section walkthrough-section">
        <div>
          <p className="eyebrow">Product walkthrough</p>
          <h2>See how a thermal event becomes inventory context, incident response, and capacity learning.</h2>
        </div>
        <VideoButton />
      </section>
      <CTASection />
    </PageShell>
  );
}
