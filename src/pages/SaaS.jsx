import {
  BarChart3,
  Cloud,
  Code2,
  Compass,
  CreditCard,
  GitBranch,
  Layers,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import SolutionPageLayout from "../components/SolutionPageLayout";
import SaaSShowcase from "../components/SaaSShowcase";

const SAAS_HERO = {
  eyebrow: "SaaS Product Engineering",
  headlineLine1: "Multi-Tenant SaaS Platforms",
  headlineLine2: "Engineered to Scale.",
  subheadline:
    "Subscription billing, tenant isolation, self-serve onboarding, and resilient cloud architectures built by Artlysoft Private Limited to turn ambitious product ideas into high-growth SaaS businesses.",
  primaryCtaLabel: "Request SaaS Consultation",
  primaryCtaHref: "/contact/enquiry",
  secondaryCtaLabel: "Explore Platform Preview",
  showcase: <SaaSShowcase />,
};

const SOLUTIONS_HEADER = {
  eyebrow: "SaaS Capabilities",
  title: "Platforms Built for Recurring Cloud Growth.",
  subtitle:
    "Full-stack multi-tenant architectures, subscription engines, and self-serve product experiences designed to launch fast and scale globally.",
};

const SAAS_SOLUTIONS = [
  {
    id: "multi-tenant-core",
    eyebrow: "Architecture",
    title: "Multi-Tenant Cloud Core",
    description:
      "Design resilient SaaS backends with strict tenant data isolation, region-aware routing, and zero-downtime schema migrations.",
    icon: <Layers size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "subscription-billing",
    eyebrow: "Monetization",
    title: "Subscription & Usage Billing",
    description:
      "Launch tiered plans, metered usage tracking, seat licensing, trial conversions, and automated invoicing with Stripe and payment APIs.",
    icon: <CreditCard size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "self-serve-onboarding",
    eyebrow: "Activation",
    title: "Self-Serve Onboarding & Portals",
    description:
      "Convert signups into active teams through instant workspace provisioning, guided setup flows, and intuitive customer admin portals.",
    icon: <Users size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "enterprise-sso",
    eyebrow: "Security",
    title: "Enterprise SSO, RBAC & Isolation",
    description:
      "Win enterprise deals with SAML 2.0, OIDC single sign-on, custom role permissions, audit logs, and tenant-level encryption.",
    icon: <ShieldCheck size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "public-apis",
    eyebrow: "Extensibility",
    title: "Public APIs, SDKs & Webhooks",
    description:
      "Empower customer ecosystems with rate-limited REST and GraphQL APIs, signed event webhooks, and developer-ready documentation.",
    icon: <GitBranch size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "product-telemetry",
    eyebrow: "Observability",
    title: "Product Telemetry & Analytics",
    description:
      "Track feature adoption, retention cohorts, tenant health scores, and infrastructure performance from real-time dashboards.",
    icon: <BarChart3 size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
];

const PROCESS_HEADER = {
  eyebrow: "OUR PROCESS",
  titleLead: "From Product Concept",
  titleAccent: "To Scalable SaaS Growth.",
  description:
    "At Artlysoft, we help founders and product teams turn bold SaaS visions into dependable cloud platforms. Our engineering process balances rapid market launch with clean multi-tenant foundations built for long-term scale.",
};

const PROCESS_STEPS = [
  {
    id: "discovery",
    tag: "Discovery",
    title: "Product Discovery & Market Fit",
    description:
      "We clarify user personas, core product workflows, pricing models, and tenant requirements to define a focused, high-impact SaaS roadmap.",
    points: ["Product Strategy", "User Journeys", "Pricing & Tier Scope"],
    Icon: Compass,
  },
  {
    id: "architecture",
    tag: "Architecture",
    title: "Multi-Tenant Architecture & Billing",
    description:
      "We design database isolation strategies, authentication flows, subscription billing hooks, and cloud infrastructure engineered for predictable growth.",
    points: ["Tenant Isolation", "Cloud Blueprint", "Billing Integration"],
    Icon: Layers,
  },
  {
    id: "engineering",
    tag: "Engineering",
    title: "Full-Stack SaaS Build & APIs",
    description:
      "Our engineers build fast, accessible web interfaces, multi-tenant APIs, and automated CI/CD pipelines through transparent agile sprints.",
    points: ["Frontend & Design System", "API Engineering", "Automated Testing"],
    Icon: Code2,
  },
  {
    id: "launch",
    tag: "Optimization",
    title: "Launch, Scale & Telemetry",
    description:
      "We harden performance, observability, caching, and security posture so your SaaS platform handles onboarding spikes effortlessly.",
    points: ["Load Optimization", "Observability", "Security Hardening"],
    Icon: Rocket,
  },
  {
    id: "iterate",
    tag: "Continuity",
    title: "Iterate & Expand Capabilities",
    description:
      "Post-launch, we partner with your team to ship new modules, enterprise readiness features, and AI-powered capabilities based on user insights.",
    points: ["Feature Releases", "Enterprise Readiness", "Continuous Scaling"],
    Icon: RefreshCw,
  },
];

const WHY_CHOOSE_HEADER = {
  eyebrow: "THE ARTLYSOFT DIFFERENCE",
  title: "Why Choose Artlysoft for SaaS Engineering.",
  subtitle:
    "We combine cloud-native product engineering, crisp user experience, and commercial SaaS expertise to help you ship faster and scale with confidence.",
};

const WHY_CHOOSE_ITEMS = [
  {
    id: "tenant-isolation",
    tag: "Tenant-First Design",
    title: "True Multi-Tenant Isolation",
    description:
      "Architected from day one for clean tenant boundaries, per-customer configuration, and reliable data governance as your user base multiplies.",
    Icon: Layers,
  },
  {
    id: "billing-ready",
    tag: "Revenue Ready",
    title: "Flexible Billing & Metering",
    description:
      "Support flat-rate subscriptions, seat-based licensing, usage metering, and enterprise invoicing without rewriting core product logic.",
    Icon: CreditCard,
  },
  {
    id: "enterprise-trust",
    tag: "Enterprise Trust",
    title: "Built-In SSO & Compliance",
    description:
      "Accelerate upmarket adoption with SAML/OIDC authentication, granular role controls, and exportable audit logs built directly into the platform.",
    Icon: ShieldCheck,
  },
  {
    id: "api-driven",
    tag: "API-Driven",
    title: "Extensible Integration Layer",
    description:
      "Clean APIs and event webhooks make it effortless for customers and partners to connect your SaaS product into their daily workflows.",
    Icon: GitBranch,
  },
  {
    id: "cloud-native",
    tag: "Cloud Native",
    title: "Auto-Scaling Infrastructure",
    description:
      "Containerized cloud deployments, resilient queues, and automated failover keep response times fast across regions and traffic peaks.",
    Icon: Cloud,
  },
  {
    id: "product-velocity",
    tag: "Product Velocity",
    title: "Continuous Release & Evolution",
    description:
      "Modular codebases and automated testing let your product team ship new capabilities weekly without accumulating technical debt.",
    Icon: Zap,
  },
];

const CLOSING_STATEMENT = {
  title: "SaaS Architecture Built for Long-Term Recurring Growth.",
  description:
    "From initial MVP architecture to global multi-region SaaS scale, Artlysoft partners with your team at every stage of your product lifecycle.",
  ctaLabel: "Let's Discuss Your SaaS Product",
  ctaHref: "/contact/enquiry",
};

export default function SaaS() {
  return (
    <SolutionPageLayout
      hero={SAAS_HERO}
      solutionsHeader={SOLUTIONS_HEADER}
      solutions={SAAS_SOLUTIONS}
      processHeader={PROCESS_HEADER}
      processSteps={PROCESS_STEPS}
      whyChooseHeader={WHY_CHOOSE_HEADER}
      whyChooseItems={WHY_CHOOSE_ITEMS}
      closingStatement={CLOSING_STATEMENT}
      ids={{
        solutionsHeadingId: "saas-solutions-heading",
        processHeadingId: "saas-process-heading",
        whyHeadingId: "saas-why-heading",
        closingHeadingId: "saas-closing-heading",
      }}
    />
  );
}
