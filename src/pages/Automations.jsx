import {
  Activity,
  Bot,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCheck2,
  GitBranch,
  Layers,
  LayoutDashboard,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import SolutionPageLayout from "../components/SolutionPageLayout";

const AUTOMATIONS_HERO = {
  eyebrow: "Intelligent Automation Solutions",
  headlineLine1: "Streamlined Workflows",
  headlineLine2: "Executed at Speed.",
  subheadline:
    "End-to-end process orchestration, AI-assisted document triage, and event-driven system integrations engineered by Artlysoft Private Limited to eliminate manual bottlenecks across your operations.",
  primaryCtaLabel: "Request Automation Demo",
  primaryCtaHref: "/contact/enquiry",
  secondaryCtaLabel: "Explore Workflow Preview",
  dashboard: {
    sidebarAriaLabel: "Automation workspace sidebar",
    brandTitle: "Artlysoft Flow",
    brandPlan: "Automation Hub",
    avatarText: "AU",
    accountName: "Automation Ops",
    accountEmail: "flows@artlysoft.com",
    monthBadge: "Aug 2026",
    quarterBadge: "FY 2025 – 2026",
    searchPlaceholder: "Search pipelines, triggers, logs…",
    notifyMessage: "All automation queues and workers running cleanly",
    newButtonLabel: "New pipeline",
    newButtonMessage: "New event-driven automation pipeline created",
    chartTitle: "Automated executions & manual hours saved",
    primaryLegend: "Automated tasks",
    secondaryLegend: "Queued retries",
    exportMessage: "Automation execution & ROI report exported",
    primaryUnit: "tasks",
    secondaryUnit: "retries",
    defaultStatusText: "AI triage & API connectors active across 18 pipelines",
    defaultStatusSla: "99.94%",
    maxMonth: 160000,
    maxQuarter: 520000,
    metrics: {
      month: [
        { label: "Active Pipelines", value: "340", delta: "+22.6%" },
        { label: "Tasks Automated", value: "148k", delta: "+28.4%" },
        { label: "Hours Saved / Mo", value: "4,820h", delta: "+19.1%" },
        { label: "Success Rate", value: "99.94%", delta: "+0.18%" },
      ],
      quarter: [
        { label: "Active Pipelines", value: "980", delta: "+31.2%" },
        { label: "Tasks Automated", value: "442k", delta: "+34.5%" },
        { label: "Hours Saved / Qtr", value: "14.4k h", delta: "+24.8%" },
        { label: "Success Rate", value: "99.95%", delta: "+0.22%" },
      ],
    },
    volume: {
      month: [
        { label: "Jan", automated: 76000, synced: 1200 },
        { label: "Feb", automated: 88400, synced: 1050 },
        { label: "Mar", automated: 96200, synced: 980 },
        { label: "Apr", automated: 108500, synced: 920 },
        { label: "May", automated: 119000, synced: 840 },
        { label: "Jun", automated: 129400, synced: 790 },
        { label: "Jul", automated: 138800, synced: 710 },
        { label: "Aug", automated: 148000, synced: 640 },
      ],
      quarter: [
        { label: "Q1 '25", automated: 260600, synced: 3230 },
        { label: "Q2 '25", automated: 356900, synced: 2550 },
        { label: "Q3 '25", automated: 392400, synced: 2180 },
        { label: "Q4 '25", automated: 428000, synced: 1940 },
        { label: "Q1 '26", automated: 458200, synced: 1760 },
        { label: "Q2 '26", automated: 492000, synced: 1520 },
      ],
    },
    primaryNav: [
      { id: "overview", label: "Overview", icon: LayoutDashboard, badge: "" },
      { id: "pipelines", label: "Pipelines", icon: Workflow, badge: "18" },
      { id: "executions", label: "Executions", icon: Activity, badge: "" },
    ],
    modulesNav: [
      { id: "ai-triage", label: "AI Triage", icon: Sparkles, badge: "6" },
      { id: "connectors", label: "Connectors", icon: GitBranch, badge: "" },
      { id: "triggers", label: "Triggers & Rules", icon: Zap, badge: "" },
      { id: "queues", label: "Queues & Retries", icon: RefreshCw, badge: "" },
      { id: "audit", label: "Audit Logs", icon: ShieldCheck, badge: "" },
    ],
    quickActions: [
      {
        id: "workflow",
        label: "Create workflow",
        hint: "Visual trigger-to-action pipeline initialized",
        icon: Workflow,
      },
      {
        id: "connector",
        label: "Add connector",
        hint: "ERP & CRM webhook connector authenticated",
        icon: Webhook,
      },
      {
        id: "agent",
        label: "Train AI router",
        hint: "Document classification model updated",
        icon: Bot,
      },
      {
        id: "logs",
        label: "Export run logs",
        hint: "Immutable automation audit log exported",
        icon: FileCheck2,
      },
    ],
  },
};

const SOLUTIONS_HEADER = {
  eyebrow: "Automation Solutions",
  title: "Intelligent Workflows Built for Speed and Accuracy.",
  subtitle:
    "Replace repetitive manual handoffs with event-driven pipelines, AI classification, and resilient system integrations across your business stack.",
};

const AUTOMATION_SOLUTIONS = [
  {
    id: "workflow-orchestration",
    eyebrow: "Orchestration",
    title: "End-to-End Workflow Automation",
    description:
      "Automate multi-step approvals, onboarding sequences, and operational handoffs across departments with zero manual chasing.",
    icon: <Workflow size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "ai-triage",
    eyebrow: "Intelligence",
    title: "AI Document & Ticket Triage",
    description:
      "Extract structured data from invoices, forms, and support queues using LLM-powered routing, validation, and smart summarization.",
    icon: <Cpu size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "api-webhook-sync",
    eyebrow: "Connectivity",
    title: "Cross-App API & Webhook Sync",
    description:
      "Keep CRM, ERP, billing, and communication tools synchronized in real time through custom API bridges and event webhooks.",
    icon: <GitBranch size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "back-office-rpa",
    eyebrow: "Operations",
    title: "Back-Office & Finance Automation",
    description:
      "Streamline invoice matching, payroll prep, report generation, and compliance checks with deterministic rule engines.",
    icon: <Zap size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "etl-pipelines",
    eyebrow: "Data Flow",
    title: "Scheduled ETL & Event Pipelines",
    description:
      "Clean, transform, and move high-volume operational records automatically between databases, warehouses, and BI dashboards.",
    icon: <Database size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "reliability-audits",
    eyebrow: "Reliability",
    title: "Monitoring, Retries & Audit Logs",
    description:
      "Guarantee execution transparency with dead-letter queues, automatic exponential retries, alerting, and complete audit histories.",
    icon: <ShieldCheck size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
];

const PROCESS_HEADER = {
  eyebrow: "OUR PROCESS",
  titleLead: "From Manual Bottlenecks",
  titleAccent: "To Autonomous Operations.",
  description:
    "At Artlysoft, we design automation around measurable business impact. Our structured engineering approach uncovers high-friction workflows, connects your systems cleanly, and ensures every automated pipeline runs reliably.",
};

const PROCESS_STEPS = [
  {
    id: "audit",
    tag: "Discovery",
    title: "Process Audit & Bottleneck Mapping",
    description:
      "We shadow existing workflows, measure manual effort, and pinpoint high-ROI automation candidates across operations, finance, and support.",
    points: ["Workflow Mapping", "Bottleneck Audit", "ROI Prioritization"],
    Icon: Compass,
  },
  {
    id: "blueprint",
    tag: "Architecture",
    title: "Workflow Design & Connector Blueprint",
    description:
      "We define trigger conditions, exception handling, human-in-the-loop approvals, and secure API authentication across every integrated system.",
    points: ["Event Architecture", "Exception Rules", "Connector Security"],
    Icon: Layers,
  },
  {
    id: "build",
    tag: "Engineering",
    title: "Pipeline Build & AI Integration",
    description:
      "We engineer custom automation workers, AI document parsers, and resilient webhooks that integrate seamlessly with your existing software stack.",
    points: ["Custom Pipelines", "AI Extraction", "Webhook & API Sync"],
    Icon: Code2,
  },
  {
    id: "optimize",
    tag: "Optimization",
    title: "Load Testing & Reliability Tuning",
    description:
      "We validate edge cases, configure idempotency and retry policies, and deploy real-time observability dashboards before go-live.",
    points: ["Edge-Case Testing", "Retry Policies", "Latency Tuning"],
    Icon: Rocket,
  },
  {
    id: "expand",
    tag: "Continuity",
    title: "Monitor, Measure & Expand",
    description:
      "As your business evolves, we track hours saved, refine AI routing accuracy, and expand automation coverage to additional teams.",
    points: ["SLA Monitoring", "Model Tuning", "Continuous Expansion"],
    Icon: RefreshCw,
  },
];

const WHY_CHOOSE_HEADER = {
  eyebrow: "THE ARTLYSOFT DIFFERENCE",
  title: "Why Choose Artlysoft for Workflow Automations.",
  subtitle:
    "We build production-grade automations with software engineering rigor—combining deterministic reliability, AI intelligence, and clear operational visibility.",
};

const WHY_CHOOSE_ITEMS = [
  {
    id: "real-workflows",
    tag: "Zero Friction",
    title: "Designed Around Real Teams",
    description:
      "Automations adapt to how your teams actually approve, review, and collaborate—removing busywork without disrupting existing processes.",
    Icon: Clock,
  },
  {
    id: "human-in-loop",
    tag: "Controlled Flow",
    title: "Smart Escalations & Approvals",
    description:
      "Built-in human-in-the-loop checkpoints ensure sensitive exceptions, financial thresholds, and edge cases always route to the right owner.",
    Icon: CheckCircle2,
  },
  {
    id: "fault-tolerant",
    tag: "Resilient Runs",
    title: "Fault-Tolerant Retries & Alerts",
    description:
      "Idempotent workers, dead-letter queues, and instant failure alerts prevent dropped records even when external APIs experience downtime.",
    Icon: ShieldCheck,
  },
  {
    id: "open-connectors",
    tag: "Open Connectivity",
    title: "Custom Connectors for Any Stack",
    description:
      "Go beyond off-the-shelf templates with bespoke integrations for proprietary databases, legacy ERPs, and internal microservices.",
    Icon: GitBranch,
  },
  {
    id: "ai-augmented",
    tag: "AI Augmented",
    title: "Intelligent Classification & Routing",
    description:
      "Combine deterministic business rules with AI extraction and classification to handle unstructured emails, PDFs, and customer requests.",
    Icon: Sparkles,
  },
  {
    id: "measurable-roi",
    tag: "Measurable ROI",
    title: "Clear Time & Cost Savings",
    description:
      "Real-time execution telemetry tracks tasks completed, error reduction, and hours returned to your organization every single week.",
    Icon: TrendingUp,
  },
];

const CLOSING_STATEMENT = {
  title: "Automation That Scales Effortlessly Across Every Department.",
  description:
    "From eliminating repetitive manual tasks to orchestrating complex multi-system workflows, Artlysoft helps your teams operate faster with complete reliability.",
  ctaLabel: "Let's Discuss Your Automation Goals",
  ctaHref: "/contact/enquiry",
};

export default function Automations() {
  return (
    <SolutionPageLayout
      hero={AUTOMATIONS_HERO}
      solutionsHeader={SOLUTIONS_HEADER}
      solutions={AUTOMATION_SOLUTIONS}
      processHeader={PROCESS_HEADER}
      processSteps={PROCESS_STEPS}
      whyChooseHeader={WHY_CHOOSE_HEADER}
      whyChooseItems={WHY_CHOOSE_ITEMS}
      closingStatement={CLOSING_STATEMENT}
      ids={{
        solutionsHeadingId: "automations-solutions-heading",
        processHeadingId: "automations-process-heading",
        whyHeadingId: "automations-why-heading",
        closingHeadingId: "automations-closing-heading",
      }}
    />
  );
}
