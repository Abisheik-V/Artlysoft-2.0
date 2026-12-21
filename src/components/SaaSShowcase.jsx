import { useState } from "react";
import {
  Check,
  CreditCard,
  Globe2,
  KeyRound,
  Layers,
  Lock,
  Sparkles,
  Webhook,
} from "lucide-react";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const TENANTS = [
  {
    id: "acme",
    name: "Acme Global",
    domain: "acme.cloud.artlysoft.com",
    region: "US-East (Virginia)",
    tier: "Enterprise",
    sso: "Okta SAML 2.0",
    seats: "240 / 300 seats",
    isolation: "Dedicated Schema · AES-256",
    flags: { ai: true, audit: true, api: true, branding: true },
  },
  {
    id: "northstar",
    name: "Northstar Labs",
    domain: "portal.northstar.io",
    region: "EU-Central (Frankfurt)",
    tier: "Growth",
    sso: "Microsoft Entra ID",
    seats: "68 / 100 seats",
    isolation: "Row-Level Isolation · GDPR",
    flags: { ai: true, audit: true, api: true, branding: false },
  },
  {
    id: "kiteworks",
    name: "Kiteworks Studio",
    domain: "kiteworks.artlysoft.app",
    region: "AP-South (Bengaluru)",
    tier: "Starter",
    sso: "Google Workspace OIDC",
    seats: "14 / 25 seats",
    isolation: "Shared Cluster · Isolated Key",
    flags: { ai: false, audit: false, api: true, branding: false },
  },
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthly: "$49",
    annual: "$39",
    desc: "For early teams launching their first shared cloud workspace.",
    features: ["Up to 25 team seats", "OIDC single sign-on", "Core REST APIs"],
  },
  {
    id: "growth",
    name: "Growth",
    monthly: "$149",
    annual: "$119",
    popular: true,
    desc: "For scaling SaaS organizations with custom domains & webhooks.",
    features: [
      "Up to 100 team seats",
      "Custom domain + SSL",
      "Signed webhooks & SDKs",
      "Usage-based metering",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: "Custom",
    annual: "Custom",
    desc: "Dedicated isolation, SAML 2.0 SSO, and regional data residency.",
    features: [
      "Unlimited workspaces",
      "Dedicated DB schema",
      "99.99% uptime SLA",
      "SOC2 audit exports",
    ],
  },
];

const WEBHOOK_EVENTS = [
  {
    id: "ev-1",
    event: "tenant.provisioned",
    target: "https://api.acme.io/hooks/saas",
    status: "200 OK",
    latency: "42ms",
  },
  {
    id: "ev-2",
    event: "subscription.upgraded",
    target: "https://billing.northstar.io/events",
    status: "200 OK",
    latency: "38ms",
  },
  {
    id: "ev-3",
    event: "sso.saml_verified",
    target: "https://auth.kiteworks.app/callback",
    status: "200 OK",
    latency: "29ms",
  },
];

const FLAG_LABELS = [
  { key: "ai", label: "AI Copilot Suite" },
  { key: "audit", label: "Immutable Audit Trail" },
  { key: "api", label: "Public GraphQL & REST API" },
  { key: "branding", label: "White-Label Domain" },
];

