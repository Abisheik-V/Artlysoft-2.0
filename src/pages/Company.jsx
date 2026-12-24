import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Code2,
  Compass,
  Cpu,
  Globe2,
  GraduationCap,
  Handshake,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { HoverEffect } from "../components/HoverEffect";
import ColorFillCard from "../components/ColorFillCard";
import officeImage1 from "../assets/images/Office/office image 1.jpg";
import officeImage2 from "../assets/images/Office/office image 2.jpg";
import officeImage3 from "../assets/images/Office/office image 3.jpg";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const COMPANY_HIGHLIGHTS = [
  { label: "Founded", value: "2025 · Krishnagiri, TN" },
  { label: "Presence", value: "Karnataka & Tamil Nadu" },
  { label: "Focus", value: "Software · AI · Cloud · TalentOS" },
];

const CORE_VALUES = [
  {
    id: "craftsmanship",
    title: "Engineering Craftsmanship",
    description:
      "Clean architecture, maintainable codebases, and thorough testing built to stay reliable as your business scales.",
    icon: <Code2 size={22} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    id: "client-first",
    title: "Client-First Partnership",
    description:
      "Transparent communication, aligned roadmaps, and dedicated ownership tailored around measurable business outcomes.",
    icon: <Handshake size={22} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    id: "applied-innovation",
    title: "Applied Innovation",
    description:
      "Practical adoption of AI automation, cloud-native systems, and modern frameworks that solve real operational challenges.",
    icon: <Cpu size={22} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    id: "trust-confidentiality",
    title: "Trust & Confidentiality",
    description:
      "Respecting intellectual property, enterprise security standards, and confidential delivery across every engagement.",
    icon: <ShieldCheck size={22} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    id: "agile-execution",
    title: "Agile Ownership",
    description:
      "Cross-functional engineering, design, and DevOps collaboration engineered for predictable milestones and rapid iteration.",
    icon: <Zap size={22} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    id: "talent-growth",
    title: "Nurturing Local Talent",
    description:
      "Building strong technical teams in Karnataka and Tamil Nadu while delivering enterprise-grade software globally.",
    icon: <GraduationCap size={22} strokeWidth={1.8} aria-hidden="true" />,
  },
];

