import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  GraduationCap,
  Heart,
  LayoutGrid,
  Mail,
  MapPin,
  Megaphone,
  Play,
  Rocket,
  Search,
  Send,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
  X,
} from "lucide-react";
import officeImage1 from "../assets/images/Office/office image 1.jpg";
import officeImage2 from "../assets/images/Office/office image 2.jpg";
import officeImage3 from "../assets/images/Office/office image 3.jpg";
import artlysoftLogo from "../assets/images/logo/artlysoft-logo.png";

const HR_EMAIL = "hr@artlysoft.com";
const GMAIL_DIRECT_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=hr@artlysoft.com&su=Job%20Application%20-%20Artlysoft";

const OPENINGS = [
  {
    id: "fullstack-python-fresher",
    title: "Full Stack Python Developer",
    category: "Development",
    experience: "Fresher",
    location: "Bengaluru, India",
    type: "Full-Time",
    summary:
      "Build end-to-end web applications with Python, REST APIs, relational databases, and modern responsive frontend interfaces.",
    experiencePlaceholder: "Fresher / 0–1 year, projects or internship details",
    Icon: Code2,
  },
  {
    id: "java-spring-agentic-ai",
    title: "Java Spring Boot with Agentic AI Developer",
    category: "Development",
    experience: "6–9 Years Experience",
    location: "Bengaluru, India",
    type: "Full-Time",
    summary:
      "Architect scalable Java & Spring Boot microservices integrated with autonomous Agentic AI workflows, LLM orchestration, and enterprise APIs.",
    experiencePlaceholder: "e.g. 7 years in Java, Spring Boot & Agentic AI",
    Icon: Cpu,
  },
  {
    id: "sales-and-marketing",
    title: "Sales and Marketing",
    category: "Sales & Marketing",
    experience: "5+ Years Experience",
    location: "Bengaluru, India",
    type: "Full-Time",
    summary:
      "Lead multi-channel B2B growth campaigns, enterprise brand positioning, and revenue-focused go-to-market execution.",
    experiencePlaceholder: "e.g. 5+ years in B2B tech sales & marketing",
    Icon: Megaphone,
  },
  {
    id: "business-development",
    title: "Business Development",
    category: "Business Development",
    experience: "3+ Years Experience",
    location: "Bengaluru, India",
    type: "Full-Time",
    summary:
      "Drive strategic client acquisition, manage enterprise pipelines, and build long-term technology partnerships across markets.",
    experiencePlaceholder: "e.g. 3+ years in IT services / SaaS BD",
    Icon: Briefcase,
  },
  {
    id: "internship-opportunities",
    title: "Internship Opportunities",
    category: "Internships",
    experience: "College Students & Non-IT Candidates",
    location: "Bengaluru, India",
    type: "Internship",
    summary:
      "Hands-on mentored tracks across software engineering, product operations, digital marketing, and business workflows for students and Non-IT candidates.",
    experiencePlaceholder:
      "College name, degree/stream or current Non-IT background",
    Icon: GraduationCap,
  },
];

const CATEGORIES = [
  { id: "All Positions", label: "All Positions", Icon: LayoutGrid },
  { id: "Development", label: "Development", Icon: Code2 },
  { id: "Sales & Marketing", label: "Sales & Marketing", Icon: Megaphone },
  { id: "Business Development", label: "Business Development", Icon: TrendingUp },
  { id: "Internships", label: "Internships", Icon: GraduationCap },
];

const PERKS = [
  {
    id: "innovative",
    title: "Innovative Work Culture",
    Icon: Rocket,
  },
  {
    id: "learning",
    title: "Continuous Learning",
    Icon: GraduationCap,
  },
  {
    id: "collaborative",
    title: "Collaborative Team",
    Icon: Users,
  },
  {
    id: "growth",
    title: "Growth Opportunities",
    Icon: Trophy,
  },
  {
    id: "balance",
    title: "Work-Life Balance",
    Icon: Heart,
  },
];

