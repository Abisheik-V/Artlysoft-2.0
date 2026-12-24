import { Link } from "react-router-dom";
import { FileCheck2, Globe, Mail, MapPin } from "lucide-react";

const TERMS_SECTIONS = [
  {
    id: "introduction",
    title: "1. Introduction",
    paragraphs: [
      'Welcome to the official website of Artlysoft Private Limited ("Artlysoft", "we", "our", or "us").',
      "These Terms & Conditions govern your access to and use of our website, https://www.artlysoft.com, and the information and services made available through it.",
      "By accessing or using this website, you agree to comply with these Terms & Conditions. If you do not agree with these terms, please discontinue using our website.",
    ],
  },
  {
    id: "about-artlysoft",
    title: "2. About Artlysoft",
    paragraphs: [
      "Artlysoft Private Limited is a technology company providing software development, IT consulting, technology solutions and related professional services.",
      "Our website provides information about our company, capabilities, services, products, business activities and opportunities for collaboration.",
      "The information provided on this website is intended for general informational and business purposes.",
    ],
  },
  {
    id: "website-usage",
    title: "3. Website Usage",
    paragraphs: [
      "You agree to use our website only for lawful purposes and in a manner that does not violate applicable laws or the rights of others.",
      "You must not:",
    ],
    bullets: [
      "Use the website for fraudulent, illegal or unauthorized activities.",
      "Attempt to gain unauthorized access to our website, servers or systems.",
      "Introduce malicious software, viruses or harmful code.",
      "Interfere with website functionality or security.",
      "Copy, reproduce or distribute website content without authorization.",
      "Use our website to transmit misleading, abusive or harmful information.",
      "Attempt to disrupt the website or its services.",
    ],
    closingParagraphs: [
      "Artlysoft reserves the right to restrict or suspend access where misuse or violations of these terms are identified.",
    ],
  },
  {
    id: "services-business-info",
    title: "4. Services and Business Information",
    paragraphs: [
      "Artlysoft provides information about its software development, IT consulting and technology-related services through this website.",
      "The descriptions of services, capabilities, technologies and solutions are provided for general information.",
      "Actual service scope, pricing, delivery schedules, technical requirements and responsibilities will be determined through separate discussions, proposals, quotations or written agreements between Artlysoft and the relevant customer.",
      "Nothing on this website should be interpreted as a guaranteed offer of services or a binding commitment to undertake a particular project.",
    ],
  },
  {
    id: "intellectual-property",
    title: "5. Intellectual Property Rights",
    paragraphs: [
      "All website content, including but not limited to:",
    ],
    bullets: [
      "Company logos and branding.",
      "Text, descriptions and written materials.",
      "Graphics, illustrations and images.",
      "Website design and layout.",
      "Software-related materials.",
      "Videos and other digital content.",
    ],
    closingParagraphs: [
      "is owned by Artlysoft Private Limited or used under appropriate authorization, unless otherwise stated.",
      "You may not reproduce, modify, distribute, publish, commercially exploit or otherwise use our intellectual property without prior written permission.",
      "Unauthorized use of our intellectual property may result in appropriate legal action.",
    ],
  },
  {
    id: "user-submissions",
    title: "6. User Submissions and Enquiries",
    paragraphs: [
      "Our website may provide forms and communication channels for business enquiries, project discussions, partnership opportunities and other communications.",
      "When submitting information through our website, you agree that:",
    ],
    bullets: [
      "The information provided is accurate to the best of your knowledge.",
      "You have the authority to submit the information.",
      "Your submission does not violate the rights of any third party.",
      "You will not submit unlawful, misleading or harmful content.",
    ],
    closingParagraphs: [
      "Artlysoft reserves the right to decline or disregard inappropriate, fraudulent or irrelevant submissions.",
      "Submitting an enquiry does not automatically create a business relationship, partnership or contractual obligation.",
    ],
  },
  {
    id: "confidentiality",
    title: "7. Confidentiality",
    paragraphs: [
      "Information shared through general website enquiry forms or public communication channels should not automatically be considered confidential.",
      "If you intend to share confidential business information, proprietary materials or sensitive project details, please contact our team to establish an appropriate confidentiality arrangement before disclosure.",
      "Confidentiality obligations between Artlysoft and its customers or partners may be governed by separate Non-Disclosure Agreements (NDAs) or written contracts.",
    ],
  },
  {
    id: "third-party-links",
    title: "8. Third-Party Links and Services",
    paragraphs: [
      "Our website may contain links to external websites, platforms or third-party services for informational convenience.",
      "These external websites are operated independently and may have their own terms, policies and practices.",
      "Artlysoft does not control or guarantee the accuracy, availability, security or content of third-party websites.",
      "Accessing external websites through links on our website is at your own discretion and risk.",
    ],
  },
  {
    id: "availability-maintenance",
    title: "9. Website Availability and Maintenance",
    paragraphs: [
      "We aim to maintain a reliable and accessible website.",
      "However, we do not guarantee that our website will always be available, uninterrupted, error-free or free from technical issues.",
      "We may temporarily suspend, modify, update or discontinue certain website features or content for maintenance, security, technical or operational reasons.",
      "We are not responsible for interruptions caused by circumstances beyond our reasonable control.",
    ],
  },
  {
    id: "disclaimer-warranties",
    title: "10. Disclaimer of Warranties",
    paragraphs: [
      'The website and its content are provided on an "as is" and "as available" basis.',
      "While we make reasonable efforts to maintain accurate and updated information, Artlysoft does not guarantee that all website content will always be complete, accurate, current or free from errors.",
      "Information published on this website should not be considered a substitute for specific professional, technical, financial or legal advice.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "11. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Artlysoft Private Limited shall not be liable for indirect, incidental, special or consequential damages arising from or relating to:",
    ],
    bullets: [
      "The use or inability to use our website.",
      "Reliance on website information.",
      "Temporary website interruptions or technical errors.",
      "Unauthorized access to information caused by circumstances beyond our reasonable control.",
      "Third-party websites, services or content.",
    ],
    closingParagraphs: [
      "Nothing in these Terms & Conditions excludes or limits liability where such exclusion or limitation is prohibited by applicable law.",
    ],
  },
  {
    id: "indemnification",
    title: "12. Indemnification",
    paragraphs: [
      "You agree to indemnify and hold Artlysoft Private Limited, its directors, employees and authorized representatives harmless from claims, liabilities, damages and reasonable expenses arising from your unlawful use of the website, violation of these Terms & Conditions or infringement of third-party rights.",
      "This provision applies to the extent permitted by applicable law.",
    ],
  },
  {
    id: "privacy-data-protection",
    title: "13. Privacy and Data Protection",
    paragraphs: [
      "Your use of our website is also subject to our Privacy Policy.",
      "Our Privacy Policy explains how we collect, use, store and protect personal information.",
      "By using our website, you acknowledge that you have had the opportunity to review our Privacy Policy.",
    ],
    hasPrivacyLink: true,
  },
  {
    id: "changes-to-terms",
    title: "14. Changes to These Terms & Conditions",
    paragraphs: [
      "Artlysoft Private Limited reserves the right to modify, update or revise these Terms & Conditions at any time to reflect changes in our website, business operations, services or applicable legal requirements.",
      'Updated terms will be published on this page along with a revised "Last Updated" date.',
      "Your continued use of the website after changes are published will be subject to the revised terms, to the extent permitted by applicable law.",
      "We encourage visitors to review this page periodically.",
    ],
  },
  {
    id: "governing-law",
    title: "15. Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India.",
      "Subject to applicable law, courts of competent jurisdiction in Bengaluru, Karnataka, India, shall have jurisdiction over disputes arising from or relating to these Terms & Conditions.",
    ],
  },
  {
    id: "termination",
    title: "16. Termination or Restriction of Access",
    paragraphs: [
      "Artlysoft reserves the right to restrict, suspend or terminate access to its website or certain features if a user violates these Terms & Conditions, engages in unauthorized activities or creates a security or operational risk.",
      "Such action may be taken where reasonably necessary and subject to applicable legal requirements.",
    ],
  },
  {
    id: "contact-information",
    title: "17. Contact Information",
    paragraphs: [
      "If you have any questions, concerns or requests regarding these Terms & Conditions, please contact us.",
    ],
    hasContactBlock: true,
  },
];