const CAPABILITY_PILLARS = [
  {
    id: "engineering-services",
    kicker: "01 · SERVICES",
    title: "End-to-End Engineering & Advisory",
    description:
      "Custom web and mobile apps, applied AI workflows, DevOps automation, cloud modernization, and strategic IT consulting.",
    links: [
      { label: "Web Development", href: "/services/web" },
      { label: "Mobile Apps", href: "/services/mobile" },
      { label: "AI Solutions", href: "/services/ai" },
      { label: "DevOps & Cloud", href: "/services/cloud" },
      { label: "IT Consulting", href: "/services/it-consulting" },
    ],
    Icon: Code2,
  },
  {
    id: "digital-solutions",
    kicker: "02 · SOLUTIONS",
    title: "Enterprise, SaaS & Automation Systems",
    description:
      "Mission-critical platforms architected for multi-tenant SaaS scale, system integration, and intelligent workflow automation.",
    links: [
      { label: "Enterprise Software", href: "/solutions/enterprise-software" },
      { label: "SaaS Platforms", href: "/solutions/saas" },
      { label: "Workflow Automations", href: "/solutions/automations" },
    ],
    Icon: Layers,
  },
  {
    id: "products-ecosystem",
    kicker: "03 · ECOSYSTEM",
    title: "Products, Partnerships & Careers",
    description:
      "Connecting education with opportunity through TalentOS, strategic partner alliances, and high-growth engineering roles.",
    links: [
      { label: "TalentOS Product", href: "/products/talentos" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Open Positions", href: "/careers/open-positions" },
    ],
    Icon: Globe2,
  },
];

export default function Company() {
  return (
    <main className="artly-cmp-main">
      {/* 1. Editorial Hero */}
      <section className="artly-cmp-hero" aria-labelledby="company-hero-title">
        <div className="artly-cmp-hero-grid">
          <div className="artly-cmp-hero-copy" data-aos="fade-up">
            <div className="artly-cmp-eyebrow">
              <span className="artly-whero-dot" aria-hidden="true" />
              <span>COMPANY · ARTLYSOFT PRIVATE LIMITED</span>
            </div>

            <h1 id="company-hero-title" className="artly-cmp-h1">
              Who We Are &amp; What{" "}
              <em className="artly-cmp-h1-accent">Drives Artlysoft.</em>
            </h1>

            <p className="artly-cmp-subtitle">
              Artlysoft Private Limited is a technology-driven software
              engineering and IT consulting company—building scalable digital
              platforms, applied AI systems, and resilient cloud foundations
              that help organizations transform and grow.
            </p>

            <div className="artly-cmp-hero-actions">
              <Link to="/about/our-journey" className="artly-cmp-btn-primary">
                <span>Explore Our Journey</span>
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </Link>

              <Link
                to="/contact/business-contact"
                className="artly-cmp-btn-secondary"
              >
                <span>Connect With Us</span>
              </Link>
            </div>
          </div>

          <div
            className="artly-cmp-hero-visual"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="artly-cmp-photo-bezel">
              <div className="artly-cmp-photo-frame">
                <img
                  src={officeImage1}
                  alt="Artlysoft engineering and product team collaborating"
                  className="artly-cmp-photo-img"
                />
                <div className="artly-cmp-photo-badge">
                  <img src={artlysoftLogo} alt="" aria-hidden="true" />
                  <div>
                    <strong>Artlysoft Private Limited</strong>
                    <span>Softly Shaping Software Solution</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="artly-cmp-facts-row">
              {COMPANY_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="artly-cmp-fact-pill">
                  <span className="artly-cmp-fact-label">{item.label}</span>
                  <strong className="artly-cmp-fact-value">{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section
        className="artly-cmp-purpose-section"
        aria-labelledby="company-purpose-heading"
      >
        <div className="artly-cmp-purpose-inner">
          <div className="artly-cmp-section-head" data-aos="fade-up">
            <span className="artly-cmp-pill-eyebrow">PURPOSE &amp; DIRECTION</span>
            <h2 id="company-purpose-heading" className="artly-cmp-h2">
              Guided by Clarity. Built for Impact.
            </h2>
          </div>

          <div className="artly-cmp-purpose-grid">
            <div data-aos="fade-up" data-aos-delay="40">
              <ColorFillCard
                baseColor="rgba(255, 255, 255, 0.9)"
                fillColor="#0b4da2"
                textColor="#09090b"
                fillTextColor="#ffffff"
                secondaryTextColor="#475569"
                fillSecondaryTextColor="#e2e8f0"
                borderColor="rgba(11, 77, 162, 0.16)"
                fillBorderColor="#0b4da2"
                glowColor="rgba(11, 77, 162, 0.28)"
                glow={true}
                origin="bottom-left"
                duration={1400}
                lift={-3}
                className="artly-cmp-purpose-card"
              >
                <div className="artly-cmp-purpose-body">
                  <span className="artly-cmp-purpose-badge">
                    <Compass size={15} strokeWidth={2} aria-hidden="true" />
                    <span>OUR MISSION</span>
                  </span>
                  <h3 className="artly-cmp-purpose-title">
                    Turning Technology Into Competitive Advantage
                  </h3>
                  <p className="artly-cmp-purpose-desc">
                    To empower businesses and institutions with dependable
                    software engineering, intelligent AI automation, and
                    strategic IT consulting—delivering solutions that simplify
                    operations, accelerate growth, and create lasting value.
                  </p>
                </div>
              </ColorFillCard>
            </div>

            <div data-aos="fade-up" data-aos-delay="110">
              <ColorFillCard
                baseColor="rgba(255, 255, 255, 0.9)"
                fillColor="#0b4da2"
                textColor="#09090b"
                fillTextColor="#ffffff"
                secondaryTextColor="#475569"
                fillSecondaryTextColor="#e2e8f0"
                borderColor="rgba(11, 77, 162, 0.16)"
                fillBorderColor="#0b4da2"
                glowColor="rgba(11, 77, 162, 0.28)"
                glow={true}
                origin="bottom-right"
                duration={1400}
                lift={-3}
                className="artly-cmp-purpose-card"
              >
                <div className="artly-cmp-purpose-body">
                  <span className="artly-cmp-purpose-badge">
                    <Sparkles size={15} strokeWidth={2} aria-hidden="true" />
                    <span>OUR VISION</span>
                  </span>
                  <h3 className="artly-cmp-purpose-title">
                    Local Talent. Global Engineering Excellence.
                  </h3>
                  <p className="artly-cmp-purpose-desc">
                    To become a trusted global technology partner—scaling
                    enterprise software, multi-tenant SaaS products, and
                    platforms like TalentOS while nurturing skilled engineering
                    teams across Karnataka and Tamil Nadu.
                  </p>
                </div>
              </ColorFillCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Company Story & Studio Workspace */}
      <section
        className="artly-cmp-story-section"
        aria-labelledby="company-story-heading"
      >
        <div className="artly-cmp-story-grid">
          <div className="artly-cmp-story-copy" data-aos="fade-up">
            <span className="artly-cmp-pill-eyebrow">WHO WE ARE</span>
            <h2 id="company-story-heading" className="artly-cmp-h2">
              From Visionary Hub to Trusted Technology Partner.
            </h2>

            <div className="artly-cmp-story-paragraphs">
              <p>
                Founded in 2025 in Krishnagiri, Tamil Nadu, Artlysoft Private
                Limited started with a focused belief: great software should be
                thoughtfully architected, deeply aligned with business goals,
                and genuinely empowering for the people who rely on it.
              </p>
              <p>
                Today, operating across Karnataka and Tamil Nadu, our teams
                bring together full-stack product engineering, UI/UX design,
                cloud-native DevOps, and applied AI workflows to serve startups,
                growing enterprises, educational institutions, and global
                consulting partners.
              </p>
              <p>
                Alongside custom engineering and IT outsourcing, we build our
                own digital products—including TalentOS, a unified education and
                career readiness platform designed to connect institutional
                learning with real career pathways.
              </p>
            </div>

            <div className="artly-cmp-story-links">
              <Link to="/about/leadership" className="artly-cmp-text-link">
                <span>Meet Our Leadership</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link to="/about/our-journey" className="artly-cmp-text-link">
                <span>View Milestone Timeline</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="artly-cmp-story-photos"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="artly-cmp-story-photo-card is-tall">
              <img
                src={officeImage2}
                alt="Artlysoft studio workstations and software engineering environment"
              />
            </div>
            <div className="artly-cmp-story-photo-card">
              <img
                src={officeImage3}
                alt="Modern workspace and collaboration room at Artlysoft"
              />
              <div className="artly-cmp-location-chip">
                <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                <span>Karnataka &amp; Tamil Nadu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What Drives Us (Values with HoverEffect) */}
      <section
        className="artly-cmp-values-section"
        aria-labelledby="company-values-heading"
      >
        <div className="artly-cmp-values-inner">
          <div className="artly-cmp-values-header" data-aos="fade-up">
            <span className="artly-cmp-pill-eyebrow">WHAT DRIVES US</span>
            <h2 id="company-values-heading" className="artly-cmp-h2">
              The Principles Behind Every Line of Code.
            </h2>
            <p className="artly-cmp-values-sub">
              Our engineering culture blends technical rigor with human
              collaboration—ensuring every project is delivered with clarity and
              long-term reliability.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="80">
            <HoverEffect
              items={CORE_VALUES}
              className="artly-cmp-values-grid"
            />
          </div>
        </div>
      </section>

      {/* 5. Capabilities Ecosystem */}
      <section
        className="artly-cmp-pillars-section"
        aria-labelledby="company-pillars-heading"
      >
        <div className="artly-cmp-pillars-inner">
          <div className="artly-cmp-section-head" data-aos="fade-up">
            <span className="artly-cmp-pill-eyebrow">
              WHAT WE BUILD &amp; DELIVER
            </span>
            <h2 id="company-pillars-heading" className="artly-cmp-h2">
              One Studio. Three Connected Pillars.
            </h2>
          </div>

          <div className="artly-cmp-pillars-grid">
            {CAPABILITY_PILLARS.map(
              ({ id, kicker, title, description, links, Icon }, idx) => (
                <article
                  key={id}
                  className="artly-cmp-pillar-card"
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                >
                  <div className="artly-cmp-pillar-top">
                    <span className="artly-cmp-pillar-kicker">{kicker}</span>
                    <span className="artly-cmp-pillar-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.85} />
                    </span>
                  </div>
                  <h3 className="artly-cmp-pillar-title">{title}</h3>
                  <p className="artly-cmp-pillar-desc">{description}</p>
                  <div className="artly-cmp-pillar-links">
                    {links.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="artly-cmp-pillar-chip"
                      >
                        <span>{item.label}</span>
                        <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* 6. Closing Banner */}
      <section
        className="artly-cmp-close-section"
        aria-labelledby="company-close-title"
      >
        <div className="artly-cmp-close-card" data-aos="fade-up">
          <div className="artly-cmp-close-dots" aria-hidden="true" />
          <div className="artly-cmp-close-copy">
            <span className="artly-cmp-close-badge">
              <Building2 size={14} strokeWidth={2} aria-hidden="true" />
              <span>ARTLYSOFT PRIVATE LIMITED</span>
            </span>
            <h2 id="company-close-title" className="artly-cmp-close-title">
              Ready to Build Together?
            </h2>
            <p className="artly-cmp-close-desc">
              Whether you need custom software engineering, strategic IT
              consulting, or a long-term technology alliance, our team across
              Karnataka and Tamil Nadu is ready to collaborate.
            </p>
          </div>

          <div className="artly-cmp-close-actions">
            <Link to="/contact/enquiry" className="artly-cmp-close-primary">
              <span>Start a Project Enquiry</span>
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link
              to="/careers/open-positions"
              className="artly-cmp-close-secondary"
            >
              <span>Join Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
