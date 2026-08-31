import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowRight,
  AtSign,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  Circle,
  BookOpen,
  Download,
  GitBranch,
  Gauge,
  Menu,
  Play,
  Server,
  Shield,
  Snowflake,
  Sparkles,
  Video,
  Wand2,
  Zap,
} from "lucide-react";
import {
  faqs,
  featureCards,
  navProducts,
  opsIcons,
  platformRows,
  pricingPlans,
  productDetails,
  solutions,
  stats,
  testimonials,
  timeline,
  trustNames,
} from "./site-data";

type ProductKey = keyof typeof productDetails;

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="logo" href="/" aria-label="ReckVisor home">
      <span className="logo-mark" aria-hidden="true">
        <img src="/reckvisor-mark.svg" alt="" />
      </span>
      {!compact && <span className="logo-word">ReckVisor</span>}
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <Logo />
        <details className="mobile-nav">
          <summary className="mobile-menu" aria-label="Open navigation">
            <Menu size={18} />
          </summary>
          <div className="mobile-nav-panel">
            <Link href="/#platform">Platform</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/news/rackvisor-550k-tiphub-funding">News</Link>
            <Link href="/company">Company</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/sign-in">Sign in</Link>
            <Link className="button button-small" href="/contact">Contact sales</Link>
          </div>
        </details>
        <div className="nav-links">
          <div className="nav-item">
            <button className="nav-trigger">
              Product <ChevronDown size={14} />
            </button>
            <div className="dropdown product-dropdown">
              {navProducts.map((item) => {
                const Icon = item.icon;
                return (
                  <Link href={item.href} key={item.slug} className="dropdown-card">
                    <Icon size={18} />
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.description}</small>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="nav-item">
            <button className="nav-trigger">
              Solutions <ChevronDown size={14} />
            </button>
            <div className="dropdown solutions-dropdown">
              {solutions.map((item) => {
                const Icon = item.icon;
                return (
                  <Link href={item.href} key={item.name} className="dropdown-card">
                    <Icon size={18} />
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.description}</small>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
          <Link href="/#platform">Platform</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/news/rackvisor-550k-tiphub-funding">News</Link>
          <Link href="/company">Company</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="nav-actions">
          <Link className="text-link" href="/sign-in">
            Sign in
          </Link>
          <Link className="button button-small" href="/contact">
            Contact sales
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            AI infrastructure data center ops for GPU clouds, AI labs, colocation teams,
            and enterprise infrastructure leaders.
          </p>
          <div className="socials" aria-label="Social links">
            <Link href="https://www.linkedin.com/company/rackvisor/" aria-label="Rackvisor on LinkedIn">
              <BadgeCheck size={18} />
            </Link>
            <Link href="https://x.com" aria-label="X">
              <AtSign size={18} />
            </Link>
            <Link href="https://www.youtube.com" aria-label="YouTube">
              <Video size={18} />
            </Link>
            <Link href="https://github.com" aria-label="GitHub">
              <GitBranch size={18} />
            </Link>
          </div>
        </div>
        <FooterColumn
          title="Product"
          links={navProducts.map((item) => ({ label: item.name, href: item.href }))}
        />
        <FooterColumn
          title="Solutions"
          links={solutions.map((item) => ({ label: item.name, href: item.href }))}
        />
        <FooterColumn
          title="Company"
          links={[
            { label: "Funding announcement", href: "/news/rackvisor-550k-tiphub-funding" },
            { label: "Pricing", href: "/pricing" },
            { label: "About", href: "/company" },
            { label: "Contact", href: "/contact" },
            { label: "Contact sales", href: "/contact" },
            { label: "Sign in", href: "/sign-in" },
          ]}
        />
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>3823 Church Place</p>
          <p>Athens, ATT 10557, Greece</p>
          <Link href="tel:+12628751631">262 875 1631</Link>
          <Link href="mailto:hello@reckvisor.com">hello@reckvisor.com</Link>
          <Link href="mailto:sales@reckvisor.com">sales@reckvisor.com</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>(c) 2025 ReckVisor. All rights reserved.</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/security">Security</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}

export function FundingAnnouncement() {
  return (
    <aside className="funding-announcement" aria-label="Funding announcement">
      <Link href="/news/rackvisor-550k-tiphub-funding" className="funding-announcement-card">
        <span className="funding-label">Company news</span>
        <strong>Rackvisor announces $550K in funding from TipHub</strong>
        <span className="funding-date">
          <CalendarDays size={16} aria-hidden="true" />
          28 November 2025
        </span>
        <span className="funding-link">
          Read announcement <ArrowRight size={17} aria-hidden="true" />
        </span>
      </Link>
    </aside>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="footer-column">
      <h3>{title}</h3>
      {links.map((link) => (
        <Link href={link.href} key={link.label}>
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export function PageShell({
  children,
  showNav = true,
}: {
  children: ReactNode;
  showNav?: boolean;
}) {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      {showNav && <Navbar />}
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function EntranceHero() {
  return (
    <section className="entrance-hero" aria-label="ReckVisor entrance">
      <video
        className="entrance-video"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="entrance-scrim" aria-hidden="true" />
      <div className="entrance-left">
        <div className="entrance-panel liquid-glass-strong" aria-hidden="true" />
        <div className="entrance-content">
          <nav className="entrance-nav" aria-label="Entrance navigation">
            <Link className="entrance-brand" href="/">
              <img src="/reckvisor-mark.svg" alt="" />
              <span>reckvisor</span>
            </Link>
            <Link className="entrance-menu liquid-glass" href="/#platform">
              Menu <Menu size={16} />
            </Link>
          </nav>

          <div className="entrance-center">
            <img className="entrance-hero-logo" src="/reckvisor-mark.svg" alt="" />
            <h1>
              Run GPU data centers <em>from the rack up</em>
            </h1>
            <Link className="entrance-cta liquid-glass-strong" href="/contact">
              Contact sales
              <span>
                <Download size={16} />
              </span>
            </Link>
            <div className="entrance-pills" aria-label="Core platform modules">
              <span className="liquid-glass">Inventory</span>
              <span className="liquid-glass">Incidents</span>
              <span className="liquid-glass">Capacity</span>
            </div>
          </div>

          <div className="entrance-quote">
            <span>Infrastructure command</span>
            <p>
              Real operations need <em>one visible model</em> from rack, power, and cooling to customer impact.
            </p>
            <div>
              <i />
              <strong>RECKVISOR AI OPS</strong>
              <i />
            </div>
          </div>
        </div>
      </div>

      <aside className="entrance-right" aria-label="ReckVisor operating system preview">
        <div className="entrance-right-top">
          <div className="entrance-social liquid-glass">
            <Link href="https://x.com" aria-label="X">
              <span aria-hidden="true">X</span>
            </Link>
            <Link href="https://www.linkedin.com" aria-label="LinkedIn">
              <span aria-hidden="true">in</span>
            </Link>
            <Link href="https://www.instagram.com" aria-label="Instagram">
              <span aria-hidden="true">ig</span>
            </Link>
            <ArrowRight size={16} />
          </div>
          <Link className="entrance-account liquid-glass" href="/sign-in" aria-label="Sign in">
            <Sparkles size={16} />
          </Link>
        </div>

        <div className="entrance-community liquid-glass">
          <h2>Enter the operating layer</h2>
          <p>Inventory, incidents, capacity, customers, power, and cooling in one shared model.</p>
        </div>

        <div className="entrance-feature liquid-glass-strong">
          <div className="entrance-feature-grid">
            <article className="liquid-glass">
              <span>
                <Wand2 size={18} />
              </span>
              <h3>Processing</h3>
              <p>Model live rack, circuit, and thermal signals.</p>
            </article>
            <article className="liquid-glass">
              <span>
                <BookOpen size={18} />
              </span>
              <h3>Capacity archive</h3>
              <p>Learn from every incident and expansion plan.</p>
            </article>
          </div>
          <article className="entrance-bottom-card liquid-glass">
            <img src="/reckvisor-illustrations/capacity.svg" alt="" />
            <div>
              <h3>Advanced rack sculpting</h3>
              <p>Plan GPU density before heat, power, or contract risk appears.</p>
            </div>
            <Link href="/#platform" aria-label="Explore platform">
              +
            </Link>
          </article>
        </div>
      </aside>
    </section>
  );
}

export function HeroSpotlight() {
  const healthRows = [
    ["A17", "38.4 kW", "42.3 C", "Customer A"],
    ["B04", "22.1 kW", "31.8 C", "Internal lab"],
    ["C12", "11.8 kW", "33.2 C", "Shared fabric"],
  ];

  return (
    <section className="hero-spotlight" aria-label="ReckVisor platform introduction">
      <div className="spotlight-grid" aria-hidden="true">
        {Array.from({ length: 64 }).map((_, index) => (
          <span
            className={
              index === 18 || index === 37 ? "rack-cell rack-cell-hot" : index % 7 === 0 ? "rack-cell rack-cell-watch" : "rack-cell"
            }
            key={index}
          />
        ))}
      </div>
      <div className="spotlight-copy">
        <p className="eyebrow">ReckVisor command layer</p>
        <h1>AI data center operations, visible from rack to revenue.</h1>
        <p className="hero-lede">
          A premium operating system for teams running GPU clouds, AI labs, colocation
          estates, and enterprise AI infrastructure under real power, cooling, customer,
          and capacity constraints.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/contact">
            Contact sales <ArrowRight size={18} />
          </Link>
          <Link className="button button-ghost" href="/#platform">
            Explore platform
          </Link>
        </div>
      </div>
      <div className="spotlight-console" aria-label="Live AI data center command preview">
        <div className="console-header">
          <div>
            <span className="dot" />
            USA GPU estate live
          </div>
          <strong>03 sites / 418 racks</strong>
        </div>
        <div className="console-metrics">
          <article>
            <Server size={18} />
            <strong>12,480</strong>
            <span>GPUs tracked</span>
          </article>
          <article>
            <Zap size={18} />
            <strong>18.7 MW</strong>
            <span>modeled power</span>
          </article>
          <article>
            <Snowflake size={18} />
            <strong>94%</strong>
            <span>thermal margin</span>
          </article>
        </div>
        <div className="console-floor">
          <div className="floor-label">
            <Gauge size={16} />
            Rack health by customer impact
          </div>
          <div className="floor-bars">
            {Array.from({ length: 18 }).map((_, index) => (
              <span
                className={index === 5 || index === 13 ? "danger" : index % 4 === 0 ? "watch" : "clear"}
                style={{ "--i": index } as CSSProperties}
                key={index}
              />
            ))}
          </div>
        </div>
        <div className="console-table">
          {healthRows.map(([rack, power, temp, owner]) => (
            <div key={rack}>
              <strong>{rack}</strong>
              <span>{power}</span>
              <span>{temp}</span>
              <span>{owner}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="spotlight-strip" aria-label="Core ReckVisor modules">
        <span>Inventory source of truth</span>
        <span>Incident blast radius</span>
        <span>Capacity planning</span>
        <span>Power and cooling context</span>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">AI infrastructure data center ops</p>
        <h1>Run GPU data centers from the rack up.</h1>
        <p className="hero-lede">
          ReckVisor unifies inventory, incidents, capacity, customers, power, and cooling
          for infrastructure teams operating high-density AI environments.
        </p>
        <div className="hero-proof">
          <Shield size={18} />
          <span>Built for USA-grade reliability, auditability, and infrastructure rigor.</span>
        </div>
      </div>
      <OperationsVisual />
    </section>
  );
}

export function OperationsVisual() {
  return (
    <div className="ops-visual" aria-label="ReckVisor operations dashboard preview">
      <div className="ops-topline">
        <div>
          <span className="dot" />
          Live operations
        </div>
        <strong>USA DC-1</strong>
      </div>
      <div className="ops-grid">
        {stats.map((item, index) => (
          <div className={`metric-tile metric-tile-${index + 1}`} key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
      <div className="rack-map">
        {Array.from({ length: 28 }).map((_, index) => (
          <span
            className={index % 9 === 0 ? "hot" : index % 6 === 0 ? "watch" : "ok"}
            key={index}
          />
        ))}
      </div>
      <div className="ops-table">
        <div className="ops-table-head">
          <span>Rack</span>
          <span>Load</span>
          <span>Risk</span>
          <span>Owner</span>
        </div>
        {platformRows.map((row) => (
          <div className="ops-row" key={row[0]}>
            <span>{row[0]}</span>
            <span>{row[2]}</span>
            <span>{row[3]}</span>
            <span>{row[4]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrustedBy() {
  const names = [...trustNames, ...trustNames];
  return (
    <section className="trust-section" aria-label="Infrastructure teams and market references">
      <p>Built for the operational reality of teams like</p>
      <div className="logo-marquee">
        <div className="logo-track">
          {names.map((name, index) => (
            <span key={`${name}-${index}`}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductOverview() {
  return (
    <section className="section product-overview" id="platform">
      <div className="section-heading">
        <p className="eyebrow">One model for the physical AI stack</p>
        <h2>Inventory, incidents, and capacity finally share the same truth.</h2>
        <p>
          ReckVisor connects the operational surfaces that GPU infrastructure teams usually
          manage in separate tools: racks, power, cooling, assets, customers, failures, and
          expansion plans.
        </p>
      </div>
      <div className="product-cards">
        {navProducts.map((product) => {
          const Icon = product.icon;
          return (
            <Link href={product.href} className="product-card" key={product.slug}>
              <div className={`product-card-visual product-card-visual-${product.slug}`}>
                {product.slug === "inventory" ? (
                  <div className="inventory-mini-rack" aria-hidden="true">
                    {Array.from({ length: 15 }).map((_, index) => (
                      <span key={index} />
                    ))}
                  </div>
                ) : (
                  <img src={`/reckvisor-illustrations/${product.slug}.svg`} alt="" />
                )}
              </div>
              <div className="product-card-body">
                <Icon size={22} />
                <h3>ReckVisor {product.name}</h3>
                <p>{product.description}</p>
              </div>
              <span className="product-card-link">
                Explore module <ArrowRight size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function FeatureGrid() {
  return (
    <section className="section feature-section">
      <div className="section-heading compact">
        <p className="eyebrow">Built for high-density operations</p>
        <h2>Purpose-built for the hard parts of AI data center ops.</h2>
      </div>
      <div className="feature-grid">
        {featureCards.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <article className={`feature-card feature-card-${index + 1}`} key={feature.title}>
              <div className="feature-visual" aria-hidden="true">
                {Array.from({ length: 9 }).map((_, visualIndex) => (
                  <span key={visualIndex} />
                ))}
              </div>
              <Icon size={36} strokeWidth={1.6} />
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section className="section workflow-section">
      <div className="workflow-copy">
        <p className="eyebrow">From alert to customer impact</p>
        <h2>When a rack heats up, the platform already knows what is at stake.</h2>
        <p>
          ReckVisor brings physical context into the incident timeline: which rack,
          which circuit, which cooling zone, which customer, which capacity plan.
        </p>
        <div className="icon-row">
          {opsIcons.map((Icon, index) => (
            <span key={index}>
              <Icon size={18} />
            </span>
          ))}
        </div>
      </div>
      <div className="timeline-card">
        {timeline.map(([time, event], index) => (
          <div
            className="timeline-item"
            key={time}
            style={
              {
                "--chars": event.length,
                "--i": index,
                "--type-delay": `${index * 1.75}s`,
                "--row-delay": `${index * 1.75}s`,
                "--type-duration": `${Math.max(1.5, event.length * 0.045)}s`,
              } as CSSProperties
            }
          >
            <strong>{time}</strong>
            <span>
              <span className="typewriter-line">{event}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SolutionsSection() {
  return (
    <section className="section solutions-section">
      <div className="section-heading">
        <p className="eyebrow">Who it is for</p>
        <h2>For the teams that make AI infrastructure physically real.</h2>
      </div>
      <div className="solution-list">
        {solutions.map((solution, index) => {
          const Icon = solution.icon;
          const ids = ["gpu-clouds", "ai-labs", "colo", "enterprise"];
          return (
            <article className="solution-row" id={ids[index]} key={solution.name}>
              <span className="solution-number">0{index + 1}</span>
              <Icon size={24} />
              <div>
                <h3>{solution.name}</h3>
                <p>{solution.description}</p>
              </div>
              <ArrowRight size={18} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="section-heading compact">
        <p className="eyebrow">Operator trust</p>
        <h2>Made for teams that cannot afford vague infrastructure data.</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.name}>
            <p>"{item.quote}"</p>
            <div>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PricingSection({ full = false }: { full?: boolean }) {
  return (
    <section className={full ? "section pricing-section full-pricing" : "section pricing-section"}>
      <div className="section-heading">
        <p className="eyebrow">Pricing</p>
        <h2>Start with the operating layer your infrastructure needs now.</h2>
        <p>
          Plans are tailored because rack counts, sites, integrations, and operational
          maturity vary across GPU clouds, colocation providers, and AI labs.
        </p>
      </div>
      <div className="pricing-grid">
        {pricingPlans.map((plan) => (
          <article className={plan.featured ? "pricing-card featured" : "pricing-card"} key={plan.name}>
            <h3>{plan.name}</h3>
            <strong>{plan.price}</strong>
            <p>{plan.body}</p>
            <ul>
              {plan.items.map((item) => (
                <li key={item}>
                  <Circle size={8} /> {item}
                </li>
              ))}
            </ul>
            <Link className={plan.featured ? "button" : "button button-ghost"} href="/contact">
              Talk to sales
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section about-section">
      <div>
        <p className="eyebrow">Company</p>
        <h2>Built in the USA for the next generation of global AI infrastructure.</h2>
      </div>
      <p>
        ReckVisor exists because AI infrastructure has become too physical, too dense,
        and too customer-critical to run from disconnected exports. Our product brings
        data center operations, facilities, SRE, and commercial teams into one operating
        language.
      </p>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className="section faq-section">
      <div className="section-heading compact">
        <p className="eyebrow">FAQ</p>
        <h2>Questions infrastructure teams ask first.</h2>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="cta-section">
      <div>
        <p className="eyebrow">Contact sales</p>
        <h2>Show ReckVisor the racks, sites, and workflows you need to bring under control.</h2>
      </div>
      <Link className="button" href="/contact">
        Contact sales <ArrowRight size={18} />
      </Link>
    </section>
  );
}

export function ProductPage({ productKey }: { productKey: ProductKey }) {
  const product = productDetails[productKey];
  const Icon = product.icon;
  const siblings = navProducts.filter((item) => item.slug !== productKey);
  return (
    <PageShell>
      <section className="subhero product-subhero">
        <div>
          <p className="eyebrow">{product.eyebrow}</p>
          <h1>{product.title}</h1>
          <p>{product.summary}</p>
          <div className="hero-actions">
            <Link className="button" href="/contact">
              Contact sales <ArrowRight size={18} />
            </Link>
            <Link className="button button-ghost" href="/#platform">
              View platform
            </Link>
          </div>
        </div>
        <ProductVisual productKey={productKey} />
      </section>
      <section className="section module-detail">
        <div className="module-stat">
          <Icon size={28} />
          <strong>{product.metric}</strong>
          <span>{product.metricLabel}</span>
        </div>
        <div>
          <h2>What teams use it for</h2>
          <div className="bullet-grid">
            {product.bullets.map((bullet) => (
              <div className="bullet-card" key={bullet}>
                <Circle size={9} /> <p>{bullet}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section related-products">
        <div className="section-heading compact">
          <p className="eyebrow">Connected modules</p>
          <h2>Each module gets stronger with the others.</h2>
        </div>
        <div className="product-cards">
          {siblings.map((item) => {
            const SiblingIcon = item.icon;
            return (
              <Link className="product-card related-product-card" href={item.href} key={item.slug}>
                <div className="related-product-visual" aria-hidden="true">
                  <img src={`/reckvisor-illustrations/${item.slug}.svg`} alt="" />
                </div>
                <div className="related-product-copy">
                  <SiblingIcon size={28} strokeWidth={1.7} />
                  <h3>ReckVisor {item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="related-product-arrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <CTASection />
    </PageShell>
  );
}

export function ProductVisual({ productKey }: { productKey: ProductKey }) {
  const product = productDetails[productKey];
  return (
    <div className="product-visual">
      <div className="ops-topline">
        <div>
          <span className="dot" />
          {product.visualTitle}
        </div>
        <strong>{product.metric}</strong>
      </div>
      <div className="product-rows">
        {product.visualRows.map((row) => (
          <div className="product-row" key={row.join("-")}>
            {row.map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemoForm() {
  return (
    <form className="demo-form">
      <label>
        Work email
        <input name="email" type="email" placeholder="you@company.com" />
      </label>
      <label>
        Company
        <input name="company" type="text" placeholder="GPU Cloud USA" />
      </label>
      <label>
        Infrastructure type
        <select name="type" defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          <option>GPU cloud provider</option>
          <option>AI lab</option>
          <option>Colocation operator</option>
          <option>Enterprise infrastructure team</option>
        </select>
      </label>
      <label>
        What should ReckVisor help with?
        <textarea name="message" placeholder="Racks, power, cooling, incidents, capacity, customers..." />
      </label>
      <button className="button" type="submit">
        Submit request <ArrowRight size={18} />
      </button>
    </form>
  );
}

export function SignInPanel() {
  return (
    <div className="signin-panel">
      <Logo />
      <h1>Sign in to ReckVisor</h1>
      <p>Access your AI infrastructure operations workspace.</p>
      <form className="demo-form">
        <label>
          Email
          <input type="email" placeholder="ops@company.com" />
        </label>
        <label>
          Password
          <input type="password" placeholder="Password" />
        </label>
        <button className="button" type="submit">
          Sign in
        </button>
      </form>
      <Link href="/contact">
        Need access? Contact sales <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export function VideoButton() {
  return (
    <Link className="video-button" href="/contact">
      <Play size={16} /> Watch product walkthrough
    </Link>
  );
}
