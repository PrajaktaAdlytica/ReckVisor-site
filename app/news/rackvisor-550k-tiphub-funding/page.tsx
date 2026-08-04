import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { PageShell } from "../../components";

const title = "Rackvisor announces $550K in funding from TipHub";
const description =
  "Rackvisor announced $550K in funding from TipHub on 28 November 2025 to support its mission to unify AI infrastructure data center operations.";
const articleUrl = "/news/rackvisor-550k-tiphub-funding";

export const metadata: Metadata = {
  title: `${title} | Rackvisor`,
  description,
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    url: articleUrl,
    siteName: "Rackvisor",
    type: "article",
    publishedTime: "2025-11-28T00:00:00.000Z",
    images: [
      {
        url: `${articleUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Rackvisor announces $550K in funding from TipHub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${articleUrl}/opengraph-image`],
  },
};

export default function FundingAnnouncementPage() {
  return (
    <PageShell>
      <article className="announcement-article">
        <header className="announcement-header">
          <Link className="announcement-back" href="/">
            <ArrowLeft size={16} aria-hidden="true" /> Back to home
          </Link>
          <p className="eyebrow">Funding announcement</p>
          <h1>{title}</h1>
          <div className="announcement-meta">
            <time dateTime="2025-11-28">28 November 2025</time>
            <span aria-hidden="true">/</span>
            <span>Warsaw, Poland</span>
          </div>
          <p className="announcement-intro">
            Rackvisor announced $550K in funding from TipHub on 28 November 2025.
          </p>
        </header>

        <div className="announcement-body">
          <section>
            <p>
              This milestone supports Rackvisor&apos;s existing mission: helping GPU cloud providers,
              AI labs, colocation teams, and enterprise infrastructure teams operate racks, power,
              cooling, inventory, incidents, capacity, and customer context from one shared system.
            </p>
            <p>
              AI infrastructure teams still manage critical physical and operational information
              across disconnected tools. Rackvisor is being built to give those teams a clearer view
              from the rack level through to service and customer impact.
            </p>
          </section>

          <section>
            <p className="eyebrow">What the funding supports</p>
            <h2>Deepening the operating layer for AI data centers.</h2>
            <p>
              The funding will support the continued development of Rackvisor Inventory, Rackvisor
              Incidents, and Rackvisor Capacity, along with the product, engineering, and company
              foundations required to build a dependable infrastructure platform.
            </p>
            <p>
              The next phase is focused on strengthening the shared operational model across racks,
              assets, circuits, power, cooling, failures, capacity plans, and customer obligations,
              while continuing to build the company deliberately from Poland for European and global
              infrastructure teams.
            </p>
          </section>

          <aside className="announcement-investor">
            <span>Investor</span>
            <div>
              <strong>TipHub</strong>
              <p>View Rackvisor in the TipHub portfolio.</p>
            </div>
            <a href="https://tiphub-prototype-review.vercel.app/companies/rackvisor" target="_blank" rel="noreferrer">
              View profile <ExternalLink size={16} aria-hidden="true" />
            </a>
          </aside>

          <section>
            <p className="eyebrow">Company profiles</p>
            <div className="announcement-profile-links">
              <a href="https://www.crunchbase.com/organization/reckvisor" target="_blank" rel="noreferrer">
                Crunchbase <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/company/rackvisor/" target="_blank" rel="noreferrer">
                LinkedIn <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </article>

      <section className="announcement-cta">
        <div>
          <p className="eyebrow">AI infrastructure data center ops</p>
          <h2>See how Rackvisor connects operations from rack to capacity.</h2>
        </div>
        <div className="announcement-cta-actions">
          <Link className="button button-ghost" href="/#platform">Explore platform</Link>
          <Link className="button" href="/demo">
            Request demo <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
