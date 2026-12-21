import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import {
  ArrowRight,
  Blocks,
  Code2,
  Compass,
  Cpu,
  FileCheck2,
  Globe2,
  GraduationCap,
  Handshake,
  Layers,
  Lightbulb,
  MapPin,
  MessageSquarePlus,
  MessagesSquare,
  Network,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { HoverEffect } from "../components/HoverEffect";
import { TimelineContent } from "../components/TimelineContent";
import { VelocityScroll } from "../components/VelocityScroll";
import { CardFan } from "../components/CardFan";
import { GlobeCdn } from "../components/GlobeCdn";
import { ScrollRevealContentA } from "../components/ScrollRevealContentA";
import SlitTypeFaq from "../components/SlitTypeFaq";
import officeImage3 from "../assets/images/Office/office image 3.jpg";

const HERO_COPY = {
  eyebrow: "Artlysoft Partnerships",
  headlineLead: "Great Partnerships.",
  headlineAccent: "Greater Possibilities.",
  body: "At Artlysoft, we believe the best innovations are built together. Collaborate with us to accelerate technology development, expand business capabilities and unlock global opportunities.",
  ctaLabel: "Let's Partner Together",
  ctaHref: "/contact/business-contact",
};

const PARTNER_HIGHLIGHTS = [
  { id: "technology", title: "Accelerate Tech", Icon: Cpu },
  { id: "capabilities", title: "Expand Capabilities", Icon: Layers },
  { id: "global", title: "Global Opportunities", Icon: Globe2 },
];

const INTRO_COPY = {
  eyebrow: "BETTER TOGETHER",
  heading: "Building Beyond Boundaries.",
  subheading: "Different strengths. Shared ambitions. One direction.",
  paragraphs: [
    "The Artlysoft Partnership Program is designed to bring organizations together through technology, expertise and shared business opportunities.",
    "Whether you are an independent software vendor, a growing startup, an established enterprise or a technology consulting company, we provide flexible collaboration opportunities tailored to your business objectives.",
    "Our approach combines software engineering, innovation and strategic collaboration to create sustainable value for our partners and their customers.",
  ],
};

const PARTNERSHIP_PILLAR_CARDS = [
  {
    id: "connect",
    eyebrow: "01",
    title: "Connect",
    description: "Meaningful relationships",
    icon: <Handshake size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "innovate",
    eyebrow: "02",
    title: "Innovate",
    description: "Shared technology expertise",
    icon: <Sparkles size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "grow",
    eyebrow: "03",
    title: "Grow",
    description: "Mutual business success",
    icon: <TrendingUp size={24} strokeWidth={1.75} aria-hidden="true" />,
  },
];

const OPPORTUNITIES_COPY = {
  eyebrow: "EXPLORE OUR PARTNERSHIP MODELS",
  heading: "One Vision. Multiple Opportunities.",
  description:
    "Every business is unique, and so is every partnership. Explore our flexible partnership models designed to support different business needs, technology requirements and long-term growth strategies.",
};

const ECOSYSTEM_COPY = {
  eyebrow: "OUR PARTNER ECOSYSTEM",
  heading: "Built for Ambitious Businesses.",
  description:
    "We welcome organizations of all sizes that share our passion for technology, innovation and collaborative growth. Our partnership ecosystem is designed to create meaningful opportunities across industries and geographical boundaries.",
};

const PARTNER_ECOSYSTEM_ROW_ONE = [
  "Independent Software Vendors",
  "SaaS & Product Companies",
  "Global Enterprises",
  "IT Consulting Companies",
  "Startups & Entrepreneurs",
];

const PARTNER_ECOSYSTEM_ROW_TWO = [
  "Digital Agencies",
  "Technology Distributors",
  "Educational Institutions",
  "BPO & KPO Companies",
  "Business Consultants",
];

const ADVANTAGE_COPY = {
  eyebrow: "THE ARTLYSOFT ADVANTAGE",
  heading: "More Than a Partner. An Extension of Your Business.",
  description:
    "We believe successful partnerships go beyond delivering projects. Our focus is on understanding your business, aligning with your objectives and building relationships that generate long-term value.",
};

const ADVANTAGE_CARDS = [
  {
    num: "01",
    title: "Engineering Expertise",
    description:
      "Access technology professionals with skills across modern software development and digital solutions.",
    Icon: Code2,
  },
  {
    num: "02",
    title: "Flexible Engagement Models",
    description:
      "Choose collaboration models that align with your project requirements, budget and business strategy.",
    Icon: SlidersHorizontal,
  },
  {
    num: "03",
    title: "Trust & Confidentiality",
    description:
      "Protect business information, intellectual property and client relationships through appropriate confidentiality agreements.",
    Icon: ShieldCheck,
  },
  {
    num: "04",
    title: "Transparent Communication",
    description:
      "Maintain clear communication, defined responsibilities and collaborative project management.",
    Icon: MessagesSquare,
  },
  {
    num: "05",
    title: "Global Business Perspective",
    description:
      "Explore collaboration opportunities across international markets and diverse industries.",
    Icon: Globe2,
  },
  {
    num: "06",
    title: "Scalable Collaboration",
    description:
      "Expand technical resources and development capabilities as your business requirements evolve.",
    Icon: TrendingUp,
  },
  {
    num: "07",
    title: "Innovation-Driven Approach",
    description:
      "Leverage modern technologies and creative problem-solving to address evolving business challenges.",
    Icon: Lightbulb,
  },
  {
    num: "08",
    title: "Long-Term Mutual Growth",
    description:
      "Build sustainable partnerships focused on shared success rather than short-term transactions.",
    Icon: Handshake,
  },
];

const GLOBAL_COPY = {
  eyebrow: "CONNECTING ACROSS BORDERS",
  heading: "Global Vision. Collaborative Growth.",
  description:
    "Innovation knows no geographical boundaries. Artlysoft welcomes partnerships with businesses across the world, creating opportunities for cross-border collaboration, technology exchange and sustainable business expansion.",
};

const GLOBAL_PARTNER_ROUTES = [
  { id: "blr-sin", targetId: "sin", region: "SIN · Singapore", city: "Singapore", location: [1.3521, 103.8198] },
  { id: "blr-dxb", targetId: "dxb", region: "DXB · Dubai", city: "Dubai", location: [25.2048, 55.2708] },
  { id: "blr-hnd", targetId: "hnd", region: "TYO · Tokyo", city: "Tokyo", location: [35.6762, 139.6503] },
  { id: "blr-syd", targetId: "syd", region: "SYD · Sydney", city: "Sydney", location: [-33.8688, 151.2093] },
  { id: "blr-lon", targetId: "lon", region: "LON · London", city: "London", location: [51.5072, -0.1276] },
  { id: "blr-fra", targetId: "fra", region: "FRA · Frankfurt", city: "Frankfurt", location: [50.1109, 8.6821] },
  { id: "blr-nyc", targetId: "nyc", region: "NYC · New York", city: "New York", location: [40.7128, -74.006] },
  { id: "blr-sfo", targetId: "sfo", region: "SFO · San Francisco", city: "San Francisco", location: [37.7749, -122.4194] },
  { id: "blr-gru", targetId: "gru", region: "GRU · Sao Paulo", city: "Sao Paulo", location: [-23.5505, -46.6333] },
];

const PROCESS_COPY = {
  eyebrow: "SIMPLE STEPS. STRONG RELATIONSHIPS.",
  heading: "From First Conversation to Shared Success.",
  description:
    "Starting a partnership with Artlysoft is simple. Our collaboration process is designed to ensure clarity, alignment and mutual understanding from the beginning.",
};

const PROCESS_STEPS = [
  {
    step: "STEP 01",
    number: "01",
    title: "Connect",
    description:
      "Reach out to our team and introduce your business, capabilities and partnership interests.",
    Icon: MessageSquarePlus,
    tint: "linear-gradient(155deg, rgba(239, 246, 255, 0.94) 0%, rgba(219, 234, 254, 0.72) 100%)",
    highlights: ["Initial Introduction", "Capability Overview", "Mutual Fit"],
  },
  {
    step: "STEP 02",
    number: "02",
    title: "Discover",
    description:
      "Discuss business objectives, technical requirements and potential collaboration opportunities.",
    Icon: Compass,
    tint: "linear-gradient(155deg, rgba(238, 242, 255, 0.94) 0%, rgba(224, 231, 255, 0.72) 100%)",
    highlights: ["Business Goals", "Technical Scope", "Joint Opportunities"],
  },
  {
    step: "STEP 03",
    number: "03",
    title: "Align",
    description:
      "Define the partnership scope, engagement model, responsibilities and commercial terms.",
    Icon: FileCheck2,
    tint: "linear-gradient(155deg, rgba(236, 254, 255, 0.94) 0%, rgba(207, 250, 254, 0.72) 100%)",
    highlights: ["Engagement Model", "Clear Roles", "Commercial Terms"],
  },
  {
    step: "STEP 04",
    number: "04",
    title: "Collaborate",
    description:
      "Initiate the agreed partnership activities and work together towards common objectives.",
    Icon: Handshake,
    tint: "linear-gradient(155deg, rgba(240, 249, 255, 0.94) 0%, rgba(224, 242, 254, 0.72) 100%)",
    highlights: ["Active Delivery", "Shared Milestones", "Open Communication"],
  },
  {
    step: "STEP 05",
    number: "05",
    title: "Grow",
    description:
      "Strengthen the relationship through continuous improvement and new business opportunities.",
    Icon: TrendingUp,
    tint: "linear-gradient(155deg, rgba(245, 243, 255, 0.94) 0%, rgba(237, 233, 254, 0.72) 100%)",
    highlights: ["Continuous Value", "Market Expansion", "Long-Term Success"],
  },
];

const FAQ_COPY = {
  eyebrow: "EVERYTHING YOU NEED TO KNOW",
  headline: "Partnership\nFAQs.",
  intro: "Find answers to common questions about collaborating with Artlysoft.",
};

const PARTNERSHIP_FAQS = [
  {
    question: "Who can become an Artlysoft partner?",
    category: "Eligibility",
    answer:
      "Independent software vendors, SaaS and product companies, global enterprises, IT consulting firms, startups, digital agencies, technology distributors, educational institutions, BPO/KPO organizations, and business consultants can partner with Artlysoft.",
  },
  {
    question: "Is there a partnership registration fee?",
    category: "Commercial",
    answer:
      "No. There is no registration fee to apply or explore collaboration with Artlysoft. Partnership models and commercial terms are tailored to the agreed scope and business objectives.",
  },
  {
    question: "Can international companies partner with Artlysoft?",
    category: "Global",
    answer:
      "Yes. We welcome enquiries from businesses across international markets and explore collaboration based on mutual requirements and capabilities.",
  },
  {
    question: "Do you provide dedicated development teams?",
    category: "Collaboration",
    answer:
      "Yes. Through our IT Outsourcing & Subcontracting and Software Development Partnership models, we provide dedicated engineers and cross-functional teams aligned with your delivery roadmap.",
  },
  {
    question: "Do you support white-label development?",
    category: "Collaboration",
    answer:
      "Yes. With our White-Label Partnership model, Artlysoft handles software engineering and technical execution behind the scenes so you can deliver solutions under your own brand.",
  },
  {
    question: "Can we collaborate on a revenue-sharing basis?",
    category: "Commercial",
    answer:
      "Yes. Depending on the partnership model, joint go-to-market scope, and long-term business goals, we are open to discussing flexible commercial structures including revenue-sharing arrangements.",
  },
  {
    question: "How do you protect confidential information?",
    category: "Trust & IP",
    answer:
      "We safeguard business information, intellectual property, source code, and client relationships through mutual confidentiality agreements (NDAs), clearly defined roles, and strict access controls.",
  },
  {
    question: "Can we become a TalentOS product partner?",
    category: "Products",
    answer:
      "Yes. Our Product & Institutional Partnership model enables educational institutions, technology distributors, and ecosystem partners to collaborate on TalentOS implementation, adoption, and distribution.",
  },
  {
    question: "How do I start a partnership?",
    category: "Onboarding",
    answer:
      "Reach out through our Business Contact page to introduce your organization and partnership goals. Our team will arrange an introductory conversation to explore fit, define scope, and begin collaborating.",
  },
];

const OPPORTUNITY_COLUMNS = [
  [
    {
      num: "01",
      title: "ISV & SaaS Partnership",
      description:
        "Partner with Artlysoft to accelerate software product development, enhance existing platforms, build new features and scale your engineering capabilities. We collaborate with independent software vendors and SaaS companies across the product development lifecycle.",
      tags: "Product engineering • SaaS development • API integrations",
      tone: "grid",
      Icon: Blocks,
      animationNum: 2,
    },
    {
      num: "02",
      title: "Software Development Partnership",
      description:
        "Collaborate with our development team to design, build and deliver innovative digital solutions. From concept to implementation, we help businesses transform ideas into scalable software applications.",
      tags: "Web applications • Mobile applications • Enterprise software",
      tone: "blue",
      Icon: Code2,
      animationNum: 3,
    },
    {
      num: "03",
      title: "IT Outsourcing & Subcontracting",
      description:
        "Expand your technical capabilities with flexible development resources and dedicated engineering teams. We support IT companies and consulting organizations in delivering projects efficiently while maintaining their client relationships.",
      tags: "Dedicated teams • Offshore development • Project outsourcing",
      tone: "dark",
      Icon: Users,
      animationNum: 4,
    },
  ],
  [
    {
      num: "04",
      title: "Technology & Innovation Partnership",
      description:
        "Combine technology expertise to develop intelligent, scalable and future-ready solutions. Collaborate with us across emerging technologies, cloud infrastructure and digital transformation initiatives.",
      tags: "Artificial intelligence • Cloud • DevOps • Automation",
      tone: "dark",
      featured: true,
      Icon: Cpu,
      animationNum: 5,
    },
    {
      num: "05",
      title: "White-Label Partnership",
      description:
        "Deliver technology solutions under your own brand while Artlysoft provides the engineering and development support behind the scenes. Focus on your customers while we support technical execution.",
      tags: "Confidential delivery • Branded solutions • Development support",
      tone: "grid",
      featured: true,
      Icon: ShieldCheck,
      animationNum: 6,
    },
  ],
  [
    {
      num: "06",
      title: "Strategic Business Alliance",
      description:
        "Build long-term business relationships through joint opportunities, market expansion, co-development and strategic collaboration. Together, we explore new markets and create mutually beneficial business models.",
      tags: "Joint ventures • Business expansion • Co-development",
      tone: "blue",
      Icon: Handshake,
      animationNum: 7,
    },
    {
      num: "07",
      title: "Referral & Channel Partnership",
      description:
        "Connect businesses with suitable Artlysoft technology solutions and services. Collaborate through qualified business referrals, sales opportunities and mutually agreed commercial arrangements.",
      tags: "Lead referrals • Channel sales • Business development",
      tone: "dark",
      Icon: Network,
      animationNum: 8,
    },
    {
      num: "08",
      title: "Product & Institutional Partnership",
      description:
        "Collaborate with Artlysoft on product implementation, distribution and technology adoption. Explore opportunities involving TalentOS and digital transformation solutions for educational institutions.",
      tags: "TalentOS • Education technology • Product distribution",
      tone: "grid",
      Icon: GraduationCap,
      animationNum: 9,
    },
  ],
];

const REVEAL_VARIANTS = {
  visible: (i) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
  hidden: {
    filter: "blur(10px)",
    y: -18,
    opacity: 0,
  },
};

function OpportunityCard({ model, timelineRef }) {
  const Icon = model.Icon;
  const toneClass = `is-${model.tone}`;
  const featuredClass = model.featured ? "is-featured" : "";

  return (
    <TimelineContent
      animationNum={model.animationNum}
      customVariants={REVEAL_VARIANTS}
      timelineRef={timelineRef}
      className={`artly-popp-card ${toneClass} ${featuredClass}`}
    >
      {model.tone === "grid" && (
        <div className="artly-popp-card-grid-bg" aria-hidden="true" />
      )}

      <article className="artly-popp-card-inner">
        <div className="artly-popp-card-head">
          <span className="artly-popp-card-num">{model.num}</span>
          <span className="artly-popp-card-icon" aria-hidden="true">
            <Icon size={24} strokeWidth={1.75} />
          </span>
        </div>

        <div className="artly-popp-card-body">
          <h3 className="artly-popp-card-title">{model.title}</h3>
          <p className="artly-popp-card-desc">{model.description}</p>
        </div>

        <p className="artly-popp-card-tags">{model.tags}</p>
      </article>
    </TimelineContent>
  );
}

export default function Partnerships() {
  const opportunitiesRef = useRef(null);
  const [routeStatus, setRouteStatus] = useState({
    arrivedCount: 0,
    activeIndex: 0,
  });

  useEffect(() => {
    let rafId = 0;
    const refresh = () => {
      rafId = requestAnimationFrame(() => AOS.refreshHard());
    };

    if (document.documentElement.classList.contains("is-preloading")) {
      window.addEventListener("artly:preloader-reveal", refresh, {
        once: true,
      });
    } else {
      refresh();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("artly:preloader-reveal", refresh);
    };
  }, []);

  return (
    <main className="artly-partnerships-main">
      <section
        className="artly-phero-section"
        aria-labelledby="partnerships-hero-title"
      >
        <div className="artly-phero-container">
          <div className="artly-phero-copy">
            <p
              style={{ animationDelay: "0.08s" }}
              className="artly-whero-rise artly-whero-eyebrow"
            >
              <span aria-hidden="true" className="artly-whero-dot" />
              <span>{HERO_COPY.eyebrow}</span>
            </p>

            <h1
              id="partnerships-hero-title"
              style={{ animationDelay: "0.16s" }}
              className="artly-whero-rise artly-phero-h1"
            >
              <span className="artly-phero-h1-lead">{HERO_COPY.headlineLead}</span>
              <em className="artly-phero-h1-accent">
                {HERO_COPY.headlineAccent}
              </em>
            </h1>

            <p
              style={{ animationDelay: "0.26s" }}
              className="artly-whero-rise artly-phero-body"
            >
              {HERO_COPY.body}
            </p>

            <div
              style={{ animationDelay: "0.34s" }}
              className="artly-whero-rise artly-phero-actions"
            >
              <Link
                to={HERO_COPY.ctaHref}
                className="artly-whero-flip artly-whero-btn-primary artly-phero-cta"
              >
                <span className="artly-whero-flip-box">
                  <span className="artly-whero-flip-face">
                    <Handshake
                      className="artly-whero-btn-icon"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span>{HERO_COPY.ctaLabel}</span>
                    <ArrowRight
                      className="artly-whero-btn-icon"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </span>
                  <span aria-hidden="true" className="artly-whero-flip-face is-back">
                    <Handshake
                      className="artly-whero-btn-icon"
                      strokeWidth={1.85}
                    />
                    <span>{HERO_COPY.ctaLabel}</span>
                    <ArrowRight
                      className="artly-whero-btn-icon"
                      strokeWidth={1.85}
                    />
                  </span>
                </span>
              </Link>
            </div>

            <div
              style={{ animationDelay: "0.44s" }}
              className="artly-whero-rise artly-phero-pillars"
              aria-label="Partnership highlights"
            >
              {PARTNER_HIGHLIGHTS.map(({ id, title, Icon }) => (
                <span key={id} className="artly-phero-pillar-pill">
                  <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{title}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="artly-pintro-section"
        aria-labelledby="partnerships-intro-heading"
      >
        <div className="artly-pintro-inner">
          <div className="artly-pintro-top">
            <div className="artly-pintro-header" data-aos="fade-up">
              <span className="artly-pintro-eyebrow">{INTRO_COPY.eyebrow}</span>
              <h2 id="partnerships-intro-heading" className="artly-pintro-title">
                {INTRO_COPY.heading}
              </h2>
              <p className="artly-pintro-subheading">{INTRO_COPY.subheading}</p>
            </div>

            <div
              className="artly-pintro-description"
              data-aos="fade-up"
              data-aos-delay="80"
            >
              {INTRO_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="140">
            <HoverEffect
              items={PARTNERSHIP_PILLAR_CARDS}
              className="artly-pintro-hover-grid"
            />
          </div>
        </div>
      </section>

      <section
        ref={opportunitiesRef}
        className="artly-popp-section"
        aria-labelledby="partnership-opportunities-heading"
      >
        <div className="artly-popp-inner">
          <article className="artly-popp-header">
            <TimelineContent
              as="span"
              className="artly-popp-eyebrow"
              animationNum={0}
              customVariants={REVEAL_VARIANTS}
              timelineRef={opportunitiesRef}
            >
              {OPPORTUNITIES_COPY.eyebrow}
            </TimelineContent>

            <TimelineContent
              as="h2"
              id="partnership-opportunities-heading"
              className="artly-popp-title"
              animationNum={1}
              customVariants={REVEAL_VARIANTS}
              timelineRef={opportunitiesRef}
            >
              {OPPORTUNITIES_COPY.heading}
            </TimelineContent>

            <TimelineContent
              as="p"
              className="artly-popp-subtitle"
              animationNum={1.5}
              customVariants={REVEAL_VARIANTS}
              timelineRef={opportunitiesRef}
            >
              {OPPORTUNITIES_COPY.description}
            </TimelineContent>
          </article>

          <div className="artly-popp-bento">
            {OPPORTUNITY_COLUMNS.map((column, colIdx) => (
              <div key={colIdx} className="artly-popp-col">
                {column.map((model) => (
                  <OpportunityCard
                    key={model.num}
                    model={model}
                    timelineRef={opportunitiesRef}
                  />
                ))}
              </div>
            ))}
          </div>

          <div className="artly-popp-divider-wrap" aria-hidden="true">
            <div className="artly-popp-divider-line">
              <span className="artly-popp-divider-node is-left" />
              <span className="artly-popp-divider-node is-right" />
            </div>
          </div>
        </div>
      </section>

      <section
        className="artly-peco-section"
        aria-labelledby="partner-ecosystem-heading"
      >
        <div className="artly-peco-inner">
          <div className="artly-peco-header" data-aos="fade-up">
            <span className="artly-peco-eyebrow">{ECOSYSTEM_COPY.eyebrow}</span>
            <h2 id="partner-ecosystem-heading" className="artly-peco-title">
              {ECOSYSTEM_COPY.heading}
            </h2>
            <p className="artly-peco-description">
              {ECOSYSTEM_COPY.description}
            </p>
          </div>
        </div>

        <div
          className="artly-peco-stage"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <VelocityScroll
            items={PARTNER_ECOSYSTEM_ROW_ONE}
            secondaryItems={PARTNER_ECOSYSTEM_ROW_TWO}
            default_velocity={1.5}
            className="artly-vscroll-display"
            rowTwoClassName="artly-vscroll-display is-accent"
          />
        </div>
      </section>

      <section
        className="artly-parallax-section artly-padv-section"
        aria-labelledby="artlysoft-advantage-heading"
      >
        <div
          className="artly-parallax-bg"
          style={{ backgroundImage: `url(${officeImage3})` }}
          aria-hidden="true"
        />
        <div className="artly-parallax-overlay" aria-hidden="true" />

        <div className="artly-padv-inner">
          <div className="artly-padv-header" data-aos="fade-up">
            <span className="artly-padv-eyebrow">{ADVANTAGE_COPY.eyebrow}</span>
            <h2 id="artlysoft-advantage-heading" className="artly-padv-title">
              {ADVANTAGE_COPY.heading}
            </h2>
            <p className="artly-padv-description">
              {ADVANTAGE_COPY.description}
            </p>
          </div>

          <div className="artly-padv-fan-wrap" data-aos="fade-up" data-aos-delay="100">
            <CardFan
              transparent
              initialIndex={0}
              likes={698}
              items={ADVANTAGE_CARDS.map(
                ({ num, title, description, Icon }) => ({
                  id: num,
                  note: title,
                  label: `${num} ${title}`,
                  content: (
                    <article className="artly-padv-card">
                      <div className="artly-padv-card-top">
                        <span className="artly-padv-card-num">{num}</span>
                        <span
                          className="artly-padv-card-icon"
                          aria-hidden="true"
                        >
                          <Icon size={22} strokeWidth={1.8} />
                        </span>
                      </div>
                      <h3 className="artly-padv-card-title">{title}</h3>
                      <p className="artly-padv-card-desc">{description}</p>
                    </article>
                  ),
                })
              )}
            />
          </div>
        </div>
      </section>

      <section
        className="artly-pglob-section"
        aria-labelledby="global-partnerships-heading"
      >
        <div className="artly-pglob-inner">
          <div className="artly-pglob-copy" data-aos="fade-up">
            <span className="artly-pglob-eyebrow">{GLOBAL_COPY.eyebrow}</span>
            <h2 id="global-partnerships-heading" className="artly-pglob-title">
              {GLOBAL_COPY.heading}
            </h2>
            <p className="artly-pglob-description">
              {GLOBAL_COPY.description}
            </p>

            <div className="artly-pglob-routes-box">
              <div className="artly-pglob-origin-badge">
                <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                <span>Origin Hub: Bengaluru, India</span>
              </div>

              <div
                className="artly-pglob-route-pills"
                aria-label="Global partnership routes from Bengaluru"
              >
                {GLOBAL_PARTNER_ROUTES.map((route, idx) => {
                  const isArrived = idx < routeStatus.arrivedCount;
                  const isCurrent = idx === routeStatus.activeIndex;
                  return (
                    <span
                      key={route.id}
                      className={`artly-pglob-route-pill ${
                        isArrived ? "is-arrived" : ""
                      } ${isCurrent ? "is-current" : ""}`}
                    >
                      <span className="artly-pglob-route-dot" aria-hidden="true" />
                      <span>BLR &rarr; {route.city}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className="artly-pglob-visual"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <GlobeCdn
              routes={GLOBAL_PARTNER_ROUTES}
              onRouteProgress={setRouteStatus}
            />
          </div>
        </div>
      </section>

      <section
        className="artly-pproc-section"
        aria-labelledby="partnership-process-heading"
      >
        <div className="artly-pproc-inner">
          <div className="artly-pproc-header" data-aos="fade-up">
            <span className="artly-pproc-eyebrow">{PROCESS_COPY.eyebrow}</span>
            <h2 id="partnership-process-heading" className="artly-pproc-title">
              {PROCESS_COPY.heading}
            </h2>
            <p className="artly-pproc-description">
              {PROCESS_COPY.description}
            </p>
          </div>

          <ScrollRevealContentA items={PROCESS_STEPS} />
        </div>
      </section>

      <SlitTypeFaq
        eyebrow={FAQ_COPY.eyebrow}
        headline={FAQ_COPY.headline}
        intro={FAQ_COPY.intro}
        items={PARTNERSHIP_FAQS}
        preset="artlysoft"
        theme="light"
        slit={0.34}
        defaultOpen={2}
        idPrefix="partner-faq-"
        contact={{
          prompt: "Still have questions about partnering?",
          label: "Let's Partner Together",
          href: "/contact/business-contact",
        }}
      />
    </main>
  );
}
