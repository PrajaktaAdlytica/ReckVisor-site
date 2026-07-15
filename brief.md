# ReckVisor Website Design Brief

## 1. Project Context

ReckVisor is a Poland/EU-based AI infrastructure data center operations startup.
The product is built for GPU cloud providers, AI labs, colocation teams, and
enterprise infrastructure teams that operate high-density AI infrastructure.

The core problem:

GPU infrastructure teams manage racks, power, cooling, inventory, failures,
capacity, and customer impact across disconnected tools. This creates slow
incident response, unclear capacity planning, unreliable inventory, and poor
cross-team visibility between data center ops, facilities, SRE, sales, and
customer teams.

Core products:

- ReckVisor Inventory
- ReckVisor Incidents
- ReckVisor Capacity

Primary category:

AI infrastructure data center ops.

Secondary category language:

- AI-first DCIM
- GPU data center operations platform
- Infrastructure observability for physical AI infrastructure
- Inventory, incident, and capacity management for GPU data centers

## 2. Strategic Positioning

### Main Positioning

ReckVisor is the operating layer for AI data centers.

It gives infrastructure teams one shared system for racks, power, cooling,
inventory, failures, customers, and capacity.

### Short Tagline Options

1. AI infrastructure data center ops.
2. Run GPU data centers from the rack up.
3. The operating layer for GPU data centers.
4. Inventory, incidents, and capacity for AI infrastructure.
5. Physical infrastructure visibility for AI-scale operations.

Recommended tagline:

Run GPU data centers from the rack up.

Supporting line:

ReckVisor unifies inventory, incidents, capacity, customers, power, and cooling
for teams operating high-density AI infrastructure.

## 3. Audience

### Primary Buyers

1. GPU cloud providers
   - Need to operate GPU fleets reliably.
   - Need visibility into rack density, power draw, cooling risk, and customer impact.
   - Need to know what capacity is sellable before committing to customers.

2. AI labs
   - Need reliable physical infrastructure for training and inference.
   - Need coordination between infrastructure, facilities, and research/platform teams.
   - Need to avoid thermal, capacity, and hardware surprises.

3. Colocation teams
   - Need to manage tenant racks, power commitments, cooling envelopes, and incident impact.
   - Need customer-aware operational workflows.
   - Need better planning for AI/GPU density.

4. Enterprise infrastructure teams
   - Need to manage hybrid/on-prem GPU infrastructure.
   - Need SRE and facilities teams aligned.
   - Need capacity planning grounded in physical constraints.

### Secondary Stakeholders

- CTO / VP Infrastructure
- Head of Data Center Operations
- Facilities leadership
- SRE leadership
- Customer operations
- Finance / capacity planning teams

## 4. Buyer Pain Points

### Operational Pain

- Inventory lives in spreadsheets, DCIM exports, ticketing tools, diagrams, and memory.
- Incidents lack physical context.
- Failures require manual detective work across multiple tools.
- Teams cannot quickly see affected customers, racks, circuits, or zones.

### Capacity Pain

- Sellable capacity is unclear.
- Rack fit, power budget, cooling margin, and customer demand are not modeled together.
- AI/GPU clusters create high-density constraints that legacy workflows do not handle well.
- Sales and operations often work from different capacity numbers.

### Trust Pain

- Customers need fast and credible incident updates.
- Leadership needs confidence in expansion and utilization plans.
- Facilities, SRE, and commercial teams need one shared source of truth.

## 5. Competitive Context

ReckVisor sits near DCIM, IT operations, observability, and infrastructure
planning, but should not look or sound like old enterprise DCIM software.

Relevant competitor/reference categories:

- Legacy DCIM: Sunbird, Nlyte, Device42, Schneider Electric, Vertiv
- Capacity/thermal optimization: EkkoSense and related tooling
- Observability: Datadog, Grafana Cloud
- GPU infrastructure ecosystem: CoreWeave, Lambda, Nebius, Runpod, Crusoe,
  Hyperstack, AI labs and private GPU clusters

Differentiation:

ReckVisor should be positioned as AI infrastructure data center ops, combining
physical infrastructure context with modern SaaS product quality.

## 6. Visual Direction

### Reference Inspiration

The user requested visual inspiration from:

