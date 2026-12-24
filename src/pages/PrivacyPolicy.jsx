import { Link } from "react-router-dom";
import { Globe, Mail, MapPin, ShieldCheck } from "lucide-react";

const PRIVACY_SECTIONS = [
  {
    id: "introduction",
    title: "1. Introduction",
    paragraphs: [
      'Artlysoft Private Limited ("Artlysoft", "we", "our", or "us") values your privacy and is committed to protecting your personal information.',
      "This Privacy Policy explains how we collect, use, store, process and protect your personal information when you visit our website, use our services, apply for career opportunities or communicate with our business team.",
      "By accessing our website or using our services, you acknowledge this Privacy Policy.",
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    paragraphs: ["We may collect the following categories of information:"],
    subsections: [
      {
        heading: "A. Personal Information",
        bullets: [
          "Full name.",
          "Email address and phone number.",
          "Residential or business address, where required.",
          "Educational and professional details, where relevant.",
        ],
      },
      {
        heading: "B. Technical Information",
        bullets: [
          "IP address.",
          "Browser type and version.",
          "Device information and operating system.",
          "Website usage information, cookies and similar technologies.",
        ],
      },
      {
        heading: "C. Business and Client Information",
        bullets: [
          "Company name and contact details.",
          "Project requirements and business documentation.",
          "Business communications.",
          "Technical and operational information shared during service delivery.",
        ],
      },
      {
        heading: "D. Recruitment Information",
        bullets: [
          "Resume and professional experience.",
          "Educational qualifications.",
          "Job application information.",
          "Employment-related information, where applicable.",
        ],
      },
    ],
  },
  {
    id: "how-we-collect",
    title: "3. How We Collect Information",
    paragraphs: ["We may collect information through:"],
    bullets: [
      "Website contact and enquiry forms.",
      "Email and telephone communications.",
      "Job applications and recruitment processes.",
      "Client agreements and project documentation.",
      "Website cookies and analytics tools.",
      "Direct communication with customers and business partners.",
    ],
  },
  {
    id: "how-we-use",
    title: "4. How We Use Your Information",
    paragraphs: [
      "We may use collected information for the following purposes:",
    ],
    bullets: [
      "Responding to business enquiries and customer requests.",
      "Providing software development and IT consulting services.",
      "Managing client projects and business operations.",
      "Conducting recruitment and employment-related activities.",
      "Providing technical support and maintenance.",
      "Improving website performance and user experience.",
      "Sending relevant business updates and promotional communications where permitted.",
      "Meeting applicable legal and regulatory obligations.",
    ],
  },
  {
    id: "information-sharing",
    title: "5. Information Sharing and Disclosure",
    paragraphs: [
      "Artlysoft Private Limited does not sell personal information to third parties.",
      "We may share information with:",
    ],
    bullets: [
      "Authorized employees and internal teams.",
      "Service providers and technology partners.",
      "Clients or business partners where necessary to deliver agreed services.",
      "Government authorities or regulatory bodies when legally required.",
    ],
    closingParagraphs: [
      "Information sharing will be limited to what is reasonably necessary for the relevant purpose and subject to applicable legal requirements.",
    ],
  },
  {
    id: "data-security",
    title: "6. Data Security",
    paragraphs: [
      "We take reasonable technical and organizational measures to protect personal information against unauthorized access, alteration, disclosure, loss or misuse.",
      "These measures may include access controls, secure systems, data protection procedures and restricted access to confidential information.",
      "However, no internet-based transmission or electronic storage system can be guaranteed to be completely secure.",
    ],
  },
  {
    id: "data-retention",
    title: "7. Data Retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary for the purposes described in this Privacy Policy, including service delivery, business records, dispute resolution and compliance with legal obligations.",
      "Retention periods may vary depending on the type of information and applicable requirements.",
      "When information is no longer required, we will take reasonable steps to delete it or securely dispose of it, subject to applicable law.",
    ],
  },
  {
    id: "cookies-tracking",
    title: "8. Cookies and Tracking Technologies",
    paragraphs: [
      "Our website may use cookies and similar technologies to:",
    ],
    bullets: [
      "Support website functionality.",
      "Understand visitor activity.",
      "Improve website performance.",
      "Remember user preferences.",
    ],
    closingParagraphs: [
      "You can manage cookies through your browser settings.",
      "Disabling certain cookies may affect some website features.",
    ],
  },
  {
    id: "third-party-websites",
    title: "9. Third-Party Websites and Services",
    paragraphs: [
      "Our website may contain links to third-party websites, platforms or services.",
      "These third parties operate under their own privacy policies and practices. Artlysoft is not responsible for the privacy, security or content practices of external websites.",
      "We encourage visitors to review the privacy policies of third-party websites before sharing personal information.",
    ],
  },
  {
    id: "privacy-rights",
    title: "10. Your Privacy Rights and Choices",
    paragraphs: ["Subject to applicable law, you may have the right to:"],
    bullets: [
      "Request access to personal information we hold about you.",
      "Request correction or updating of inaccurate information.",
      "Request deletion of information where legally permissible.",
      "Withdraw consent where processing is based on consent.",
      "Opt out of non-essential promotional communications.",
    ],
    closingParagraphs: [
      "You may exercise these rights by contacting us through the contact details provided in this Privacy Policy.",
      "We may need to verify your identity before processing a request and may retain certain information where required by law.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "11. Children's Privacy",
    paragraphs: [
      "Our website and services are not intended to knowingly collect personal information from children in violation of applicable law.",
      "If you believe a child has provided personal information improperly, please contact us.",
    ],
  },
  {
    id: "employee-applicant-data",
    title: "12. Employee and Applicant Data",
    paragraphs: [
      "Information submitted by job applicants and employees may be used for:",
    ],
    bullets: [
      "Recruitment and onboarding.",
      "Employment administration.",
      "Candidate evaluation and selection.",
      "Professional communication.",
      "Related legitimate business purposes.",
    ],
    closingParagraphs: [
      "Access to such information is restricted to authorized personnel and handled in accordance with applicable law and relevant internal policies.",
    ],
  },
  {
    id: "international-transfers",
    title: "13. International Data Transfers",
    paragraphs: [
      "Where our service providers, clients or technology infrastructure process information outside India, we will take steps required by applicable law and use appropriate safeguards where necessary.",
    ],
  },
  {
    id: "changes-to-policy",
    title: "14. Changes to This Privacy Policy",
    paragraphs: [
      "Artlysoft Private Limited may update this Privacy Policy from time to time to reflect changes in our services, business practices, technology or legal requirements.",
      'Any updates will be published on this page along with a revised "Last Updated" date.',
      "We encourage visitors to review this page periodically to stay informed about how their personal information is handled.",
    ],
  },
  {
    id: "contact-us",
    title: "15. Contact Us",
    paragraphs: [
      "If you have any questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, please contact us.",
    ],
    hasContactBlock: true,
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="artly-legal-main">
      <section
        className="artly-legal-section"
        aria-labelledby="privacy-policy-title"
      >
        <div className="artly-legal-container">
          <header className="artly-legal-header" data-aos="fade-up">
            <span className="artly-legal-eyebrow">
              <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
              <span>LEGAL &amp; COMPLIANCE</span>
            </span>
            <h1 id="privacy-policy-title" className="artly-legal-title">
              Privacy Policy
            </h1>
            <p className="artly-legal-meta">
              Artlysoft Private Limited &middot; Last Updated: 22 December 2026
            </p>
            <p className="artly-legal-intro">
              This Privacy Policy explains how Artlysoft Private Limited
              collects, uses, stores, processes and protects your personal
              information.
            </p>
          </header>

          <div className="artly-legal-card" data-aos="fade-up" data-aos-delay="80">
            {PRIVACY_SECTIONS.map((section) => (
              <article key={section.id} className="artly-legal-article">
                <h2 className="artly-legal-heading">{section.title}</h2>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="artly-legal-paragraph">
                    {paragraph}
                  </p>
                ))}

                {section.subsections ? (
                  <div className="artly-legal-subsections">
                    {section.subsections.map((sub) => (
                      <div key={sub.heading} className="artly-legal-subsection">
                        <h3 className="artly-legal-subheading">
                          {sub.heading}
                        </h3>
                        <ul className="artly-legal-list">
                          {sub.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}

                {section.bullets ? (
                  <ul className="artly-legal-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}

                {section.closingParagraphs?.map((paragraph) => (
                  <p key={paragraph} className="artly-legal-paragraph">
                    {paragraph}
                  </p>
                ))}

                {section.hasContactBlock ? (
                  <div className="artly-legal-contact-box">
                    <strong className="artly-legal-contact-org">
                      ARTLYSOFT PRIVATE LIMITED
                    </strong>
                    <div className="artly-legal-contact-list">
                      <a
                        href="https://www.artlysoft.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="artly-legal-contact-item"
                      >
                        <Globe size={15} strokeWidth={2} aria-hidden="true" />
                        <span>Website: https://www.artlysoft.com</span>
                      </a>
                      <a
                        href="mailto:contactus@artlysoft.com"
                        className="artly-legal-contact-item"
                      >
                        <Mail size={15} strokeWidth={2} aria-hidden="true" />
                        <span>Email: contactus@artlysoft.com</span>
                      </a>
                      <div className="artly-legal-contact-item">
                        <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                        <span>Location: Bengaluru, Karnataka, India</span>
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            ))}

            <div className="artly-legal-footer-links">
              <Link to="/terms-and-conditions" className="artly-legal-link-btn">
                Read Terms &amp; Conditions
              </Link>
              <Link to="/contact/enquiry" className="artly-legal-link-secondary">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
