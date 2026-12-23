import {
  ArrowRight,
  Compass,
  Cpu,
  Globe2,
  Layers,
  Rocket,
  Sparkles,
} from "lucide-react";
import AnimatedShaderHero from "../components/AnimatedShaderHero";
import ScrollTimeline from "../components/ScrollTimeline";

const JOURNEY_MILESTONES = [
  {
    id: "2025-founding",
    date: "2025",
    kicker: "Origin & Foundation",
    title: "COMPANY FOUNDED IN 2025",
    description:
      "Founded in 2025 in Krishnagiri, Tamil Nadu, Artlysoft has rapidly evolved from a visionary tech startup into a trusted name in IT consulting and software outsourcing. We work closely with clients to turn technology into a sustainable competitive advantage.",
    highlights: [
      "Established core software engineering hub in Krishnagiri, Tamil Nadu",
      "Launched tailored IT consulting and custom web solution delivery",
      "Built client-first strategy focused on turning tech into competitive advantage",
    ],
    Icon: Rocket,
  },
  {
    id: "2025-q3-expansion",
    date: "2025 - Q3",
    kicker: "Scale & Capabilities",
    title: "EXPANSION & TECH CAPABILITIES",
    description:
      "Rapidly scaled our core engineering capabilities across modern full-stack web development, cloud integrations, and UI/UX design. Assembled a talented team of passionate tech professionals.",
    highlights: [
      "Expanded full-stack web and mobile development services",
      "Formed dedicated engineering, UI/UX, and business strategy teams",
      "Onboarded diverse business clients across multiple domain sectors",
    ],
    Icon: Layers,
  },
  {
    id: "2026-ai-hub",
    date: "2026",
    kicker: "AI & Global Outsourcing",
    title: "APPLIED AI & OUTSOURCING HUB",
    description:
      "Incorporated applied AI automation, cloud-native infrastructure, and strategic IT outsourcing models to empower clients with scalable modern digital advantages.",
    highlights: [
      "Integrated applied AI, automation, and modern cloud architecture",
      "Established long-term IT outsourcing and consulting partnerships",
      "Maintained top-tier delivery standards and high client retention",
    ],
    Icon: Cpu,
  },
  {
    id: "2027-beyond-global-horizon",
    date: "2027 & BEYOND",
    kicker: "Future Roadmap",
    title: "GLOBAL HORIZON",
    description:
      "Continuing our mission to pioneer digital excellence, scaling enterprise software solutions globally while maintaining our commitment to innovation, quality, and strong client relationships.",
    highlights: [
      "Expanding global client footprint and strategic technology alliances",
      "Building next-generation scalable platforms & cloud ecosystems",
      "Nurturing local tech talent while delivering global impact",
    ],
    Icon: Globe2,
  },
];

export default function OurJourney() {
  const scrollToTimeline = () => {
    const el = document.getElementById("journey-timeline");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToMilestone = (id) => {
    const el = document.getElementById(`milestone-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <main className="artly-jrn-main">
      {/* 1. Animated Shader Hero (Icons replacing emojis, Artlysoft cobalt theme) */}
      <AnimatedShaderHero
        trustBadge={{
          text: "Our Journey · Founded in Tamil Nadu, Built for Scale",
          Icon: Sparkles,
        }}
        headline={{
          line1: "Shaping Software",
          line2: "Milestones in Motion",
        }}
        subtitle="From our founding engineering hub in Krishnagiri, Tamil Nadu to an applied AI and software outsourcing partner helping ambitious businesses build sustainable digital advantages."
        primaryCta={{
          text: "Explore Milestones",
          onClick: scrollToTimeline,
          Icon: Compass,
        }}
        secondaryCta={{
          text: "Partner With Us",
          href: "/partnerships",
          Icon: ArrowRight,
        }}
      >
        <div
          className="artly-jrn-chapter-pills"
          aria-label="Jump to milestone"
        >
          {JOURNEY_MILESTONES.map((item) => {
            const ItemIcon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToMilestone(item.id)}
                className="artly-jrn-chapter-pill"
              >
                <ItemIcon size={14} strokeWidth={2} aria-hidden="true" />
                <span>{item.date}</span>
              </button>
            );
          })}
        </div>
      </AnimatedShaderHero>

      {/* 2. Scroll Animated Timeline */}
      <section
        id="journey-timeline"
        className="artly-jrn-timeline-section"
        aria-label="Artlysoft company milestones"
      >
        <div className="artly-jrn-timeline-inner">
          <ScrollTimeline milestones={JOURNEY_MILESTONES} />
        </div>
      </section>
    </main>
  );
}