- luxcapital.com
- blackbird.vc

Important interpretation:

Use these references for premium tone, editorial confidence, typography,
spacing, restraint, and cinematic pacing. Do not make ReckVisor look like a VC
firm. ReckVisor must feel like a serious AI infrastructure product company.

### Desired Feel

- Premium
- Technical
- Operational
- Intelligent
- Editorial
- Calm under pressure
- European infrastructure credibility
- Real product, not template SaaS

### Visual Style

Recommended direction:

Dark editorial infrastructure theme with precise product UI details.

Why:

- AI data centers, GPU operations, incidents, power, and cooling feel more
  credible in a dark technical environment.
- It separates ReckVisor from generic light SaaS templates.
- It supports the Lux/Blackbird influence through dramatic typography and
  restrained composition.

### Palette Direction

Palette Maker direction:

The color system should feel premium, European, technical, and slightly
editorial. Use pastel infrastructure colors instead of harsh neon. The palette
should support dark surfaces, refined data UI, and calm incident states.

Primary palette:

| Token | Hex | Usage |
| --- | --- | --- |
| `--rv-ink` | `#0B0D0B` | Main background, deepest panels, nav glass |
| `--rv-graphite` | `#161912` | Elevated dark surface, product UI panels |
| `--rv-parchment` | `#F4EFE3` | Primary text, light cards, premium contrast blocks |
| `--rv-sage-mist` | `#CFE8D8` | Primary pastel accent, success, healthy infrastructure |
| `--rv-frost-blue` | `#D8E7FF` | Cooling, telemetry, neutral technical highlight |
| `--rv-lilac-haze` | `#E6D7FF` | Secondary accent, AI/model workload context, never dominant |
| `--rv-clay` | `#F5D7C4` | Incident warmth, warning backgrounds, human/customer impact |
| `--rv-lichen` | `#B9C7A5` | Muted operations accent, borders, secondary pills |
| `--rv-steel-sage` | `#6E7F72` | Muted text on light surfaces, secondary icons |
| `--rv-brass` | `#D6C7A1` | Premium highlight, charts, enterprise trust details |

Semantic tokens:

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-bg` | `#0B0D0B` | Page background |
| `--color-surface` | `#161912` | Cards, nav, dark panels |
| `--color-surface-soft` | `#1E2219` | Hover surface and nested product UI |
| `--color-text` | `#F4EFE3` | Primary text on dark |
| `--color-text-muted` | `#B9C7A5` | Secondary text on dark |
| `--color-text-soft` | `#8E9786` | Tertiary captions |
| `--color-primary` | `#CFE8D8` | Main CTA, active state, healthy status |
| `--color-secondary` | `#D8E7FF` | Telemetry/cooling accents |
| `--color-tertiary` | `#E6D7FF` | AI workload accents, small tags only |
| `--color-warning` | `#F5D7C4` | Incident/warning states |
| `--color-premium` | `#D6C7A1` | Fine-line premium detail |
| `--color-border` | `rgba(244, 239, 227, 0.14)` | Default dark border |
| `--color-border-strong` | `rgba(244, 239, 227, 0.24)` | Hover/active border |

Palette usage ratios:

- 68% dark ink/graphite surfaces.
- 18% warm parchment text and light contrast sections.
- 8% sage/frost blue product and CTA accents.
- 4% brass/lilac refinement details.
- 2% clay warning states.

Light sections:

- Use parchment backgrounds sparingly for pricing, customer impact, or company
  credibility sections.
- On parchment, text should use ink `#0B0D0B`; muted copy should use steel sage
  `#6E7F72`.
- Never turn the whole site beige. Light sections should feel intentional and
  rare.

Chart and status colors:

- Healthy: `#CFE8D8`
- Cooling / telemetry: `#D8E7FF`
- AI workload: `#E6D7FF`
- Capacity watch: `#D6C7A1`
- Incident: `#F5D7C4`
- Offline / inactive: `rgba(244, 239, 227, 0.28)`

Avoid:

- Generic blue SaaS gradients
- Purple AI cliches
- Beige-heavy VC copycat styling
- Decorative abstract blobs
- Stock data center photos unless high-quality and specific

### Typography Direction

Use exactly two Google Fonts:

