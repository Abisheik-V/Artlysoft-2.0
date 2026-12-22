import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Paperclip,
  Phone,
  Send,
  X,
} from "lucide-react";

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "Singapore",
  "United Arab Emirates",
  "Australia",
  "Canada",
  "Germany",
  "Japan",
  "Other",
];

const ENQUIRY_TYPES = [
  "New Project Development",
  "Product Demo / TalentOS",
  "Dedicated Engineering Team",
  "Technology Consulting",
  "Partnership & Alliances",
  "General Enquiry",
];

const PROJECT_SERVICES = [
  "Web Application Development",
  "Mobile Application Development",
  "AI & Intelligent Automation",
  "DevOps Engineering",
  "Cloud Architecture & Migration",
  "IT Consulting",
  "Enterprise Software",
  "SaaS Platform Development",
  "Workflow Automations",
  "TalentOS",
  "Custom Software Solution",
];

const CONTACT_CHANNELS = [
  {
    id: "email",
    label: "Email Us",
    value: "admin@artlysoft.com",
    href: "mailto:admin@artlysoft.com",
    Icon: Mail,
  },
  {
    id: "phone",
    label: "Call Us",
    value: "+91 99017 18700",
    href: "tel:+919901718700",
    Icon: Phone,
  },
  {
    id: "presence",
    label: "Our Presence",
    value: "Bengaluru and Tamil Nadu, India",
    targetId: "enquiry-map",
    Icon: MapPin,
  },
];

const INITIAL_FORM = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  contactNumber: "",
  country: "India",
  enquiryType: "New Project Development",
  projectServiceName: "Enterprise Software",
  projectDescription: "",
};

function SocialTileIcon({ name }) {
  if (name === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  if (name === "X") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "X", href: "https://x.com" },
  { name: "YouTube", href: "https://youtube.com" },
];

