import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Globe,
  Handshake,
  Layers,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";

const COLLABORATION_TRACKS = [
  {
    id: "software-development",
    title: "Software Development Enquiries",
    description:
      "Looking for custom software, web applications, mobile applications or enterprise technology solutions? Let's discuss your project requirements.",
    Icon: Code2,
  },
  {
    id: "it-consulting",
    title: "IT Consulting & Digital Transformation",
    description:
      "Explore technology consulting, cloud solutions, DevOps, system integration and digital transformation opportunities.",
    Icon: Compass,
  },
  {
    id: "partnerships",
    title: "Business & Technology Partnerships",
    description:
      "Interested in outsourcing, subcontracting, white-label development, dedicated development resources or long-term technology collaboration? Let's connect.",
    Icon: Handshake,
  },
  {
    id: "product-enquiries",
    title: "Product Enquiries",
    description:
      "Interested in Artlysoft TalentOS or our upcoming technology products? Contact our team for product information and demonstrations.",
    Icon: Layers,
  },
  {
    id: "corporate-enterprise",
    title: "Corporate & Enterprise Enquiries",
    description:
      "Connect with us for corporate technology requirements, strategic collaborations and enterprise-level business opportunities.",
    Icon: Building2,
  },
];

const INITIAL_FORM = {
  name: "",
  workEmail: "",
  topic: COLLABORATION_TRACKS[0].title,
  message: "",
};

