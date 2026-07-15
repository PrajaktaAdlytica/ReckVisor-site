import {
  Activity,
  AlertTriangle,
  BarChart3,
  Building2,
  Cpu,
  Database,
  Gauge,
  Layers3,
  LineChart,
  Lock,
  Map,
  Network,
  PlugZap,
  Server,
  ShieldCheck,
  Snowflake,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export const navProducts = [
  {
    slug: "inventory",
    name: "Inventory",
    href: "/products/inventory",
    description: "Live source of truth for GPU racks, assets, circuits, owners, and customers.",
    icon: Database,
  },
  {
    slug: "incidents",
    name: "Incidents",
    href: "/products/incidents",
    description: "Coordinate failures across power, cooling, network, compute, and customer impact.",
    icon: AlertTriangle,
  },
  {
    slug: "capacity",
    name: "Capacity",
    href: "/products/capacity",
    description: "Plan GPU density, rack fit, thermal margin, and sellable capacity before risk appears.",
    icon: BarChart3,
  },
];

export const solutions = [
  {
    name: "GPU cloud providers",
    href: "/#gpu-clouds",
    description: "Operate customer clusters without losing sight of physical constraints.",
    icon: Cpu,
  },
  {
    name: "AI labs",
    href: "/#ai-labs",
    description: "Keep training infrastructure visible from reservation to failure review.",
    icon: Zap,
  },
  {
    name: "Colocation teams",
    href: "/#colo",
    description: "Connect tenants, racks, power paths, and incidents in one operating model.",
    icon: Building2,
  },
  {
    name: "Enterprise infra",
    href: "/#enterprise",
    description: "Give SRE, facilities, and infrastructure leaders the same capacity picture.",
    icon: ShieldCheck,
  },
];

export const productDetails = {
  inventory: {
    eyebrow: "ReckVisor Inventory",
    title: "A live inventory model for GPU data centers.",
    summary:
      "Replace stale spreadsheets and disconnected diagrams with one queryable map of racks, servers, GPUs, PDUs, circuits, cooling zones, owners, and customers.",
    icon: Database,
    metric: "99.8%",
    metricLabel: "asset confidence target",
    bullets: [
      "Track GPU servers, switches, PDUs, breakers, racks, and customer allocations.",
      "Map dependencies from cabinet to circuit to cooling zone.",
      "Keep every asset tied to site, room, row, rack, owner, status, and lifecycle state.",
      "Expose searchable history for audits, migrations, and customer questions.",
    ],
    visualTitle: "Rack A17 inventory",
    visualRows: [
      ["GPU node", "8x H200", "Customer A", "Healthy"],
      ["Top switch", "400G fabric", "Shared", "Healthy"],
      ["PDU feed", "A/B 42kW", "Facilities", "Watch"],
      ["Cooling zone", "Rear door", "DC Ops", "Healthy"],
    ],
  },
  incidents: {
    eyebrow: "ReckVisor Incidents",
    title: "Infrastructure incidents with physical context.",
    summary:
      "Give DC ops, SRE, facilities, and customer teams one incident workspace that understands rack location, power path, thermal risk, and customer blast radius.",
    icon: AlertTriangle,
    metric: "43%",
    metricLabel: "faster triage target",
    bullets: [
      "Correlate alerts from power, cooling, network, compute, and facilities tooling.",
      "Attach affected racks, customers, GPUs, circuits, and runbooks to every incident.",
      "Build clean timelines for postmortems, SLA reviews, and customer updates.",
      "Route work to the right owner without copying context between tools.",
    ],
    visualTitle: "Incident RV-2048",
    visualRows: [
      ["Signal", "Rack A17 inlet temp", "Critical", "02:14"],
      ["Impact", "16 GPU nodes", "Customer A", "02:16"],
      ["Owner", "Thermal ops", "Assigned", "02:18"],
      ["Action", "Shift load + inspect CRAH", "Running", "02:20"],
    ],
  },
  capacity: {
    eyebrow: "ReckVisor Capacity",
    title: "Capacity planning for high-density AI infrastructure.",
    summary:
      "Model rack fit, power envelope, thermal margin, and customer demand before GPU deployments turn into operational surprises.",
    icon: BarChart3,
    metric: "18MW",
    metricLabel: "modeled sellable capacity",
    bullets: [
      "Forecast usable power, cooling, space, ports, and customer allocations by site.",
      "Compare deployment scenarios before accepting new AI cluster demand.",
      "Highlight stranded capacity, overcommitted rooms, and thermal chokepoints.",
      "Give sales, finance, and infrastructure teams the same capacity truth.",
    ],
    visualTitle: "Capacity scenario",
    visualRows: [
      ["Warsaw DC-1", "78% power", "64 racks open", "Good"],
      ["Frankfurt POP", "91% cooling", "12 racks open", "Tight"],
      ["Paris cage", "53% power", "28 racks open", "Good"],
      ["London edge", "96% power", "4 racks open", "Hold"],
    ],
  },
};

export const featureCards = [
  {
    title: "Rack-aware operations",
    body: "Every incident, customer, asset, and plan can be traced back to its physical rack, room, zone, circuit, and owner.",
    icon: Server,
  },
  {
    title: "Power and cooling context",
    body: "See the margin that matters for GPU density: power draw, feeds, cooling zones, inlet risk, and thermal watchlists.",
    icon: Snowflake,
  },
  {
    title: "Customer blast radius",
    body: "Know which tenants, labs, clusters, and contracts are affected before the first status update goes out.",
    icon: Users,
  },
  {
    title: "Capacity scenarios",
    body: "Test what a new GPU cluster does to room-level capacity, rack fit, and operational risk before deployment.",
    icon: LineChart,
  },
  {
    title: "Workflow memory",
    body: "Turn incidents, changes, audits, and expansion plans into reusable operational history instead of buried tickets.",
    icon: Workflow,
  },
  {
    title: "Integration ready",
    body: "Designed to connect with observability, ticketing, DCIM sensors, inventory exports, and internal customer systems.",
    icon: PlugZap,
  },
];

export const trustNames = [
  "CoreWeave",
  "Lambda",
  "Nebius",
  "Equinix",
  "Digital Realty",
  "OVHcloud",
  "CyrusOne",
  "Vantage",
  "Scaleway",
  "Hetzner",
];

export const testimonials = [
  {
    quote:
      "ReckVisor is the first product that speaks both languages: the rack room and the customer room. It changed how we run capacity reviews.",
    name: "Marta Nowak",
    role: "Head of Infrastructure Operations, EU GPU Cloud",
  },
  {
    quote:
      "Our incident calls stopped becoming detective work. The affected racks, circuits, and tenants are visible before the bridge starts.",
    name: "Jonas Richter",
    role: "Director of Data Center Reliability, AI Infrastructure Lab",
  },
  {
    quote:
      "The product feels built for high-density environments. Capacity is finally a shared number instead of four teams arguing from four exports.",
    name: "Elena Kovacs",
    role: "VP Colocation Operations, Regional Data Centers",
  },
];

export const stats = [
  { value: "3", label: "core modules for AI data center ops" },
  { value: "A/B", label: "power path and rack dependency tracking" },
  { value: "24/7", label: "incident context for operations teams" },
  { value: "EU", label: "built from Poland for European infrastructure teams" },
];

export const platformRows = [
  ["Rack A17", "16x H200 nodes", "38.4kW", "Inlet rising", "Customer A"],
  ["Rack B04", "8x MI300X nodes", "22.1kW", "Stable", "Internal lab"],
  ["Rack C12", "Fabric switches", "11.8kW", "PDU feed watch", "Shared"],
  ["Rack D09", "Storage cluster", "17.3kW", "Stable", "Customer C"],
];

export const timeline = [
  ["02:14", "Thermal anomaly detected on Rack A17"],
  ["02:16", "16 GPU nodes and 2 customer clusters mapped to impact"],
  ["02:18", "Capacity engine recommends shifting 120kW to Zone B"],
  ["02:31", "Customer update generated with rack and service context"],
];

export const pricingPlans = [
  {
    name: "Launch",
    price: "From EUR 2,400/mo",
    body: "For emerging GPU cloud and lab teams standardizing inventory and incident workflows.",
    items: ["Up to 300 racks", "Inventory and Incidents", "Email support", "Quarterly capacity review"],
  },
  {
    name: "Scale",
    price: "Custom",
    body: "For colocation and AI infrastructure operators managing multiple sites and customers.",
    items: ["Multi-site operations", "Capacity scenarios", "Customer impact mapping", "Priority support"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    body: "For regulated infrastructure teams needing custom integrations, controls, and rollout support.",
    items: ["SSO and audit controls", "Custom integrations", "Dedicated success lead", "Security review support"],
  },
];

export const faqs = [
  [
    "Is ReckVisor a DCIM replacement?",
    "ReckVisor can replace spreadsheet-led DCIM workflows, but it can also sit beside existing DCIM, observability, and ticketing systems as the AI infrastructure operations layer.",
  ],
  [
    "Is this only for GPU cloud providers?",
    "No. GPU clouds are the sharpest use case, but the platform also fits AI labs, colocation teams, HPC sites, and enterprise teams running high-density infrastructure.",
  ],
  [
    "Does ReckVisor manage customer impact?",
    "Yes. Assets, racks, incidents, and capacity plans can be tied to customers, internal teams, clusters, and services so operations can communicate impact quickly.",
  ],
  [
    "Where is ReckVisor based?",
    "ReckVisor is a Poland and EU-based product startup built for infrastructure teams operating in demanding European and global data center environments.",
  ],
];

export const opsIcons = [Map, Gauge, Network, Activity, Layers3, Lock];