1. Heading font:
   - Classic, elegant, and slightly technical.
   - Avoid heavy, bulky, extra-bold headline styles.
   - Use regular to medium weights only.

2. Body font:
   - Clean modern sans.
   - High readability for dense infrastructure content.

Recommended pairing:

- Heading: `IBM Plex Sans Condensed`
- Body: `Instrument Sans`

Rationale:

IBM Plex Sans Condensed gives the site an engineered, editorial, European
infrastructure feel without becoming loud or blocky. Instrument Sans keeps
product UI, forms, and longer copy clean and readable.

Font rules:

- Never use weights above 600.
- Prefer 400 or 500 for headlines.
- Do not use negative letter spacing.
- Do not scale font size with viewport width in CSS.
- Avoid all-caps for long labels. Use all-caps only for tiny eyebrows.
- Use generous line-height for body copy and compact line-height for headlines.

### Typography Scale

Desktop type scale:

| Style | Font | Size | Line height | Weight | Usage |
| --- | --- | ---: | ---: | ---: | --- |
| Display | IBM Plex Sans Condensed | 76px | 0.98 | 400 | Homepage hero only |
| H1 | IBM Plex Sans Condensed | 64px | 1.02 | 400 | Page heroes |
| H2 | IBM Plex Sans Condensed | 44px | 1.08 | 400 | Major sections |
| H3 | IBM Plex Sans Condensed | 28px | 1.16 | 500 | Product cards, subsection heads |
| H4 | Instrument Sans | 20px | 1.35 | 600 | Feature titles, form panels |
| Body Large | Instrument Sans | 20px | 1.65 | 400 | Hero supporting copy |
| Body | Instrument Sans | 16px | 1.65 | 400 | Main paragraphs |
| Body Small | Instrument Sans | 14px | 1.55 | 400 | Cards, footer, UI explanations |
| Caption | Instrument Sans | 12px | 1.45 | 500 | Tables, metadata, helper text |
| Eyebrow | IBM Plex Sans Condensed | 12px | 1.2 | 500 | Section labels |
| Button | Instrument Sans | 14px | 1 | 600 | CTAs and nav actions |
| UI Label | IBM Plex Sans Condensed | 13px | 1.35 | 500 | Product metrics and rack labels |

Tablet type scale:

| Style | Size | Line height |
| --- | ---: | ---: |
| Display | 58px | 1.02 |
| H1 | 52px | 1.04 |
| H2 | 38px | 1.12 |
| H3 | 24px | 1.2 |
| Body Large | 18px | 1.65 |
| Body | 16px | 1.65 |

Mobile type scale:

| Style | Size | Line height |
| --- | ---: | ---: |
| Display | 44px | 1.04 |
| H1 | 40px | 1.06 |
| H2 | 32px | 1.12 |
| H3 | 22px | 1.2 |
| Body Large | 17px | 1.62 |
| Body | 16px | 1.62 |
| Caption | 12px | 1.45 |

Text style details:

- Hero headline max width: 900px.
- H1 max width: 860px.
- H2 max width: 760px.
- Paragraph max width: 680px.
- Long-form body max width: 720px.
- Eyebrows should use muted pastel color, not aggressive neon.
- Headline color on dark: parchment `#F4EFE3`.
- Body color on dark: lichen `#B9C7A5`.
- Headline color on light: ink `#0B0D0B`.
- Body color on light: steel sage `#6E7F72`.

### Spacing And Layout System

Base spacing scale:

Use only:

- 4px
- 8px
- 16px
- 24px
- 32px
- 48px
- 64px
- 96px
- 128px

Page layout:

- Max page width: 1240px.
- Wide editorial sections may use 1440px max width only when product visuals
  need extra room.
- Desktop page side margin: 48px minimum.
- Tablet side margin: 32px.
- Mobile side margin: 20px.
- Section vertical padding desktop: 96px.
- Hero top padding desktop: 160px.
- Hero bottom padding desktop: 96px.
- Product page hero padding: 144px top, 96px bottom.
- Footer padding: 64px top, 32px bottom.

Grid system:

- Desktop: 12-column grid, 24px gutters.
- Tablet: 8-column grid, 24px gutters.
- Mobile: 4-column grid, 16px gutters.
- Product cards: 3 columns desktop, 2 tablet, 1 mobile.
- Feature cards: 3 columns desktop, 2 tablet, 1 mobile.
- Product UI hero: 7 columns copy / 5 columns visual on desktop.
- Dense dashboard sections: 5 columns navigation/context / 7 columns UI visual.

Section rhythm:

- Eyebrow to heading: 16px.
- Heading to paragraph: 24px.
- Section heading to content grid: 48px.
- Card internal padding: 24px.
- Large feature/card internal padding: 32px.
- Form row gap: 16px.
- Product UI table row height: 48px minimum.
- CTA group gap: 16px.

### Component Design Rules

Navbar:

- Transparent/glass on first viewport.
- Height: 64px desktop.
- Inner padding: 8px.
- Border radius: 8px.
- Background: rgba ink with blur.
- Dropdowns should be dark, compact, and information-rich.
- Product dropdown must expose Inventory, Incidents, Capacity, Platform.
- Solutions dropdown must expose GPU Clouds, AI Labs, Colocation, Enterprise.
- Avoid oversized nav typography.

Buttons:

- Border radius: 6px.
- Primary button height: 48px desktop, 44px mobile.
- Secondary button height: 48px.
- Button padding: 20px horizontal desktop, 16px mobile.
- Primary background: sage mist.
- Primary text: ink.
- Secondary background: transparent/dark surface.
- Secondary border: parchment alpha.
- Hover: 1px upward movement, border brightening, subtle shadow.
- Do not use pill-shaped buttons.

Cards:

- Border radius: 8px maximum.
- Border: `rgba(244, 239, 227, 0.14)`.
- Background: graphite with subtle parchment tint.
- Card padding: 24px or 32px.
- No cards inside cards unless representing product UI panels.
- Hover states should be subtle: border brightening, 2px lift, no dramatic glow.

Product UI visuals:

- Must look like real infrastructure software, not abstract decoration.
- Use tables, rack maps, timeline states, capacity bars, small charts, and
  status chips.
- Use compact typography and realistic data labels.
- UI panels should have fixed dimensions and stable rows so hover states do not
  shift layout.
- Important visible fields:
  - Rack ID
  - Site
  - Power draw
  - Cooling zone
  - Customer
  - Incident state
  - Capacity margin
  - Owner
  - Last updated

Forms:

- Inputs height: 48px.
- Textarea minimum height: 128px.
- Border radius: 6px.
- Labels: 14px / 600.
- Helper text: 12px muted.
- Focus state: sage mist border with no heavy glow.
- Demo form should feel enterprise-ready, not newsletter-like.

Tables:

- Header height: 44px.
- Row height: 48px.
- Font size: 13px.
- Header text: 12px, medium, muted pastel.
- Use quiet row dividers.
- Status chips: 24px height, 6px radius.

Footer:

- Must feel designed, not dumped.
- Top border with premium brass or parchment alpha.
- 5-column desktop layout:
  1. Brand
  2. Product
  3. Solutions
  4. Company
  5. Contact/legal
- Footer text size: 14px.
- Footer links line height: 1.6.
- Include Warsaw/Poland contact detail.

### Imagery And Visual Language

Preferred:

- Product UI mockups built from real-looking operational data.
- Rack/grid diagrams as UI, not decorative SVG illustrations.
- Technical maps, timelines, capacity models, and dashboard panels.
- Subtle line-work inspired by data center floor plans.
- Pastel status colors against dark graphite.

Avoid:

- Stock server rack photos unless high quality and used sparingly.
- Abstract AI waves, glowing orbs, or purple gradients.
- 3D objects that do not explain the product.
- Huge fake screenshots with unreadable text.

### Motion And Interaction

Motion should feel controlled and operational.

Allowed:

- Dropdown fade/slide: 160ms.
- Button hover lift: 160ms.
- Card hover lift: 160ms.
- Marquee only for neutral category labels, not fake customer logos.
- Product UI timeline pulse: slow, subtle, optional.
- Section entrance: opacity and 8px upward motion, 280ms.

Avoid:

- Bouncy easing.
- Large parallax.
- Constant glowing animation.
- Motion that distracts from the infrastructure content.

Easing:

- Standard: cubic-bezier(0.22, 1, 0.36, 1)
- Quick UI: ease-out