export default function OpenPositions() {
  const [selectedCategory, setSelectedCategory] = useState("All Positions");
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");

  const [formState, setFormState] = useState({
    roleId: OPENINGS[0].id,
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    portfolioUrl: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const nameInputRef = useRef(null);

  const categoryCounts = useMemo(() => {
    const counts = { "All Positions": OPENINGS.length };
    for (const item of OPENINGS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredOpenings = useMemo(() => {
    const query = (searchQuery || appliedQuery).trim().toLowerCase();
    return OPENINGS.filter((job) => {
      const matchesCategory =
        selectedCategory === "All Positions" ||
        job.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        job.title.toLowerCase().includes(query) ||
        job.category.toLowerCase().includes(query) ||
        job.experience.toLowerCase().includes(query) ||
        job.type.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery, appliedQuery]);

  const activeRole = useMemo(
    () => OPENINGS.find((item) => item.id === formState.roleId) || OPENINGS[0],
    [formState.roleId]
  );

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectRoleForApply = (jobId) => {
    setFormState((prev) => ({ ...prev, roleId: jobId }));
    setSubmitStatus("");
    scrollToSection("apply-via-email");
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setAppliedQuery(searchQuery);
  };

  const handleResetFilters = () => {
    setSelectedCategory("All Positions");
    setSearchQuery("");
    setAppliedQuery("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(HR_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildEmailPayload = () => {
    const roleLabel = `${activeRole.title} (${activeRole.experience})`;
    const subject = `Job Application - ${activeRole.title} - ${
      formState.fullName.trim() || "Candidate"
    }`;
    const bodyLines = [
      `Dear Artlysoft HR Team,`,
      ``,
      `I would like to apply for the ${roleLabel} position.`,
      ``,
      `Candidate Details:`,
      `- Full Name: ${formState.fullName.trim()}`,
      `- Email: ${formState.email.trim()}`,
      `- Phone: ${formState.phone.trim()}`,
      `- Experience / Background: ${formState.experience.trim() || "Not specified"}`,
      `- Portfolio / LinkedIn / Resume Link: ${
        formState.portfolioUrl.trim() || "Attached in email"
      }`,
      ``,
      `Cover Note / Key Skills:`,
      `${formState.message.trim() || "Looking forward to discussing how I can contribute to Artlysoft."}`,
      ``,
      `(Note: Please find my resume attached to this email.)`,
    ];
    return {
      subject,
      body: bodyLines.join("\n"),
    };
  };

  const handleGmailApply = (event) => {
    event.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim()) return;

    const { subject, body } = buildEmailPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      HR_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSubmitStatus(
      `Gmail compose opened for ${activeRole.title}. Attach your resume PDF and click Send to ${HR_EMAIL}.`
    );
  };

  const handleMailtoApply = () => {
    const { subject, body } = buildEmailPayload();
    const mailtoUrl = `mailto:${HR_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setSubmitStatus(
      `Opened your default email client addressed to ${HR_EMAIL}. Attach your resume PDF before sending.`
    );
  };

  return (
    <main className="artly-careers-main">
      {/* 1. Hero Banner (Split Curved Wave Layout) */}
      <section
        className="artly-ch-hero-wrap"
        aria-labelledby="careers-hero-title"
      >
        <div className="artly-ch-hero-card" data-aos="fade-up">
          <div className="artly-ch-hero-left">
            <div className="artly-ch-hero-dots" aria-hidden="true" />
            <div className="artly-ch-hero-content">
              <span className="artly-ch-hero-badge">JOIN OUR TEAM</span>
              <h1 id="careers-hero-title" className="artly-ch-hero-title">
                Build Your Career
                <span className="artly-ch-hero-title-accent">
                  {" "}
                  with Artlysoft
                </span>
              </h1>
              <p className="artly-ch-hero-desc">
                Be part of a passionate team that&apos;s shaping the future with
                innovative technology and bold ideas.
              </p>

              <div className="artly-ch-hero-actions">
                <button
                  type="button"
                  onClick={() => scrollToSection("open-positions")}
                  className="artly-ch-btn-primary"
                >
                  <span>Explore Open Positions</span>
                  <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("our-culture")}
                  className="artly-ch-btn-outline"
                >
                  <span>Our Culture</span>
                  <Play size={14} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="artly-ch-hero-right">
            <svg
              className="artly-ch-hero-wave"
              viewBox="0 0 120 540"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0,0 L72,0 C18,140 116,320 42,540 L0,540 Z" />
            </svg>
            <img
              src={officeImage1}
              alt="Artlysoft engineering and product team collaborating at the office"
              className="artly-ch-hero-photo"
            />
            <div className="artly-ch-hero-photo-overlay" aria-hidden="true" />
            <div className="artly-ch-hero-brand-pill">
              <img src={artlysoftLogo} alt="" aria-hidden="true" />
              <span>Artlysoft Careers</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Open Positions Section */}
      <section
        id="open-positions"
        className="artly-cop-section"
        aria-labelledby="open-positions-heading"
      >
        <div className="artly-cop-inner">
          <div className="artly-cop-top" data-aos="fade-up">
            <div className="artly-cop-heading-group">
              <span className="artly-careers-pill-eyebrow">OPEN POSITIONS</span>
              <h2 id="open-positions-heading" className="artly-careers-h2">
                Find Your Next Opportunity
              </h2>
              <p className="artly-careers-lead">
                Explore exciting career opportunities at Artlysoft and be part
                of our journey.
              </p>
            </div>

            <form
              className="artly-cop-search-form"
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Search open positions"
            >
              <div className="artly-cop-search-field">
                <Search
                  size={17}
                  strokeWidth={2}
                  className="artly-cop-search-icon"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for roles..."
                  aria-label="Search for roles"
                  className="artly-cop-search-input"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setAppliedQuery("");
                    }}
                    className="artly-cop-search-clear"
                    aria-label="Clear search"
                  >
                    <X size={14} strokeWidth={2.2} />
                  </button>
                ) : null}
              </div>
              <button type="submit" className="artly-cop-search-btn">
                Search
              </button>
            </form>
          </div>

          <div className="artly-cop-board">
            {/* Left Sidebar Categories */}
            <aside
              className="artly-cop-sidebar"
              aria-label="Filter positions by category"
              data-aos="fade-up"
            >
              <div className="artly-cop-cat-list">
                {CATEGORIES.map(({ id, label, Icon }) => {
                  const active = selectedCategory === id;
                  const count = categoryCounts[id] || 0;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedCategory(id)}
                      className={`artly-cop-cat-btn ${
                        active ? "is-active" : ""
                      }`}
                      aria-pressed={active}
                    >
                      <span className="artly-cop-cat-icon" aria-hidden="true">
                        <Icon size={16} strokeWidth={2} />
                      </span>
                      <span className="artly-cop-cat-label">
                        {label} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Job Cards List */}
            <div className="artly-cop-list" data-aos="fade-up" data-aos-delay="80">
              {filteredOpenings.length > 0 ? (
                filteredOpenings.map((job) => {
                  const JobIcon = job.Icon;
                  return (
                    <article key={job.id} className="artly-cop-card">
                      <div className="artly-cop-card-left">
                        <div className="artly-cop-card-icon" aria-hidden="true">
                          <JobIcon size={22} strokeWidth={1.85} />
                        </div>

                        <div className="artly-cop-card-copy">
                          <div className="artly-cop-card-title-row">
                            <h3 className="artly-cop-card-title">{job.title}</h3>
                            <span className="artly-cop-exp-badge">
                              {job.experience}
                            </span>
                          </div>

                          <p className="artly-cop-card-meta">
                            <span>
                              <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                              {job.location}
                            </span>
                            <span className="artly-cop-meta-sep" aria-hidden="true">
                              |
                            </span>
                            <span>{job.type}</span>
                            <span className="artly-cop-meta-sep" aria-hidden="true">
                              |
                            </span>
                            <span>{job.category}</span>
                          </p>

                          <p className="artly-cop-card-summary">{job.summary}</p>
                        </div>
                      </div>

                      <div className="artly-cop-card-action">
                        <button
                          type="button"
                          onClick={() => handleSelectRoleForApply(job.id)}
                          className="artly-cop-apply-btn"
                        >
                          <span>Apply Now</span>
                          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="artly-cop-empty">
                  <p>
                    No open positions matched &ldquo;{searchQuery || selectedCategory}
                    &rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="artly-cop-reset-btn"
                  >
                    Show All Positions
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Join Artlysoft */}
      <section
        className="artly-cwhy-section"
        aria-labelledby="why-join-heading"
      >
        <div className="artly-cwhy-card" data-aos="fade-up">
          <div className="artly-cwhy-intro">
            <span className="artly-careers-pill-eyebrow">WHY JOIN ARTLYSOFT</span>
            <h2 id="why-join-heading" className="artly-careers-h2">
              More Than Just a Job
            </h2>
            <p className="artly-cwhy-desc">
              At Artlysoft, you&apos;ll find a supportive culture, continuous
              learning and the opportunity to make an impact.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("apply-via-email")}
              className="artly-cwhy-btn"
            >
              <span>Apply Now</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="artly-cwhy-perks">
            {PERKS.map(({ id, title, Icon }) => (
              <div key={id} className="artly-cwhy-perk">
                <div className="artly-cwhy-perk-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.85} />
                </div>
                <h3 className="artly-cwhy-perk-title">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Culture (A Place to Belong) */}
      <section
        id="our-culture"
        className="artly-ccult-section"
        aria-labelledby="our-culture-heading"
      >
        <div className="artly-ccult-inner">
          <div className="artly-ccult-copy" data-aos="fade-up">
            <span className="artly-careers-pill-eyebrow">OUR CULTURE</span>
            <h2 id="our-culture-heading" className="artly-careers-h2">
              A Place to Belong
            </h2>
            <p className="artly-ccult-desc">
              From hackathons to team outings, we foster a culture of
              collaboration, creativity and celebration.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("open-positions")}
              className="artly-ccult-btn"
            >
              <span>Explore Open Positions</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="artly-ccult-collage" data-aos="fade-up" data-aos-delay="100">
            <div className="artly-ccult-photo-lg">
              <img
                src={officeImage2}
                alt="Artlysoft engineers collaborating across open workstations"
              />
              <div className="artly-ccult-photo-tag">
                <img src={artlysoftLogo} alt="" aria-hidden="true" />
                <span>Collaborative Workspace</span>
              </div>
            </div>

            <div className="artly-ccult-photo-stack">
              <div className="artly-ccult-photo-sm">
                <img
                  src={officeImage1}
                  alt="Design and development sprint discussions at Artlysoft"
                />
              </div>
              <div className="artly-ccult-photo-sm">
                <img
                  src={officeImage3}
                  alt="Artlysoft studio and modern collaborative environment"
                />
              </div>
            </div>

            <div className="artly-ccult-photo-tall">
              <img
                src={officeImage3}
                alt="Team innovation and project celebration at Artlysoft"
              />
              <div className="artly-ccult-photo-caption">
                <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
                <span>Innovation &amp; Growth</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Apply via Email Form */}
      <section
        id="apply-via-email"
        className="artly-capply-section"
        aria-labelledby="apply-via-email-heading"
      >
        <div className="artly-capply-shell" data-aos="fade-up">
          <div className="artly-capply-info">
            <span className="artly-careers-pill-eyebrow">APPLY VIA EMAIL</span>
            <h2 id="apply-via-email-heading" className="artly-careers-h2">
              Send Your Application to HR
            </h2>
            <p className="artly-capply-desc">
              Select an opening, enter your details, and send your application
              directly to our hiring team. Your details will pre-fill into an
              email ready for your resume attachment.
            </p>

            <div className="artly-capply-email-card">
              <div className="artly-capply-email-head">
                <span className="artly-capply-email-icon" aria-hidden="true">
                  <Mail size={19} strokeWidth={1.9} />
                </span>
                <div>
                  <span className="artly-capply-email-kicker">
                    Direct HR Email
                  </span>
                  <a
                    href={GMAIL_DIRECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="artly-capply-email-link"
                  >
                    <span>{HR_EMAIL}</span>
                    <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="artly-capply-copy-btn"
              >
                {copiedEmail ? (
                  <>
                    <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="artly-capply-selected-role">
              <span className="artly-capply-selected-label">
                Selected Role
              </span>
              <strong className="artly-capply-selected-title">
                {activeRole.title}
              </strong>
              <span className="artly-capply-selected-meta">
                {activeRole.experience} · {activeRole.location} ·{" "}
                {activeRole.type}
              </span>
            </div>
          </div>

          <form className="artly-capply-form" onSubmit={handleGmailApply}>
            <div className="artly-capply-grid">
              <div className="artly-capply-field artly-capply-field-full">
                <label htmlFor="career-role">Position Applying For *</label>
                <select
                  id="career-role"
                  value={formState.roleId}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, roleId: e.target.value }))
                  }
                >
                  {OPENINGS.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} ({job.experience})
                    </option>
                  ))}
                </select>
              </div>

              <div className="artly-capply-field">
                <label htmlFor="career-name">Full Name *</label>
                <input
                  ref={nameInputRef}
                  id="career-name"
                  type="text"
                  required
                  value={formState.fullName}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  placeholder="Enter your full name"
                />
              </div>

              <div className="artly-capply-field">
                <label htmlFor="career-email">Email Address *</label>
                <input
                  id="career-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                />
              </div>

              <div className="artly-capply-field">
                <label htmlFor="career-phone">Phone Number *</label>
                <input
                  id="career-phone"
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="artly-capply-field">
                <label htmlFor="career-exp">
                  Experience / Academic Track *
                </label>
                <input
                  id="career-exp"
                  type="text"
                  required
                  value={formState.experience}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      experience: e.target.value,
                    }))
                  }
                  placeholder={activeRole.experiencePlaceholder}
                />
              </div>

              <div className="artly-capply-field artly-capply-field-full">
                <label htmlFor="career-portfolio">
                  Resume / Portfolio / LinkedIn URL (Optional)
                </label>
                <input
                  id="career-portfolio"
                  type="url"
                  value={formState.portfolioUrl}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      portfolioUrl: e.target.value,
                    }))
                  }
                  placeholder="https://linkedin.com/in/your-profile"
                />
              </div>

              <div className="artly-capply-field artly-capply-field-full">
                <label htmlFor="career-note">
                  Brief Introduction &amp; Key Skills
                </label>
                <textarea
                  id="career-note"
                  rows={3}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="Highlight your relevant projects, skills, or availability..."
                />
              </div>
            </div>

            <div className="artly-capply-submit-row">
              <button type="submit" className="artly-capply-submit-primary">
                <Send size={16} strokeWidth={2} aria-hidden="true" />
                <span>Apply via Gmail ({HR_EMAIL})</span>
              </button>

              <button
                type="button"
                onClick={handleMailtoApply}
                className="artly-capply-submit-secondary"
              >
                <Mail size={16} strokeWidth={2} aria-hidden="true" />
                <span>Open Email App</span>
              </button>
            </div>

            <p className="artly-capply-hint">
              Tip: Attach your updated Resume / CV PDF directly in the Gmail or
              mail compose window before sending.
            </p>

            {submitStatus ? (
              <div className="artly-capply-feedback" role="status">
                <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>{submitStatus}</span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      {/* 6. Bottom CTA Banner (Ready to Take the Next Step?) */}
      <section
        className="artly-cnext-section"
        aria-labelledby="careers-next-heading"
      >
        <div className="artly-cnext-card" data-aos="fade-up">
          <div className="artly-cnext-dots" aria-hidden="true" />
          <div className="artly-cnext-copy">
            <h2 id="careers-next-heading" className="artly-cnext-title">
              Ready to Take the Next Step?
            </h2>
            <p className="artly-cnext-desc">
              Join Artlysoft and help us build what&apos;s next. Send your
              resume directly to{" "}
              <a
                href={GMAIL_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="artly-cnext-email"
              >
                {HR_EMAIL}
              </a>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("open-positions")}
            className="artly-cnext-btn"
          >
            <span>View Open Positions</span>
            <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
