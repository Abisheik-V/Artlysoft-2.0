import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Activity,
  ArrowRight,
  Bell,
  Building2,
  ChevronsUpDown,
  Database,
  Download,
  FileCheck2,
  FolderKanban,
  GitBranch,
  KeyRound,
  LayoutDashboard,
  Plus,
  Search,
  Server,
  ShieldCheck,
  TrendingUp,
  Workflow,
} from "lucide-react";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const SMOOTH_EASE = [0.16, 1, 0.3, 1];
const SCROLL_SCRUB_DISTANCE = 360;

const DASHBOARD_METRICS = {
  month: [
    { label: "Active Tenants", value: "1,284", delta: "+18.4%" },
    { label: "API Throughput", value: "48.6M", delta: "+14.1%" },
    { label: "Automated Runs", value: "9,420", delta: "+19.3%" },
    { label: "Platform Uptime", value: "99.99%", delta: "+0.02%" },
  ],
  quarter: [
    { label: "Active Tenants", value: "3,840", delta: "+24.2%" },
    { label: "API Throughput", value: "142.8M", delta: "+21.6%" },
    { label: "Automated Runs", value: "28,650", delta: "+26.8%" },
    { label: "Platform Uptime", value: "99.98%", delta: "+0.01%" },
  ],
};

const DASHBOARD_VOLUME = {
  month: [
    { label: "Jan", automated: 5400, synced: 2100 },
    { label: "Feb", automated: 6300, synced: 2400 },
    { label: "Mar", automated: 6100, synced: 2250 },
    { label: "Apr", automated: 7400, synced: 2700 },
    { label: "May", automated: 7900, synced: 2600 },
    { label: "Jun", automated: 8800, synced: 3100 },
    { label: "Jul", automated: 8500, synced: 2950 },
    { label: "Aug", automated: 9420, synced: 3350 },
  ],
  quarter: [
    { label: "Q1 '25", automated: 17800, synced: 6750 },
    { label: "Q2 '25", automated: 24100, synced: 8400 },
    { label: "Q3 '25", automated: 26720, synced: 9200 },
    { label: "Q4 '25", automated: 29400, synced: 9850 },
    { label: "Q1 '26", automated: 32100, synced: 10600 },
    { label: "Q2 '26", automated: 35800, synced: 11400 },
  ],
};

const DASHBOARD_PRIMARY_NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, badge: "" },
  { id: "operations", label: "Operations", icon: Activity, badge: "12" },
  { id: "workflows", label: "Workflows", icon: Workflow, badge: "" },
];

const DASHBOARD_MODULES_NAV = [
  { id: "erp", label: "ERP & Finance", icon: Building2, badge: "4" },
  { id: "data", label: "Data Mesh", icon: Database, badge: "" },
  { id: "rbac", label: "Identity & RBAC", icon: KeyRound, badge: "" },
  { id: "gateway", label: "API Gateway", icon: GitBranch, badge: "" },
  { id: "audit", label: "Compliance", icon: ShieldCheck, badge: "" },
];

const DASHBOARD_QUICK_ACTIONS = [
  {
    id: "service",
    label: "Deploy service",
    hint: "Microservice rollout queued across clusters",
    icon: Server,
  },
  {
    id: "tenant",
    label: "Provision tenant",
    hint: "Isolated enterprise workspace initialized",
    icon: FolderKanban,
  },
  {
    id: "sso",
    label: "Configure SSO",
    hint: "SAML 2.0 & RBAC policy verified",
    icon: KeyRound,
  },
  {
    id: "audit",
    label: "Audit report",
    hint: "SOC2 & compliance summary generated",
    icon: FileCheck2,
  },
];

const DEFAULT_DASHBOARD_CONFIG = {
  sidebarAriaLabel: "Enterprise workspace sidebar",
  brandTitle: "Artlysoft Core",
  brandPlan: "Enterprise Suite",
  avatarText: "EN",
  accountName: "Enterprise Ops",
  accountEmail: "platform@artlysoft.com",
  monthBadge: "Aug 2026",
  quarterBadge: "FY 2025 – 2026",
  searchPlaceholder: "Search tenants, APIs, logs…",
  notifyMessage: "All enterprise clusters operating normally",
  newButtonLabel: "New workflow",
  newButtonMessage: "New enterprise workflow pipeline queued",
  chartTitle: "Enterprise throughput & automation",
  primaryLegend: "Automated runs",
  secondaryLegend: "Data syncs",
  exportMessage: "Enterprise telemetry CSV exported",
  primaryUnit: "runs",
  secondaryUnit: "syncs",
  defaultStatusText: "Multi-region ERP & API mesh synced",
  defaultStatusSla: "99.99%",
  maxMonth: 11000,
  maxQuarter: 40000,
  metrics: DASHBOARD_METRICS,
  volume: DASHBOARD_VOLUME,
  primaryNav: DASHBOARD_PRIMARY_NAV,
  modulesNav: DASHBOARD_MODULES_NAV,
  quickActions: DASHBOARD_QUICK_ACTIONS,
};

