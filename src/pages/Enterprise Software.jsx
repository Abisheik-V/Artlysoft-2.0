import {
  BarChart3,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  GitBranch,
  Handshake,
  Layers,
  RefreshCw,
  Rocket,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Workflow,
} from "lucide-react";
import SolutionPageLayout from "../components/SolutionPageLayout";

const SOLUTIONS_HEADER = {
  eyebrow: "Enterprise Solutions",
  title: "Solutions Built for Enterprise Complexity.",
  subtitle:
    "Modular, secure, and deeply integrated software systems designed to streamline operations across departments and global teams.",
};

const ENTERPRISE_SOLUTIONS = [
  {
    id: "custom-erp",
    eyebrow: "Core Operations",
    title: "Custom ERP Platforms",
    description:
      "Unify finance, procurement, inventory, and multi-entity operations in one custom-engineered enterprise resource planning system.",
    icon: <Building2 size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "enterprise-crm",
    eyebrow: "Customer Systems",
    title: "Enterprise CRM & Portals",
    description:
      "Manage customer lifecycles, partner portals, and service workflows with granular role-based permissions and real-time visibility.",
    icon: <Users size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "workflow-automation",
    eyebrow: "Orchestration",
    title: "Workflow Automation Engines",
    description:
      "Replace manual approvals and fragmented spreadsheets with rule-driven, auditable business process automation.",
    icon: <Workflow size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "data-bi",
    eyebrow: "Analytics",
    title: "Data Warehousing & BI",
    description:
      "Consolidate distributed data pipelines into real-time executive dashboards, operational metrics, and automated reporting.",
    icon: <BarChart3 size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "api-integration",
    eyebrow: "Connectivity",
    title: "API & Legacy Modernization",
    description:
      "Connect legacy mainframes, third-party SaaS tools, and modern cloud microservices through resilient, event-driven APIs.",
    icon: <GitBranch size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "security-iam",
    eyebrow: "Governance",
    title: "Security, IAM & Compliance",
    description:
      "Enforce enterprise SSO, fine-grained RBAC, end-to-end encryption, and immutable audit trails across every workflow.",
    icon: <ShieldCheck size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
];

const PROCESS_HEADER = {
  eyebrow: "OUR PROCESS",
  titleLead: "Transforming Business Challenges",
  titleAccent: "Into Digital Opportunities.",
  description:
    "At Artlysoft, we believe successful enterprise transformation starts with understanding your business. Our structured approach combines strategic planning, modern technology and continuous improvement to deliver solutions that align with your business objectives, simplify operations and create long-term value.",
};

const PROCESS_STEPS = [
  {
    id: "discover",
    tag: "Discovery",
    title: "Discover & Understand",
    description:
      "We begin by understanding your business goals, existing systems, operational challenges and technology requirements to identify the right opportunities for transformation.",
    points: ["Business Analysis", "Requirement Gathering", "Gap Analysis"],
    Icon: Compass,
  },
  {
    id: "strategize",
    tag: "Architecture",
    title: "Strategize & Architect",
    description:
      "We develop a clear technology roadmap and solution architecture, selecting the right tools, platforms and technologies to meet your business needs and future growth plans.",
    points: ["Solution Architecture", "Technology Strategy", "Roadmap Planning"],
    Icon: Layers,
  },
  {
    id: "develop",
    tag: "Engineering",
    title: "Develop & Integrate",
    description:
      "Our development approach focuses on building secure, scalable and customized enterprise solutions while ensuring seamless integration with your existing applications, platforms and business workflows.",
    points: ["Custom Development", "System Integration", "Agile Delivery"],
    Icon: Code2,
  },
  {
    id: "deploy",
    tag: "Optimization",
    title: "Deploy & Optimize",
    description:
      "We implement solutions through structured testing, deployment and performance optimization to support reliable operations, better user experiences and business continuity.",
    points: ["Quality Assurance", "Deployment", "Performance Optimization"],
    Icon: Rocket,
  },
  {
    id: "support",
    tag: "Continuity",
    title: "Support & Evolve",
    description:
      "Our journey continues beyond deployment. We support your evolving business requirements through ongoing maintenance, enhancements and technology improvements.",
    points: ["Technical Support", "Maintenance", "Continuous Improvement"],
    Icon: RefreshCw,
  },
];

const WHY_CHOOSE_HEADER = {
  eyebrow: "THE ARTLYSOFT DIFFERENCE",
  title: "Why Choose Artlysoft for Enterprise Solutions.",
  subtitle:
    "We combine deep engineering rigor, modern cloud architecture, and long-term business alignment to build enterprise software that scales reliably with your organization.",
};

const WHY_CHOOSE_ITEMS = [
  {
    id: "tailored-workflows",
    tag: "Bespoke Fit",
    title: "Tailored to Your Business Workflows",
    description:
      "Every system is architected around your exact operational rules, approval hierarchies, and domain complexity—never forcing your teams into rigid templates.",
    Icon: SlidersHorizontal,
  },
  {
    id: "security-governance",
    tag: "Zero-Trust Ready",
    title: "Enterprise-Grade Security & Governance",
    description:
      "Built with fine-grained role-based permissions, SSO and SAML integration, end-to-end encryption, and complete auditability across every action.",
    Icon: ShieldCheck,
  },
  {
    id: "seamless-integration",
    tag: "Unified Systems",
    title: "Seamless Ecosystem Integration",
    description:
      "Connect legacy ERPs, CRM platforms, payment gateways, and third-party APIs into a single cohesive data and operational layer.",
    Icon: GitBranch,
  },
  {
    id: "cloud-scalability",
    tag: "High Availability",
    title: "Cloud-Native Scalability & Resilience",
    description:
      "Engineered for multi-tenant performance, horizontal cloud scaling, automated failover, and dependable uptime under demanding enterprise loads.",
    Icon: Cloud,
  },
  {
    id: "transparent-delivery",
    tag: "Predictable Execution",
    title: "Transparent Agile Delivery",
    description:
      "Clear architectural milestones, regular sprint demonstrations, and direct engineering communication from blueprint through production launch.",
    Icon: CheckCircle2,
  },
  {
    id: "long-term-evolution",
    tag: "Ongoing Value",
    title: "Long-Term Partnership & Evolution",
    description:
      "Dedicated post-deployment support, proactive optimization, and continuous feature evolution as your organization expands into new markets.",
    Icon: Handshake,
  },
];

const CLOSING_STATEMENT = {
  title: "Technology Transformation That Grows With Your Business.",
  description:
    "From initial planning to continuous innovation, Artlysoft partners with your organization at every stage of its digital transformation journey.",
  ctaLabel: "Let's Discuss Your Enterprise Project",
  ctaHref: "/contact/enquiry",
};

export default function EnterpriseSoftware() {
  return (
    <SolutionPageLayout
      solutionsHeader={SOLUTIONS_HEADER}
      solutions={ENTERPRISE_SOLUTIONS}
      processHeader={PROCESS_HEADER}
      processSteps={PROCESS_STEPS}
      whyChooseHeader={WHY_CHOOSE_HEADER}
      whyChooseItems={WHY_CHOOSE_ITEMS}
      closingStatement={CLOSING_STATEMENT}
      ids={{
        solutionsHeadingId: "enterprise-solutions-heading",
        processHeadingId: "enterprise-process-heading",
        whyHeadingId: "enterprise-why-heading",
        closingHeadingId: "enterprise-closing-heading",
      }}
    />
  );
}