export default function SaaSShowcase() {
  const [activeTab, setActiveTab] = useState("tenants");
  const [selectedTenantId, setSelectedTenantId] = useState(TENANTS[0].id);
  const [flagOverrides, setFlagOverrides] = useState({});
  const [annualBilling, setAnnualBilling] = useState(true);

  const selectedTenant =
    TENANTS.find((t) => t.id === selectedTenantId) ?? TENANTS[0];

  const activeFlags = {
    ...selectedTenant.flags,
    ...(flagOverrides[selectedTenant.id] ?? {}),
  };

  const toggleFlag = (key) => {
    setFlagOverrides((prev) => ({
      ...prev,
      [selectedTenant.id]: {
        ...activeFlags,
        [key]: !activeFlags[key],
      },
    }));
  };

  return (
    <div className="artly-sshow-shell">
      <div className="artly-sshow-topbar">
        <div className="artly-sshow-brand">
          <span className="artly-sshow-logo-box">
            <img src={artlysoftLogo} alt="" className="artly-sshow-logo-img" />
          </span>
          <div>
            <p className="artly-sshow-brand-name">Artlysoft SaaS Cloud</p>
            <p className="artly-sshow-brand-sub">
              Multi-Tenant Product Architecture
            </p>
          </div>
        </div>

        <div className="artly-sshow-tabs" role="tablist" aria-label="SaaS product views">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "tenants"}
            onClick={() => setActiveTab("tenants")}
            className={`artly-sshow-tab ${activeTab === "tenants" ? "is-active" : ""}`}
          >
            <Layers size={13} aria-hidden="true" />
            <span>Tenant Isolation</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "billing"}
            onClick={() => setActiveTab("billing")}
            className={`artly-sshow-tab ${activeTab === "billing" ? "is-active" : ""}`}
          >
            <CreditCard size={13} aria-hidden="true" />
            <span>Plans &amp; Billing</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "webhooks"}
            onClick={() => setActiveTab("webhooks")}
            className={`artly-sshow-tab ${activeTab === "webhooks" ? "is-active" : ""}`}
          >
            <Webhook size={13} aria-hidden="true" />
            <span>APIs &amp; Webhooks</span>
          </button>
        </div>

        <span className="artly-sshow-live-pill">
          <span className="artly-sshow-live-dot" aria-hidden="true" />
          <span>3 Regions Active</span>
        </span>
      </div>

      <div className="artly-sshow-body">
        {activeTab === "tenants" && (
          <div className="artly-sshow-tenant-view">
            <div className="artly-sshow-tenant-list" aria-label="Customer workspaces">
              <p className="artly-sshow-section-label">Isolated Customer Workspaces</p>
              {TENANTS.map((tenant) => {
                const isSelected = tenant.id === selectedTenant.id;
                return (
                  <button
                    key={tenant.id}
                    type="button"
                    onClick={() => setSelectedTenantId(tenant.id)}
                    className={`artly-sshow-tenant-card ${
                      isSelected ? "is-selected" : ""
                    }`}
                  >
                    <div className="artly-sshow-tenant-head">
                      <span className="artly-sshow-tenant-name">
                        {tenant.name}
                      </span>
                      <span className="artly-sshow-tier-badge">
                        {tenant.tier}
                      </span>
                    </div>
                    <p className="artly-sshow-tenant-domain">{tenant.domain}</p>
                    <div className="artly-sshow-tenant-meta">
                      <span>
                        <Globe2 size={11} aria-hidden="true" />
                        {tenant.region}
                      </span>
                      <span>{tenant.seats}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="artly-sshow-tenant-detail">
              <div className="artly-sshow-detail-banner">
                <div>
                  <span className="artly-sshow-detail-tag">
                    <Lock size={11} aria-hidden="true" />
                    <span>{selectedTenant.isolation}</span>
                  </span>
                  <h3 className="artly-sshow-detail-title">
                    {selectedTenant.name}
                  </h3>
                  <p className="artly-sshow-detail-domain">
                    https://{selectedTenant.domain}
                  </p>
                </div>

                <div className="artly-sshow-sso-chip">
                  <KeyRound size={13} aria-hidden="true" />
                  <span>{selectedTenant.sso}</span>
                </div>
              </div>

              <div className="artly-sshow-flags-box">
                <div className="artly-sshow-flags-head">
                  <span>Per-Tenant Feature Entitlements</span>
                  <span className="artly-sshow-flags-hint">
                    Click to toggle live flags
                  </span>
                </div>

                <div className="artly-sshow-flags-grid">
                  {FLAG_LABELS.map(({ key, label }) => {
                    const enabled = Boolean(activeFlags[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        onClick={() => toggleFlag(key)}
                        className={`artly-sshow-flag-item ${
                          enabled ? "is-enabled" : ""
                        }`}
                      >
                        <span className="artly-sshow-flag-name">{label}</span>
                        <span className="artly-sshow-switch" aria-hidden="true">
                          <span className="artly-sshow-switch-knob" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "billing" && (
          <div className="artly-sshow-billing-view">
            <div className="artly-sshow-billing-head">
              <div>
                <h3 className="artly-sshow-billing-title">
                  Subscription Tiers &amp; Usage Metering
                </h3>
                <p className="artly-sshow-billing-sub">
                  Built-in seat licensing, Stripe webhooks, and automated prorations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAnnualBilling((prev) => !prev)}
                className="artly-sshow-billing-toggle"
              >
                <span className={!annualBilling ? "is-active" : ""}>Monthly</span>
                <span className={annualBilling ? "is-active" : ""}>
                  Annual (Save 20%)
                </span>
              </button>
            </div>

            <div className="artly-sshow-plans-grid">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`artly-sshow-plan-card ${
                    plan.popular ? "is-popular" : ""
                  }`}
                >
                  <div className="artly-sshow-plan-top">
                    <span className="artly-sshow-plan-name">{plan.name}</span>
                    {plan.popular && (
                      <span className="artly-sshow-plan-pop">
                        <Sparkles size={10} aria-hidden="true" />
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="artly-sshow-plan-price">
                    <strong>
                      {annualBilling ? plan.annual : plan.monthly}
                    </strong>
                    {plan.monthly !== "Custom" && <span>/ workspace / mo</span>}
                  </div>
                  <p className="artly-sshow-plan-desc">{plan.desc}</p>
                  <ul className="artly-sshow-plan-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <Check size={12} strokeWidth={2.4} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "webhooks" && (
          <div className="artly-sshow-api-view">
            <div className="artly-sshow-api-col">
              <p className="artly-sshow-section-label">
                Signed Event Webhook Stream
              </p>
              <div className="artly-sshow-events-list">
                {WEBHOOK_EVENTS.map((ev) => (
                  <div key={ev.id} className="artly-sshow-event-row">
                    <div>
                      <p className="artly-sshow-event-name">{ev.event}</p>
                      <p className="artly-sshow-event-url">{ev.target}</p>
                    </div>
                    <div className="artly-sshow-event-meta">
                      <span className="artly-sshow-status-200">{ev.status}</span>
                      <span className="artly-sshow-latency">{ev.latency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="artly-sshow-code-card">
              <div className="artly-sshow-code-head">
                <span>POST /v2/tenants/provision</span>
                <span className="artly-sshow-code-badge">HMAC-SHA256</span>
              </div>
              <pre className="artly-sshow-code-pre">
                <code>{`{
  "tenantId": "tn_acme_global",
  "plan": "enterprise_annual",
  "region": "us-east-1",
  "isolation": "dedicated_schema",
  "sso": {
    "provider": "okta_saml_2",
    "enforced": true
  },
  "features": ["ai_copilot", "audit_logs"]
}`}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