function VolumetricCloudBank({ side, variant, uid }) {
  const blurId = `ehero-cloud-${variant}-${side}-${uid}`;
  return (
    <svg
      viewBox="0 0 560 320"
      fill="none"
      aria-hidden="true"
      className={`artly-ehero-cloud-svg ${side === "right" ? "is-right" : ""}`}
    >
      <defs>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <g filter={`url(#${blurId})`} className="artly-ehero-cloud-shade">
        <ellipse cx="165" cy="236" rx="185" ry="42" />
        <ellipse cx="320" cy="244" rx="165" ry="34" />
      </g>
      <g filter={`url(#${blurId})`} className="artly-ehero-cloud-fill">
        <ellipse cx="85" cy="182" rx="125" ry="58" />
        <ellipse cx="190" cy="158" rx="140" ry="64" />
        <ellipse cx="305" cy="186" rx="130" ry="52" />
        <ellipse cx="410" cy="214" rx="115" ry="40" />
        <ellipse cx="230" cy="212" rx="235" ry="46" />
      </g>
      <g filter={`url(#${blurId})`} className="artly-ehero-cloud-highlight">
        <ellipse cx="178" cy="134" rx="92" ry="38" />
        <ellipse cx="282" cy="162" rx="84" ry="32" />
        <ellipse cx="90" cy="158" rx="78" ry="32" />
      </g>
    </svg>
  );
}