### Responsive Rules

Desktop first, but mobile must not break.

Desktop:

- Hero should show copy and product visual side by side.
- Section content should breathe with strong whitespace.
- Product UI visual must be readable.

Tablet:

- Hero can remain two-column if width allows; otherwise stack.
- Product cards become 2 columns.
- Nav may collapse earlier than usual to avoid cramped text.

Mobile:

- Hero stacks copy above product visual.
- H1 should not exceed 44px.
- Product UI tables should become two-column key/value rows or horizontally
  scroll inside the product panel.
- Buttons stack only when needed.
- No text should overflow buttons, cards, nav, or product UI cells.

### Accessibility And Contrast

- Body text on dark must meet WCAG AA.
- Small pastel labels must not sit on low-contrast dark surfaces without
  enough brightness.
- Interactive elements need visible focus states.
- Do not rely on color alone for incident/healthy states; pair color with text.
- Form labels must remain visible and explicit.
- Nav dropdowns must be keyboard reachable.

### Design Quality Checklist

Before implementation is considered design-ready:

- Typography feels classic and restrained, not bulky.
- H1/H2 are not extra-bold.
- Palette uses pastel infrastructure colors in a disciplined way.
- Hero immediately communicates AI infrastructure data center ops.
- Product UI visuals are realistic and readable.
- Section spacing follows the defined scale.
- No fake customer proof is used.
- No generic AI gradients, blobs, or stock-template artifacts appear.
- Footer, forms, nav, and product pages feel intentionally designed.
- Desktop layout would feel credible to a GPU cloud or colocation buyer.

## 7. Website Architecture

### Required Pages

1. Home
2. Product overview
3. ReckVisor Inventory
4. ReckVisor Incidents
5. ReckVisor Capacity
6. Solutions overview
7. GPU cloud providers
8. AI labs
9. Colocation teams
10. Enterprise infrastructure
11. Pricing
12. Company / About
13. Contact
14. Request Demo
15. Sign In
16. Security
17. Privacy
18. Terms

### Navigation

Primary nav:

- Product
- Solutions
- Pricing
- Company
- Contact
- Sign In
- Request Demo

Product dropdown:

- Inventory
- Incidents
- Capacity
- Platform overview

Solutions dropdown:

- GPU cloud providers
- AI labs
- Colocation teams
- Enterprise infrastructure

Footer:

- Logo and short description
- Product links
- Solutions links
- Company links
- Legal links
- Contact details
- Social links

## 8. Homepage Architecture

### Section 1: Hero

Purpose:

Immediately define ReckVisor as AI infrastructure data center ops.

Suggested headline:

Run GPU data centers from the rack up.

Supporting copy:

ReckVisor unifies inventory, incidents, capacity, customers, power, and cooling
for teams operating high-density AI infrastructure.

Primary CTA:

Request demo

Secondary CTA:

Explore platform

Hero visual:

Premium product visual showing:

- Rack map
- Power load
- Cooling state
- Incident status
- Capacity margin
- Customer impact

### Section 2: Trust / Market Signal

Purpose:

Show the site understands the real AI infrastructure market.

Options:

- "Built for teams operating GPU clouds, AI labs, colocation, and enterprise clusters."
- Use neutral industry-style labels instead of claiming customers unless real permission exists.

Important:

Do not use fake "trusted by" logos unless explicitly framed as market categories
or ecosystem references. Real logo usage should be legally safe.

### Section 3: Problem

Headline:

AI infrastructure is physical again. The tools are still fragmented.

Content:

- Inventory in spreadsheets
- Power and cooling in facilities tools
- Incidents in ticketing systems
- Customer impact in separate systems
- Capacity decisions in meetings and exports

### Section 4: Platform Overview

Headline:

One operating model for racks, failures, and capacity.

Cards:

- Inventory
- Incidents
- Capacity

Each card should show concrete product value, not generic feature copy.

### Section 5: Product Visual / Workflow

Purpose:

Show how the modules connect.

Workflow:

1. Rack thermal anomaly appears.
2. ReckVisor maps affected GPUs, circuits, cooling zone, and customer workloads.
3. Incident is created with physical context.
4. Capacity impact is updated.
5. Customer update and postmortem have accurate infrastructure data.