export default function BusinessContact() {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef(null);

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSelectTrack = (trackTitle) => {
    setFormState((prev) => ({ ...prev, topic: trackTitle }));
    setSubmitted(false);
    const formEl = document.getElementById("business-conversation-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.workEmail.trim() ||
      !formState.topic.trim() ||
      !formState.message.trim()
    ) {
      return;
    }
    setSubmitted(true);
    setFormState(INITIAL_FORM);
  };

  return (
    <main className="artly-bc-main">
      {/* 1. Hero & Minimal First-Screen Business Form */}
      <section className="artly-bc-hero" aria-labelledby="bc-hero-title">
        <div className="artly-bc-grid-bg" aria-hidden="true" />

        <div className="artly-bc-container">
          {/* Left Column: Brand Intro + Trust & Expectations */}
          <div className="artly-bc-hero-left" data-aos="fade-up">
            <div className="artly-bc-eyebrow-row">
              <span className="artly-whero-dot" aria-hidden="true" />
              <span>BUSINESS CONTACT</span>
            </div>

            <h1 id="bc-hero-title" className="artly-bc-hero-title">
              Connect With{" "}
              <span className="artly-bc-hero-accent">Our Business Team.</span>
            </h1>

            <div className="artly-bc-hero-copy">
              <p>
                At Artlysoft Private Limited, we believe every successful
                business relationship begins with a meaningful conversation.
              </p>
              <p>
                Whether you are looking for innovative software development, IT
                consulting, digital transformation, AI-powered solutions or a
                reliable technology partner, our business team is ready to
                understand your requirements and explore the right
                opportunities.
              </p>
              <p className="artly-bc-hero-lead-close">
                Let&apos;s discuss your business goals and discover how Artlysoft
                can help turn your ideas into impactful digital solutions.
              </p>
            </div>

            {/* Trust & Expectations Bar */}
            <div
              className="artly-bc-trust-bar"
              aria-label="Office hours and response expectations"
            >
              <div className="artly-bc-trust-item">
                <span className="artly-bc-trust-icon" aria-hidden="true">
                  <Clock size={16} strokeWidth={2} />
                </span>
                <div>
                  <span className="artly-bc-trust-kicker">Office Hours</span>
                  <strong className="artly-bc-trust-value">
                    Mon – Fri · 9:30 AM – 6:30 PM
                  </strong>
                </div>
              </div>

              <div className="artly-bc-trust-item">
                <span className="artly-bc-trust-icon" aria-hidden="true">
                  <Globe size={16} strokeWidth={2} />
                </span>
                <div>
                  <span className="artly-bc-trust-kicker">Time Zone</span>
                  <strong className="artly-bc-trust-value">
                    IST (UTC +05:30) · India
                  </strong>
                </div>
              </div>

              <div className="artly-bc-trust-item">
                <span className="artly-bc-trust-icon" aria-hidden="true">
                  <ShieldCheck size={16} strokeWidth={2} />
                </span>
                <div>
                  <span className="artly-bc-trust-kicker">Commitment</span>
                  <strong className="artly-bc-trust-value">
                    NDA-Ready · 1 Business Day Reply
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Conversation Form (First Screen) */}
          <div
            id="business-conversation-form"
            className="artly-bc-bezel"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="artly-bc-form-card">
              <div className="artly-bc-form-head">
                <span className="artly-bc-form-eyebrow">DIRECT INTAKE</span>
                <h2 className="artly-bc-form-title">
                  Let&apos;s Start a Conversation.
                </h2>
                <p className="artly-bc-form-subtitle">
                  Share your business requirements with us. Our team will review
                  your enquiry and connect with you to discuss the next steps.
                </p>
              </div>

              <form className="artly-bc-form" onSubmit={handleSubmit}>
                <div className="artly-bc-field">
                  <label htmlFor="bc-name">Name *</label>
                  <input
                    ref={nameInputRef}
                    id="bc-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleFieldChange("name")}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="artly-bc-field">
                  <label htmlFor="bc-work-email">Work Email *</label>
                  <input
                    id="bc-work-email"
                    type="email"
                    required
                    value={formState.workEmail}
                    onChange={handleFieldChange("workEmail")}
                    placeholder="you@company.com"
                  />
                </div>

                <div className="artly-bc-field">
                  <label htmlFor="bc-topic">Topic / Reason *</label>
                  <select
                    id="bc-topic"
                    value={formState.topic}
                    onChange={handleFieldChange("topic")}
                  >
                    {COLLABORATION_TRACKS.map((track) => (
                      <option key={track.id} value={track.title}>
                        {track.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="artly-bc-field">
                  <label htmlFor="bc-message">Message *</label>
                  <textarea
                    id="bc-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={handleFieldChange("message")}
                    placeholder="Briefly describe your business objectives, project scope, or partnership interest..."
                  />
                </div>

                <button type="submit" className="artly-bc-submit-btn">
                  <span>Start Conversation</span>
                  <Send size={16} strokeWidth={2} aria-hidden="true" />
                </button>

                {submitted ? (
                  <div className="artly-bc-confirmation" role="status">
                    <CheckCircle2
                      size={18}
                      strokeWidth={2}
                      className="artly-bc-confirmation-icon"
                      aria-hidden="true"
                    />
                    <p>
                      Thank you for reaching out to Artlysoft Private Limited!
                      Our business team has received your message and will
                      connect with you within one business day.
                    </p>
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How Can We Work Together? (5 Engagement Pillars) */}
      <section className="artly-bc-work-section" aria-labelledby="bc-work-heading">
        <div className="artly-bc-work-inner">
          <div className="artly-bc-section-head" data-aos="fade-up">
            <span className="artly-bc-pill-eyebrow">
              ENGAGEMENT OPPORTUNITIES
            </span>
            <h2 id="bc-work-heading" className="artly-bc-h2">
              How Can We Work Together?
            </h2>
          </div>

          <div className="artly-bc-work-grid">
            {COLLABORATION_TRACKS.map(
              ({ id, title, description, Icon }, idx) => (
                <article
                  key={id}
                  className="artly-bc-work-card"
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 70}
                >
                  <div className="artly-bc-work-card-top">
                    <span className="artly-bc-work-icon" aria-hidden="true">
                      <Icon size={21} strokeWidth={1.85} />
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectTrack(title)}
                      className="artly-bc-work-select"
                    >
                      <span>Select Topic</span>
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                  <h3 className="artly-bc-work-title">{title}</h3>
                  <p className="artly-bc-work-desc">{description}</p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* 3. Business Contact Details & Trust Expectations */}
      <section
        className="artly-bc-details-section"
        aria-labelledby="bc-details-heading"
      >
        <div className="artly-bc-details-grid">
          <div className="artly-bc-details-card" data-aos="fade-up">
            <span className="artly-bc-pill-eyebrow">
              BUSINESS CONTACT DETAILS
            </span>
            <h2 id="bc-details-heading" className="artly-bc-details-title">
              Artlysoft Private Limited
            </h2>

            <div className="artly-bc-contact-rows">
              <a
                href="mailto:admin@artlysoft.com"
                className="artly-bc-contact-row"
              >
                <span className="artly-bc-contact-icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.85} />
                </span>
                <div className="artly-bc-contact-copy">
                  <span className="artly-bc-contact-label">Email</span>
                  <strong className="artly-bc-contact-value">
                    admin@artlysoft.com
                  </strong>
                </div>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="artly-bc-contact-arrow"
                  aria-hidden="true"
                />
              </a>

              <a href="tel:+919901718700" className="artly-bc-contact-row">
                <span className="artly-bc-contact-icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={1.85} />
                </span>
                <div className="artly-bc-contact-copy">
                  <span className="artly-bc-contact-label">Phone</span>
                  <strong className="artly-bc-contact-value">
                    +91 99017 18700
                  </strong>
                </div>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="artly-bc-contact-arrow"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://www.artlysoft.com"
                target="_blank"
                rel="noopener noreferrer"
                className="artly-bc-contact-row"
              >
                <span className="artly-bc-contact-icon" aria-hidden="true">
                  <Globe size={18} strokeWidth={1.85} />
                </span>
                <div className="artly-bc-contact-copy">
                  <span className="artly-bc-contact-label">Website</span>
                  <strong className="artly-bc-contact-value">
                    www.artlysoft.com
                  </strong>
                </div>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="artly-bc-contact-arrow"
                  aria-hidden="true"
                />
              </a>

              <div className="artly-bc-contact-row is-static">
                <span className="artly-bc-contact-icon" aria-hidden="true">
                  <MapPin size={18} strokeWidth={1.85} />
                </span>
                <div className="artly-bc-contact-copy">
                  <span className="artly-bc-contact-label">Locations</span>
                  <strong className="artly-bc-contact-value">
                    Bengaluru and Tamil Nadu, India.
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div
            className="artly-bc-expectations-card"
            data-aos="fade-up"
            data-aos-delay="90"
          >
            <span className="artly-bc-pill-eyebrow">
              TRUST &amp; EXPECTATIONS
            </span>
            <h3 className="artly-bc-expectations-title">
              Transparent, Timely Business Engagement
            </h3>
            <p className="artly-bc-expectations-lead">
              Clear communication windows and dedicated executive attention from
              your very first message.
            </p>

            <div className="artly-bc-exp-list">
              <div className="artly-bc-exp-item">
                <Clock size={18} strokeWidth={2} aria-hidden="true" />
                <div>
                  <strong>Office Hours</strong>
                  <p>
                    Monday to Friday, 9:30 AM – 6:30 PM (extended slots
                    available by prior appointment).
                  </p>
                </div>
              </div>

              <div className="artly-bc-exp-item">
                <Globe size={18} strokeWidth={2} aria-hidden="true" />
                <div>
                  <strong>Time Zone — IST (UTC +05:30)</strong>
                  <p>
                    Headquartered in India with overlapping collaboration
                    windows for APAC, EMEA, UK, and North America.
                  </p>
                </div>
              </div>

              <div className="artly-bc-exp-item">
                <ShieldCheck size={18} strokeWidth={2} aria-hidden="true" />
                <div>
                  <strong>Confidential Discovery</strong>
                  <p>
                    All business enquiries, technical briefs, and partnership
                    proposals are reviewed in strict confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Closing Banner */}
      <section className="artly-bc-close-section" aria-labelledby="bc-close-title">
        <div className="artly-bc-close-card" data-aos="fade-up">
          <div className="artly-bc-close-dots" aria-hidden="true" />
          <div className="artly-bc-close-copy">
            <h2 id="bc-close-title" className="artly-bc-close-title">
              Building Partnerships. Creating Possibilities.
            </h2>
            <p className="artly-bc-close-desc">
              We look forward to connecting with businesses, entrepreneurs,
              technology providers and organizations that share our vision for
              innovation and growth.
            </p>
            <p className="artly-bc-close-tagline">
              Artlysoft Private Limited &ndash; Softly Shaping Software
              Solution.
            </p>
          </div>

          <div className="artly-bc-close-actions">
            <button
              type="button"
              onClick={() => handleSelectTrack(COLLABORATION_TRACKS[0].title)}
              className="artly-bc-close-btn-primary"
            >
              <span>Let&apos;s Start a Conversation</span>
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>

            <a
              href="mailto:admin@artlysoft.com"
              className="artly-bc-close-btn-secondary"
            >
              <Mail size={16} strokeWidth={2} aria-hidden="true" />
              <span>admin@artlysoft.com</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