function EnterpriseWorkspaceDashboard({ config = DEFAULT_DASHBOARD_CONFIG }) {
  const dash = { ...DEFAULT_DASHBOARD_CONFIG, ...config };
  const [activeNavId, setActiveNavId] = useState(
    dash.primaryNav[0]?.id ?? "overview"
  );
  const [timeframe, setTimeframe] = useState("month");
  const [hoveredIdx, setHoveredIdx] = useState(5);
  const [actionNotice, setActionNotice] = useState("");

  const metrics = dash.metrics[timeframe];
  const volume = dash.volume[timeframe];
  const maxVal = timeframe === "month" ? dash.maxMonth : dash.maxQuarter;
  const activePoint = volume[hoveredIdx] ?? volume[volume.length - 1];

  const activeNavTitle =
    [...dash.primaryNav, ...dash.modulesNav].find((n) => n.id === activeNavId)
      ?.label ?? "Overview";

  return (
    <div className="artly-ework-shell">
      <aside aria-label={dash.sidebarAriaLabel} className="artly-ework-sidebar">
        <div className="artly-ework-sidebar-top">
          <div className="artly-ework-switcher">
            <div className="artly-ework-switcher-left">
              <span className="artly-ework-logo-box">
                <img src={artlysoftLogo} alt="" className="artly-ework-logo-img" />
              </span>
              <div className="artly-ework-switcher-meta">
                <p className="artly-ework-switcher-name">{dash.brandTitle}</p>
                <p className="artly-ework-switcher-plan">{dash.brandPlan}</p>
              </div>
            </div>
            <ChevronsUpDown size={14} className="artly-ework-muted-icon" aria-hidden="true" />
          </div>

          <div className="artly-ework-nav-group">
            {dash.primaryNav.map((item) => {
              const Icon = item.icon;
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNavId(item.id)}
                  className={`artly-ework-nav-btn ${isActive ? "is-active" : ""}`}
                >
                  <span className="artly-ework-nav-label">
                    <Icon size={14} strokeWidth={1.85} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span className="artly-ework-nav-badge">{item.badge}</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="artly-ework-modules-wrap">
            <p className="artly-ework-modules-heading">Modules</p>
            <div className="artly-ework-nav-group">
              {dash.modulesNav.map((item) => {
                const Icon = item.icon;
                const isActive = activeNavId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNavId(item.id)}
                    className={`artly-ework-nav-btn ${isActive ? "is-active" : ""}`}
                  >
                    <span className="artly-ework-nav-label">
                      <Icon size={14} strokeWidth={1.85} aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge ? (
                      <span className="artly-ework-nav-badge">{item.badge}</span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="artly-ework-account">
          <span className="artly-ework-avatar">{dash.avatarText}</span>
          <div className="artly-ework-account-meta">
            <p className="artly-ework-account-name">{dash.accountName}</p>
            <p className="artly-ework-account-mail">{dash.accountEmail}</p>
          </div>
        </div>
      </aside>

      <div className="artly-ework-main">
        <div className="artly-ework-topbar">
          <div className="artly-ework-topbar-left">
            <span className="artly-ework-topbar-title">{activeNavTitle}</span>
            <span className="artly-ework-topbar-pill">
              {timeframe === "month" ? dash.monthBadge : dash.quarterBadge}
            </span>
          </div>

          <div className="artly-ework-topbar-right">
            <div className="artly-ework-search-pill">
              <Search size={12} aria-hidden="true" />
              <span>{dash.searchPlaceholder}</span>
              <span className="artly-ework-kbd">⌘K</span>
            </div>

            <button
              type="button"
              aria-label="Notifications"
              onClick={() => setActionNotice(dash.notifyMessage)}
              className="artly-ework-icon-btn"
            >
              <Bell size={14} aria-hidden="true" />
              <span className="artly-ework-notify-dot" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setActionNotice(dash.newButtonMessage)}
              className="artly-ework-new-btn"
            >
              <Plus size={14} aria-hidden="true" />
              <span className="artly-ework-new-label-lg">
                {dash.newButtonLabel}
              </span>
              <span className="artly-ework-new-label-sm">New</span>
            </button>
          </div>
        </div>

        <div className="artly-ework-canvas">
          <div className="artly-ework-kpi-grid">
            {metrics.map((metric) => (
              <div key={metric.label} className="artly-ework-kpi-card">
                <p className="artly-ework-kpi-label">{metric.label}</p>
                <div className="artly-ework-kpi-row">
                  <span className="artly-ework-kpi-val">{metric.value}</span>
                  <span className="artly-ework-kpi-delta">
                    <TrendingUp size={10} aria-hidden="true" />
                    {metric.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="artly-ework-lower-grid">
            <div className="artly-ework-chart-card">
              <div className="artly-ework-chart-head">
                <div>
                  <h3 className="artly-ework-chart-title">{dash.chartTitle}</h3>
                  <div className="artly-ework-legend">
                    <span className="artly-ework-legend-item">
                      <span className="artly-ework-dot is-blue" />
                      {dash.primaryLegend}
                    </span>
                    <span className="artly-ework-legend-item">
                      <span className="artly-ework-dot is-slate" />
                      {dash.secondaryLegend}
                    </span>
                  </div>
                </div>

                <div className="artly-ework-chart-controls">
                  <div role="group" aria-label="Chart timeframe" className="artly-ework-seg">
                    <button
                      type="button"
                      onClick={() => {
                        setTimeframe("month");
                        setHoveredIdx(5);
                      }}
                      className={`artly-ework-seg-btn ${timeframe === "month" ? "is-active" : ""
                        }`}
                    >
                      Month
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimeframe("quarter");
                        setHoveredIdx(4);
                      }}
                      className={`artly-ework-seg-btn ${timeframe === "quarter" ? "is-active" : ""
                        }`}
                    >
                      Quarter
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label="Export telemetry report"
                    onClick={() => setActionNotice(dash.exportMessage)}
                    className="artly-ework-icon-btn is-sm"
                  >
                    <Download size={12} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="artly-ework-chart-summary">
                <span>
                  Selected: <strong>{activePoint.label}</strong>
                </span>
                <div className="artly-ework-chart-nums">
                  <span className="is-primary">
                    {activePoint.automated.toLocaleString()} {dash.primaryUnit}
                  </span>
                  <span className="is-muted">
                    +{activePoint.synced.toLocaleString()} {dash.secondaryUnit}
                  </span>
                </div>
              </div>

              <div className="artly-ework-plot">
                <div className="artly-ework-gridlines" aria-hidden="true">
                  {[0, 1, 2, 3].map((line) => (
                    <div key={line} className="artly-ework-gridline" />
                  ))}
                </div>

                <div className="artly-ework-bars">
                  {volume.map((pt, idx) => {
                    const autoPct = Math.max(
                      12,
                      Math.round((pt.automated / maxVal) * 100)
                    );
                    const syncPct = Math.max(
                      8,
                      Math.round((pt.synced / maxVal) * 100)
                    );
                    const isFocused = hoveredIdx === idx;
                    return (
                      <button
                        key={pt.label}
                        type="button"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                        aria-label={`${pt.label}: ${pt.automated.toLocaleString()} ${dash.primaryUnit}`}
                        className={`artly-ework-bar-btn ${isFocused ? "is-focused" : ""
                          }`}
                      >
                        <div className="artly-ework-bar-col">
                          <div
                            className="artly-ework-bar-primary"
                            style={{ height: `${autoPct}%` }}
                          />
                          <div
                            className="artly-ework-bar-secondary"
                            style={{ height: `${syncPct}%` }}
                          />
                        </div>
                        <span className="artly-ework-bar-label">{pt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="artly-ework-actions-col">
              <div className="artly-ework-actions-grid">
                {dash.quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => setActionNotice(action.hint)}
                      className="artly-ework-action-card"
                    >
                      <span className="artly-ework-action-icon" aria-hidden="true">
                        <Icon size={14} strokeWidth={1.8} />
                      </span>
                      <span className="artly-ework-action-label">
                        {action.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="artly-ework-status-bar">
                <span className="artly-ework-status-left">
                  <span className="artly-ework-status-dot" aria-hidden="true" />
                  <span>{actionNotice || dash.defaultStatusText}</span>
                </span>
                <span className="artly-ework-status-sla">
                  {dash.defaultStatusSla}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EnterpriseHero({
  eyebrow = "Enterprise Software Solutions",
  headlineLine1 = "Custom Enterprise Systems",
  headlineLine2 = "Built for Scale.",
  subheadline = "Mission-critical ERP platforms, unified workflow engines, and secure multi-tenant architectures engineered by Artlysoft Private Limited to modernize operations across your organization.",
  primaryCtaLabel = "Request Enterprise Demo",
  primaryCtaHref = "/contact/enquiry",
  secondaryCtaLabel = "Explore Platform Preview",
  tiltAngle = 20,
  dashboard,
  showcase,
}) {
  const reducedMotion = Boolean(useReducedMotion());
  const uid = useId().replace(/:/g, "");
  const dashboardRef = useRef(null);
  const sectionRef = useRef(null);

  const clampedTilt = Math.max(
    0,
    Math.min(35, Number.isFinite(tiltAngle) ? tiltAngle : 20)
  );
  const rawScrollProgress = useMotionValue(0);
  const smoothScrollProgress = useSpring(rawScrollProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  });

  const dashboardRotateX = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [clampedTilt, 0]
  );
  const dashboardScale = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [0.93, 1]
  );
  const dashboardTranslateY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [18, 0]
  );
  const bezelSheenOpacity = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0.15, 0.15] : [0.65, 0.14]
  );
  const cloudFarY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -24]
  );
  const cloudNearY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -52]
  );

  useEffect(() => {
    const updateScrollState = () => {
      const windowY = typeof window !== "undefined" ? window.scrollY : 0;
      let ancestorY = 0;
      let parent = sectionRef.current?.parentElement ?? null;
      while (parent) {
        if (parent.scrollTop > 0) {
          ancestorY = Math.max(ancestorY, parent.scrollTop);
        }
        parent = parent.parentElement;
      }

      const activeScrollY = Math.max(windowY, ancestorY);
      const progress = Math.max(
        0,
        Math.min(1, activeScrollY / SCROLL_SCRUB_DISTANCE)
      );
      rawScrollProgress.set(progress);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [rawScrollProgress]);

  const handleSecondaryCta = () => {
    dashboardRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const headlineLine1Words = useMemo(
    () => headlineLine1.trim().split(/\s+/).filter(Boolean),
    [headlineLine1]
  );
  const headlineLine2Words = useMemo(
    () => headlineLine2.trim().split(/\s+/).filter(Boolean),
    [headlineLine2]
  );
  const subheadlineWords = useMemo(
    () => subheadline.trim().split(/\s+/).filter(Boolean),
    [subheadline]
  );

  return (
    <LazyMotion features={domAnimation}>
      <section
        ref={sectionRef}
        aria-labelledby={`ehero-title-${uid}`}
        className="artly-ehero-section"
      >
        {/* Soft Volumetric Clouds over the Universal ShaderBackground */}
        <div className="artly-ehero-atmosphere" aria-hidden="true">
          <m.div style={{ y: cloudFarY }} className="artly-ehero-cloud-plane is-far">
            <m.div
              initial={reducedMotion ? { opacity: 0.72 } : { opacity: 0, x: -36 }}
              animate={{ opacity: 0.72, x: 0 }}
              transition={{ duration: 0.95, delay: 0.04, ease: SMOOTH_EASE }}
              className="artly-ehero-cloud-slot is-left"
            >
              <VolumetricCloudBank side="left" variant="far" uid={uid} />
            </m.div>
            <m.div
              initial={reducedMotion ? { opacity: 0.72 } : { opacity: 0, x: 36 }}
              animate={{ opacity: 0.72, x: 0 }}
              transition={{ duration: 0.95, delay: 0.08, ease: SMOOTH_EASE }}
              className="artly-ehero-cloud-slot is-right"
            >
              <VolumetricCloudBank side="right" variant="far" uid={uid} />
            </m.div>
          </m.div>

          <m.div style={{ y: cloudNearY }} className="artly-ehero-cloud-plane is-near">
            <m.div
              initial={reducedMotion ? { opacity: 0.92 } : { opacity: 0, x: -48 }}
              animate={{ opacity: 0.92, x: 0 }}
              transition={{ duration: 1.05, delay: 0.1, ease: SMOOTH_EASE }}
              className="artly-ehero-cloud-slot is-left-near"
            >
              <VolumetricCloudBank side="left" variant="near" uid={uid} />
            </m.div>
            <m.div
              initial={reducedMotion ? { opacity: 0.92 } : { opacity: 0, x: 48 }}
              animate={{ opacity: 0.92, x: 0 }}
              transition={{ duration: 1.05, delay: 0.14, ease: SMOOTH_EASE }}
              className="artly-ehero-cloud-slot is-right-near"
            >
              <VolumetricCloudBank side="right" variant="near" uid={uid} />
            </m.div>
          </m.div>
        </div>

        <div className="artly-ehero-inner">
          <p className="artly-whero-eyebrow artly-ehero-eyebrow">
            <span aria-hidden="true" className="artly-whero-dot" />
            <span>{eyebrow}</span>
          </p>

          <h1 id={`ehero-title-${uid}`} className="artly-ehero-h1">
            <span className="artly-ehero-h1-line">
              {headlineLine1Words.map((word, idx) => (
                <React.Fragment key={`h1-l1-${idx}`}>
                  <m.span
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 14, filter: "blur(12px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.56,
                      delay: 0.08 + idx * 0.06,
                      ease: SMOOTH_EASE,
                    }}
                    className="artly-ehero-word"
                  >
                    {word}
                  </m.span>
                  {idx < headlineLine1Words.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </span>

            <span className="artly-ehero-h1-line is-accent">
              {headlineLine2Words.map((word, idx) => {
                const globalIdx = headlineLine1Words.length + idx;
                return (
                  <React.Fragment key={`h1-l2-${idx}`}>
                    <m.span
                      initial={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 14, filter: "blur(12px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.56,
                        delay: 0.08 + globalIdx * 0.06,
                        ease: SMOOTH_EASE,
                      }}
                      className="artly-ehero-word"
                    >
                      {word}
                    </m.span>
                    {idx < headlineLine2Words.length - 1 ? " " : null}
                  </React.Fragment>
                );
              })}
            </span>
          </h1>

          <p className="artly-ehero-subheadline">
            {subheadlineWords.map((word, idx) => (
              <React.Fragment key={`sub-${idx}`}>
                <m.span
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 7, filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.44,
                    delay: 0.36 + idx * 0.022,
                    ease: SMOOTH_EASE,
                  }}
                  className="artly-ehero-word"
                >
                  {word}
                </m.span>
                {idx < subheadlineWords.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </p>

          <div className="artly-ehero-ctas">
            <m.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scale: 0.96, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.52, delay: 0.54, ease: SMOOTH_EASE }}
            >
              <Link to={primaryCtaHref} className="artly-ehero-btn-primary">
                <span>{primaryCtaLabel}</span>
                <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </m.div>

            <m.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scale: 0.96, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.52, delay: 0.62, ease: SMOOTH_EASE }}
            >
              <button
                type="button"
                onClick={handleSecondaryCta}
                className="artly-ehero-btn-secondary"
              >
                <span>{secondaryCtaLabel}</span>
              </button>
            </m.div>
          </div>

          {/* 3D Perspective Enterprise Workspace Showcase */}
          <div
            id="enterprise-workspace"
            ref={dashboardRef}
            className="artly-ehero-showcase"
          >
            <m.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: SMOOTH_EASE }}
              style={{
                rotateX: dashboardRotateX,
                scale: dashboardScale,
                y: dashboardTranslateY,
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
              }}
              className="artly-ehero-bezel"
            >
              <m.div
                aria-hidden="true"
                style={{ opacity: bezelSheenOpacity }}
                className="artly-ehero-bezel-sheen"
              />
              <div className="artly-ehero-bezel-screen">
                {showcase ?? <EnterpriseWorkspaceDashboard config={dashboard} />}
              </div>
            </m.div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
