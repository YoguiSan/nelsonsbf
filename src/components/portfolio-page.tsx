"use client";

import { EthylUiRegistry } from "@/app/ethyl-ui-registry";
import { useLanguage } from "@/app/language-context";
import {
  defaultLanguage,
  getLanguagePath,
  supportedLanguages,
} from "@/content/locales";
import { portfolioCopies } from "@/content/portfolio-copy";

const englishCvPath = "/cv/Nelson-Salles-de-Barros-Filho-CV-EN.pdf";
const portugueseCvPath = "/cv/Nelson-Salles-de-Barros-Filho-CV-PT.pdf";
const linkedInUrl =
  "https://www.linkedin.com/in/nelson-salles-de-barros-filho-b53a7a41";

export function PortfolioPage() {
  const { language, setLanguage } = useLanguage();
  const currentLanguage = language ?? defaultLanguage;
  const copy = portfolioCopies[currentLanguage];

  return (
    <main className="portfolio" id="top">
      <header className="hero">
        <div className="hero__copy">
          <nav className="language-switch" aria-label={copy.language.navLabel}>
            {supportedLanguages.map((supportedLanguage) => {
              const label =
                portfolioCopies[supportedLanguage].language.current;

              if (supportedLanguage === currentLanguage) {
                return (
                  <span aria-current="page" key={supportedLanguage}>
                    {label}
                  </span>
                );
              }

              return (
                <a
                  href={getLanguagePath(supportedLanguage)}
                  key={supportedLanguage}
                  lang={supportedLanguage}
                  onClick={(event) => {
                    if (
                      event.button === 0 &&
                      !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey
                    ) {
                      setLanguage(supportedLanguage);
                    }
                  }}
                >
                  {label}
                </a>
              );
            })}
          </nav>
          <p className="eyebrow">{copy.hero.eyebrow}</p>
          <h1>Nelson Salles de Barros Filho</h1>
          <p className="role">
            {copy.hero.role} <span>{copy.hero.focus}</span>
          </p>
          <p className="positioning">{copy.hero.positioning}</p>
          <p className="hero__details">{copy.hero.details}</p>
          <p className="availability">{copy.hero.availability}</p>
          <nav
            className="actions"
            aria-label={copy.hero.professionalLinks}
          >
            <a
              className="action action--primary"
              href={englishCvPath}
              download
            >
              {copy.hero.downloadEn}
            </a>
            <a className="action" href={portugueseCvPath} download>
              {copy.hero.downloadPt}
            </a>
            <a className="action" href={linkedInUrl}>
              LinkedIn
            </a>
            <a className="action" href="https://github.com/YoguiSan">
              GitHub
            </a>
            <a className="action" href="mailto:nelsonsbf@outlook.com">
              {copy.hero.contact}
            </a>
          </nav>
        </div>
        <figure
          className="portrait-placeholder"
          role="img"
          aria-label={copy.hero.photoPlaceholder}
        >
          <span>{copy.hero.photoPlaceholder}</span>
        </figure>
      </header>

      <nav className="section-nav" aria-label={copy.navigation.label}>
        {copy.navigation.links.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <section id="selected-work" aria-labelledby="selected-work-heading">
        <SectionHeading
          eyebrow={copy.selectedWork.eyebrow}
          heading={copy.selectedWork.heading}
          id="selected-work-heading"
        />
        <div className="case-list">
          {copy.cases.map((portfolioCase) => (
            <article
              className="case"
              id={portfolioCase.id}
              key={portfolioCase.id}
            >
              <eui-card>
                <div className="case__content">
                  <p className="case__client">{portfolioCase.client}</p>
                  <h3>{portfolioCase.title}</h3>
                  <dl className="case__details">
                    <div>
                      <dt>{copy.selectedWork.challenge}</dt>
                      <dd>{portfolioCase.challenge}</dd>
                    </div>
                    <div>
                      <dt>{copy.selectedWork.role}</dt>
                      <dd>{portfolioCase.role}</dd>
                    </div>
                    <div>
                      <dt>{copy.selectedWork.delivered}</dt>
                      <dd>{portfolioCase.delivered}</dd>
                    </div>
                  </dl>
                  <TagList
                    label={copy.selectedWork.stack}
                    items={portfolioCase.stack}
                  />
                </div>
              </eui-card>
            </article>
          ))}
        </div>

        <article className="personal-project" id="personal-chatbot">
          <p className="eyebrow">{copy.personalProject.eyebrow}</p>
          <h3>{copy.personalProject.title}</h3>
          <p>{copy.personalProject.description}</p>
          <TagList
            label={copy.personalProject.tools}
            items={copy.personalProject.stack}
          />
        </article>
      </section>

      <section id="experience" aria-labelledby="experience-heading">
        <SectionHeading
          eyebrow={copy.experience.eyebrow}
          heading={copy.experience.heading}
          id="experience-heading"
        />
        <ol className="timeline">
          {copy.experience.entries.map((entry) => (
            <li className="timeline__entry" key={entry.company}>
              <h3>{entry.company}</h3>
              <p className="timeline__meta">{entry.meta}</p>
              {entry.blocks?.map((block) => (
                <div key={block.heading}>
                  <h4>{block.heading}</h4>
                  <ul>
                    {block.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {entry.summary && <p>{entry.summary}</p>}
            </li>
          ))}
        </ol>
        <p className="earlier-experience">
          <strong>{copy.experience.earlierLabel}</strong>{" "}
          {copy.experience.earlier}
        </p>
      </section>

      <section id="capabilities" aria-labelledby="capabilities-heading">
        <SectionHeading
          eyebrow={copy.capabilities.eyebrow}
          heading={copy.capabilities.heading}
          id="capabilities-heading"
        />
        <ul className="capability-list">
          {copy.capabilities.groups.map((group) => (
            <li key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              {group.relatedWork && (
                <p className="related-work">
                  {copy.capabilities.relatedWorkLabel}:{" "}
                  {group.relatedWork.map((link, index) => (
                    <span key={link.href}>
                      {index > 0 && ", "}
                      <a href={link.href}>{link.label}</a>
                    </span>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="about" aria-labelledby="about-heading">
        <SectionHeading
          eyebrow={copy.about.eyebrow}
          heading={copy.about.heading}
          id="about-heading"
        />
        <p className="about-copy">{copy.about.description}</p>
        <p className="education">{copy.about.education}</p>
      </section>

      <section id="contact" aria-labelledby="contact-heading">
        <SectionHeading
          eyebrow={copy.contact.eyebrow}
          heading={copy.contact.heading}
          id="contact-heading"
        />
        <ul className="contact-list">
          <li>
            <a href="mailto:nelsonsbf@outlook.com">nelsonsbf@outlook.com</a>
          </li>
          <li>
            <a href={linkedInUrl}>LinkedIn</a>
          </li>
          <li>
            <a href="https://github.com/YoguiSan">GitHub</a>
          </li>
          <li>
            <a href={englishCvPath} download>
              {copy.hero.downloadEn}
            </a>
          </li>
          <li>
            <a href={portugueseCvPath} download>
              {copy.hero.downloadPt}
            </a>
          </li>
        </ul>
      </section>

      <footer className="site-footer">
        <a href="#top">{copy.footer}</a>
      </footer>

      <EthylUiRegistry />
    </main>
  );
}

function SectionHeading({
  eyebrow,
  heading,
  id,
}: {
  eyebrow: string;
  heading: string;
  id: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{heading}</h2>
    </div>
  );
}

function TagList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="tag-list">
      <span className="tag-list__label">{label}</span>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
