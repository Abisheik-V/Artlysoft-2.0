import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import { ArrowRight } from "lucide-react";
import EnterpriseHero from "./EnterpriseHero";
import { HoverEffect } from "./HoverEffect";
import { CardSticky, ContainerScroll } from "./CardsStack";

export default function SolutionPageLayout({
  hero,
  solutionsHeader,
  solutions,
  processHeader,
  processSteps,
  whyChooseHeader,
  whyChooseItems,
  closingStatement,
  ids = {},
}) {
  const {
    solutionsHeadingId = "solutions-heading",
    processHeadingId = "process-heading",
    whyHeadingId = "why-heading",
    closingHeadingId = "closing-heading",
  } = ids;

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
    <main className="artly-enterprise-main">
      <EnterpriseHero {...hero} />

      <section
        className="artly-esol-section"
        aria-labelledby={solutionsHeadingId}
      >
        <div className="artly-esol-inner">
          <div className="artly-esol-header" data-aos="fade-up">
            <span className="artly-esol-eyebrow">
              {solutionsHeader.eyebrow}
            </span>
            <h2 id={solutionsHeadingId} className="artly-esol-title">
              {solutionsHeader.title}
            </h2>
            <p className="artly-esol-subtitle">{solutionsHeader.subtitle}</p>
          </div>

          <div data-aos="fade-up" data-aos-delay="100">
            <HoverEffect
              items={solutions}
              className="artly-esol-hover-grid"
            />
          </div>
        </div>
      </section>

      <section
        className="artly-eproc-section"
        aria-labelledby={processHeadingId}
      >
        <div className="artly-eproc-inner artly-web-stack-grid">
          <div className="artly-web-stack-sticky">
            <div data-aos="fade-up">
              <span className="artly-web-section-eyebrow">
                {processHeader.eyebrow}
              </span>
              <h2 id={processHeadingId} className="artly-web-stack-title">
                {processHeader.titleLead}{" "}
                <span className="artly-web-stack-accent">
                  {processHeader.titleAccent}
                </span>
              </h2>
              <p className="artly-web-stack-lead artly-eproc-lead">
                {processHeader.description}
              </p>
              <div
                className="artly-web-stack-cta"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <Link
                  to={closingStatement.ctaHref}
                  className="artly-web-stack-btn"
                >
                  <span>{closingStatement.ctaLabel}</span>
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <ContainerScroll className="artly-web-stack-scroll">
            {processSteps.map((step, idx) => {
              const Icon = step.Icon;
              return (
                <CardSticky
                  key={step.id}
                  index={idx}
                  baseTop={92}
                  incrementY={16}
                  incrementZ={10}
                  className="artly-web-solution-card artly-eproc-card"
                >
                  <div
                    data-aos="fade-up"
                    data-aos-delay={Math.min(idx * 60, 180)}
                  >
                    <div className="artly-web-solution-head">
                      <span className="artly-eproc-step-badge">
                        <Icon size={14} strokeWidth={2} aria-hidden="true" />
                        <span>{step.tag}</span>
                      </span>
                    </div>
                    <h3 className="artly-web-solution-title">{step.title}</h3>
                    <p className="artly-web-solution-desc">
                      {step.description}
                    </p>
                    <ul className="artly-web-solution-points">
                      {step.points.map((point) => (
                        <li key={point}>
                          <i
                            className="bi bi-check-circle-fill"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardSticky>
              );
            })}
          </ContainerScroll>
        </div>
      </section>

      <section className="artly-ewhy-section" aria-labelledby={whyHeadingId}>
        <div className="artly-ewhy-inner">
          <div className="artly-ewhy-header" data-aos="fade-up">
            <span className="artly-ewhy-eyebrow">
              {whyChooseHeader.eyebrow}
            </span>
            <h2 id={whyHeadingId} className="artly-ewhy-title">
              {whyChooseHeader.title}
            </h2>
            <p className="artly-ewhy-subtitle">{whyChooseHeader.subtitle}</p>
          </div>

          <div className="artly-ewhy-grid">
            {whyChooseItems.map(({ id, tag, title, description, Icon }, idx) => (
              <article
                key={id}
                className="artly-ewhy-card"
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
              >
                <div className="artly-ewhy-card-top">
                  <span className="artly-ewhy-card-tag">{tag}</span>
                  <span className="artly-ewhy-card-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                </div>
                <h3 className="artly-ewhy-card-title">{title}</h3>
                <p className="artly-ewhy-card-desc">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="artly-eclose-section"
        aria-labelledby={closingHeadingId}
      >
        <div className="artly-eclose-card" data-aos="fade-up">
          <div className="artly-eclose-copy">
            <h2 id={closingHeadingId} className="artly-eclose-title">
              {closingStatement.title}
            </h2>
            <p className="artly-eclose-desc">{closingStatement.description}</p>
          </div>
          <Link to={closingStatement.ctaHref} className="artly-eclose-btn">
            <span>{closingStatement.ctaLabel}</span>
            <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