export default function Enquiry() {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [attachment, setAttachment] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleStartEnquiry = () => {
    const formEl = document.getElementById("enquiry-form-card");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleScrollToMap = (id) => {
    const mapEl = document.getElementById(id);
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setAttachment(file);
    if (submitted) setSubmitted(false);
  };

  const handleRemoveFile = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (
      !formState.fullName.trim() ||
      !formState.companyName.trim() ||
      !formState.businessEmail.trim() ||
      !formState.contactNumber.trim() ||
      !formState.projectDescription.trim()
    ) {
      return;
    }

    setSubmitted(true);
    setFormState(INITIAL_FORM);
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <main className="artly-enq-main">
      {/* 1. Split Hero + Direct Contact + Enquiry Form */}
      <section className="artly-enq-hero" aria-labelledby="enquiry-hero-title">
        <div className="artly-enq-grid-bg" aria-hidden="true" />

        <div className="artly-enq-container">
          {/* Left Column: Hero Copy + Direct Contact Channels */}
          <div className="artly-enq-left" data-aos="fade-up">
            <div className="artly-enq-eyebrow-row">
              <span className="artly-whero-dot" aria-hidden="true" />
              <span className="artly-enq-eyebrow">LET&apos;S CONNECT</span>
              <span className="artly-enq-eyebrow-crumb">/ Enquiry</span>
            </div>

            <h1 id="enquiry-hero-title" className="artly-enq-title">
              Send us your{" "}
              <span className="artly-enq-title-accent">project questions.</span>
            </h1>

            <p className="artly-enq-subtitle">
              Have a project idea, business challenge or technology requirement?
              We&apos;re here to help. Share your requirements with us, and our
              team will connect with you to explore the right technology
              solutions for your business.
            </p>

            <div className="artly-enq-cta-row">
              <button
                type="button"
                onClick={handleStartEnquiry}
                className="artly-enq-hero-btn"
              >
                <span>Start Your Enquiry</span>
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Direct Contact Block */}
            <div className="artly-enq-direct-block">
              <div className="artly-enq-direct-head">
                <h2 className="artly-enq-direct-title">
                  Prefer to Connect Directly?
                </h2>
                <p className="artly-enq-direct-desc">
                  Have an urgent question? Reach out to our team through the
                  following channels.
                </p>
              </div>

              <div className="artly-enq-channel-list">
                {CONTACT_CHANNELS.map(
                  ({ id, label, value, href, targetId, Icon }) => {
                    const content = (
                      <>
                        <div className="artly-enq-channel-left">
                          <span
                            className="artly-enq-channel-icon"
                            aria-hidden="true"
                          >
                            <Icon size={18} strokeWidth={1.85} />
                          </span>
                          <div className="artly-enq-channel-copy">
                            <span className="artly-enq-channel-label">
                              {label}
                            </span>
                            <strong className="artly-enq-channel-value">
                              {value}
                            </strong>
                          </div>
                        </div>
                        <span
                          className="artly-enq-channel-arrow"
                          aria-hidden="true"
                        >
                          <ArrowUpRight size={16} strokeWidth={2} />
                        </span>
                      </>
                    );

                    if (targetId) {
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleScrollToMap(targetId)}
                          className="artly-enq-channel-card"
                        >
                          {content}
                        </button>
                      );
                    }

                    return (
                      <a
                        key={id}
                        href={href}
                        className="artly-enq-channel-card"
                      >
                        {content}
                      </a>
                    );
                  }
                )}
              </div>

              <div className="artly-enq-social-row">
                <span className="artly-enq-social-label">Follow us on</span>
                <div className="artly-enq-social-links">
                  {SOCIAL_LINKS.map(({ name, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="artly-enq-social-tile"
                    >
                      <SocialTileIcon name={name} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Frosted Bezel Enquiry Form */}
          <div
            id="enquiry-form-card"
            className="artly-enq-bezel"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="artly-enq-form-card">
              <div className="artly-enq-form-head">
                <h2 className="artly-enq-form-title">
                  Tell Us About Your Requirements
                </h2>
              </div>

              <form className="artly-enq-form" onSubmit={handleSubmit}>
                <div className="artly-enq-form-grid">
                  <div className="artly-enq-field">
                    <label htmlFor="enq-full-name">Full Name *</label>
                    <input
                      ref={nameInputRef}
                      id="enq-full-name"
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={handleFieldChange("fullName")}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="artly-enq-field">
                    <label htmlFor="enq-company-name">Company Name *</label>
                    <input
                      id="enq-company-name"
                      type="text"
                      required
                      value={formState.companyName}
                      onChange={handleFieldChange("companyName")}
                      placeholder="Acme Technologies"
                    />
                  </div>

                  <div className="artly-enq-field">
                    <label htmlFor="enq-business-email">Business Email *</label>
                    <input
                      id="enq-business-email"
                      type="email"
                      required
                      value={formState.businessEmail}
                      onChange={handleFieldChange("businessEmail")}
                      placeholder="name@company.com"
                    />
                  </div>

                  <div className="artly-enq-field">
                    <label htmlFor="enq-contact-number">Contact Number *</label>
                    <input
                      id="enq-contact-number"
                      type="tel"
                      required
                      value={formState.contactNumber}
                      onChange={handleFieldChange("contactNumber")}
                      placeholder="+91 99017 18700"
                    />
                  </div>

                  <div className="artly-enq-field">
                    <label htmlFor="enq-country">Country *</label>
                    <select
                      id="enq-country"
                      value={formState.country}
                      onChange={handleFieldChange("country")}
                    >
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="artly-enq-field">
                    <label htmlFor="enq-type">Enquiry Type *</label>
                    <select
                      id="enq-type"
                      value={formState.enquiryType}
                      onChange={handleFieldChange("enquiryType")}
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="artly-enq-field artly-enq-field-full">
                    <label htmlFor="enq-service-name">
                      Project / Service Name *
                    </label>
                    <select
                      id="enq-service-name"
                      value={formState.projectServiceName}
                      onChange={handleFieldChange("projectServiceName")}
                    >
                      {PROJECT_SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="artly-enq-field artly-enq-field-full">
                    <label htmlFor="enq-description">
                      Project Description *
                    </label>
                    <textarea
                      id="enq-description"
                      rows={4}
                      required
                      value={formState.projectDescription}
                      onChange={handleFieldChange("projectDescription")}
                      placeholder="Share your goals, key features, timeline, or technical requirements..."
                    />
                  </div>

                  <div className="artly-enq-field artly-enq-field-full">
                    <label htmlFor="enq-attachment">
                      Attachment (Optional)
                    </label>
                    <div className="artly-enq-upload-box">
                      <input
                        ref={fileInputRef}
                        id="enq-attachment"
                        type="file"
                        onChange={handleFileChange}
                        className="artly-enq-file-input"
                      />
                      <label
                        htmlFor="enq-attachment"
                        className="artly-enq-file-trigger"
                      >
                        <Paperclip
                          size={15}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>
                          {attachment
                            ? attachment.name
                            : "Attach RFP, brief, or specification (PDF, DOCX, PNG)"}
                        </span>
                      </label>

                      {attachment ? (
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="artly-enq-file-clear"
                          aria-label="Remove attachment"
                        >
                          <X size={14} strokeWidth={2.2} />
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>

                <button type="submit" className="artly-enq-submit-btn">
                  <span>Submit Your Enquiry</span>
                  <Send size={16} strokeWidth={2} aria-hidden="true" />
                </button>

                {submitted ? (
                  <div className="artly-enq-confirmation" role="status">
                    <CheckCircle2
                      size={18}
                      strokeWidth={2}
                      className="artly-enq-confirmation-icon"
                      aria-hidden="true"
                    />
                    <p>
                      &ldquo;Thank you for contacting Artlysoft! Your enquiry has
                      been successfully submitted. Our team will review your
                      requirements and get in touch with you.&rdquo;
                    </p>
                  </div>
                ) : (
                  <p className="artly-enq-privacy-note">
                    By submitting your enquiry, you trust Artlysoft to review
                    your project details confidentially and respond promptly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Office Location & Interactive Google Map */}
      <section
        id="enquiry-map"
        className="artly-enq-map-section"
        aria-labelledby="enquiry-map-heading"
      >
        <div className="artly-enq-map-card">
          <div className="artly-enq-map-header" data-aos="fade-up">
            <div>
              <span className="artly-enq-map-eyebrow">OUR PRESENCE</span>
              <h2 id="enquiry-map-heading" className="artly-enq-map-title">
                Artlysoft Private Limited — Bengaluru &amp; Tamil Nadu, India
              </h2>
            </div>

            <div className="artly-enq-map-pills">
              <a
                href="mailto:admin@artlysoft.com"
                className="artly-enq-map-pill"
              >
                <Mail size={14} strokeWidth={2} aria-hidden="true" />
                <span>admin@artlysoft.com</span>
              </a>
              <a href="tel:+919901718700" className="artly-enq-map-pill">
                <Phone size={14} strokeWidth={2} aria-hidden="true" />
                <span>+91 99017 18700</span>
              </a>
              <a
                href="https://maps.google.com/?q=Artlysoft+Private+Limited,+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="artly-enq-map-pill"
              >
                <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                <span>Open in Maps</span>
                <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="artly-enq-map-frame-wrap">
            <iframe
              title="Artlysoft Private Limited location map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.872032495783!2d77.62947187560937!3d12.915945287394546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac470931839411%3A0xd5ca641a983f56bc!2sArtlysoft%20Private%20Limited!5e0!3m2!1sen!2sin!4v1797923395293!5m2!1sen!2sin"
              style={{ border: 0, width: "100%", height: "100%" }}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="artly-enq-map-iframe"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