### Section 6: Use Cases

Use cases:

- GPU cloud providers: protect customer reliability and sellable capacity.
- AI labs: keep training infrastructure visible and resilient.
- Colocation teams: manage tenant impact and high-density deployments.
- Enterprise infra: align SRE, facilities, and leadership.

### Section 7: Features

Feature themes:

- Rack-aware inventory
- Power path visibility
- Cooling and thermal risk
- Customer blast radius
- Incident timeline
- Capacity scenarios
- Multi-site planning
- Audit history
- Integrations

### Section 8: Product Screenshots / UI

Must include realistic product UI:

- Rack table
- Site capacity dashboard
- Incident timeline
- Customer impact view
- Capacity scenario planner

### Section 9: Testimonials / Proof

Only use testimonials if framed as representative/pilot-style quotes unless
real customer names exist.

Safer alternative:

Use "operator notes" or "what teams need from ReckVisor" instead of fake
customer testimonials.

### Section 10: Pricing

Pricing should be demo-led.

Plans:

- Launch
- Scale
- Enterprise

Avoid exact pricing unless there is a real commercial strategy.

### Section 11: Company

Message:

Built from Poland for European AI infrastructure operators.

Focus:

- EU credibility
- Reliability
- Data center operations seriousness
- Modern SaaS quality

### Section 12: FAQ

Questions:

- Is ReckVisor DCIM?
- Does ReckVisor replace existing monitoring tools?
- Who is ReckVisor for?
- Can it track customer impact?
- Does it support multi-site operations?
- Is ReckVisor EU-based?

### Section 13: Final CTA

Headline:

Bring your AI data center operations into one system.

CTA:

Request demo

## 9. Product Page Architecture

### Product Page Template

Each product page should include:

1. Product-specific hero
2. Problem statement
3. Product UI visual
4. Key workflows
5. Feature list
6. Operational outcomes
7. Related modules
8. CTA

### Inventory Page

Positioning:

The source of truth for GPU infrastructure assets, racks, circuits, owners, and
customers.

Key content:

- Rack-level asset map
- GPU/server inventory
- Power path and cooling zone fields
- Customer allocation
- Audit history
- Lifecycle status

### Incidents Page

Positioning:

Infrastructure incidents with physical context and customer impact.

Key content:

- Incident timeline
- Rack/circuit/cooling impact
- Affected customers and workloads
- Ownership and escalation
- Postmortem-ready history

### Capacity Page

Positioning:

Capacity planning for high-density AI infrastructure.

Key content:

- Sellable capacity
- Power/cooling/space constraints
- Scenario planning
- Customer demand planning
- Expansion planning
- Risk flags

## 10. Content Tone

### Voice

- Confident
- Precise
- Calm
- Operator-aware
- Technically credible
- Premium but not vague

### Avoid

- Generic AI hype
- "Revolutionary platform" language
- Abstract claims without infrastructure specifics
- Fake social proof
- VC-style self-importance
- Overloaded buzzwords

### Preferred Language

Use concrete nouns:

- racks
- GPU nodes
- PDUs
- circuits
- cooling zones
- inlet temperature
- customer impact
- capacity envelope
- sellable capacity
- incident timeline
- power path
- thermal margin

## 11. Key Website Decisions To Approve Before Rebuild

1. Brand name spelling:
   - ReckVisor confirmed?
   - Need to avoid Racko references except historical/internal notes.

2. Visual direction:
   - Dark editorial infrastructure system?
   - Or lighter premium SaaS system?

3. Social proof:
   - Use real customer logos only if available.
   - Otherwise use market/category language, not fake logos.

4. Pricing:
   - Demo-led only?
   - Or include starting price?

5. Product depth:
   - Should pages be polished marketing pages only?
   - Or should each product page include deeper product UI mockups?

6. Deployment:
   - Should current deployed draft be revised?
   - Or should it be treated as disposable and rebuilt from this brief?

## 12. Recommended Next Step

Do not continue polishing the current website until this brief is approved.

Recommended workflow:

1. User reviews this brief.
2. Decide final visual direction and content architecture.
3. Rewrite current site against the approved brief.
4. Replace any questionable fake proof with safer, credible market language.
5. Run QA.
6. Deploy revised version.