export default function TermsOfService() {
  return (
    <main className="artly-legal-main">
      <section
        className="artly-legal-section"
        aria-labelledby="terms-conditions-title"
      >
        <div className="artly-legal-container">
          <header className="artly-legal-header" data-aos="fade-up">
            <span className="artly-legal-eyebrow">
              <FileCheck2 size={14} strokeWidth={2} aria-hidden="true" />
              <span>LEGAL &amp; GOVERNANCE</span>
            </span>
            <h1 id="terms-conditions-title" className="artly-legal-title">
              Terms &amp; Conditions
            </h1>
            <p className="artly-legal-meta">
              Artlysoft Private Limited &middot; Last Updated: December 24, 2026
            </p>
            <p className="artly-legal-intro">
              These Terms &amp; Conditions govern your access to and use of the
              official Artlysoft Private Limited website and services.
            </p>
          </header>

          <div className="artly-legal-card" data-aos="fade-up" data-aos-delay="80">
            {TERMS_SECTIONS.map((section) => (
              <article key={section.id} className="artly-legal-article">
                <h2 className="artly-legal-heading">{section.title}</h2>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="artly-legal-paragraph">
                    {paragraph}
                  </p>
                ))}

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

                {section.hasPrivacyLink ? (
                  <p className="artly-legal-paragraph">
                    Privacy Policy:{" "}
                    <Link to="/privacy-policy" className="artly-legal-inline-link">
                      https://www.artlysoft.com/privacy-policy
                    </Link>
                  </p>
                ) : null}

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
                        <span>Location: Bengaluru, Karnataka, India.</span>
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            ))}

            <div className="artly-legal-footer-links">
              <Link to="/privacy-policy" className="artly-legal-link-btn">
                Read Privacy Policy
              </Link>
              <Link
                to="/contact/business-contact"
                className="artly-legal-link-secondary"
              >
                Business Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
