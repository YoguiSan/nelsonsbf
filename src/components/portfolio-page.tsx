"use client";

import { EthylUiRegistry } from "@/app/ethyl-ui-registry";
import { useLanguage } from "@/app/language-context";
import { portfolioCopies } from "@/content/portfolio-copy";
import type { SupportedLanguage } from "@/content/locales";
import { useEffect, useState } from "react";

const portfolioVariants = ["a", "b", "c"] as const;
export type PortfolioVariant = (typeof portfolioVariants)[number];
type PortfolioCopy = (typeof portfolioCopies)[SupportedLanguage];

const variantNames: Record<SupportedLanguage, Record<PortfolioVariant, string>> = {
  en: {
    a: "A · Editorial light",
    b: "B · Dark technical",
    c: "C · Sticky identity",
  },
  "pt-BR": {
    a: "A · Editorial claro",
    b: "B · Técnico escuro",
    c: "C · Identidade fixa",
  },
};

const contact = {
  email: "nelsonsbf@outlook.com",
  phone: "+55 11 97752-7574",
  phoneHref: "tel:+5511977527574",
  linkedIn: "https://www.linkedin.com/in/nelson-salles-de-barros-filho-b53a7a41",
  github: "https://github.com/YoguiSan",
  website: "https://nelsonsbf.surge.sh",
};

const cvPaths = {
  en: "/cv/Nelson-Salles-de-Barros-Filho-CV-EN.pdf",
  "pt-BR": "/cv/Nelson-Salles-de-Barros-Filho-CV-PT.pdf",
};

export function PortfolioPage() {
  const { language, setLanguage } = useLanguage();
  const [variant, setVariant] = useState<PortfolioVariant>("a");

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const randomIndex = Math.floor(Math.random() * portfolioVariants.length);
      setVariant(portfolioVariants[randomIndex]);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const currentLanguage: SupportedLanguage =
    language === "en" ? "en" : "pt-BR";
  const copy = portfolioCopies[currentLanguage];
  const variantLabels = variantNames[currentLanguage];
  const variantNavigationLabel =
    currentLanguage === "en" ? "Layout variants" : "Variações de layout";
  const links = copy.navigation.links;

  return (
    <div className={`portfolio-layout portfolio-layout--${variant}`} data-variant={variant}>
      <a className="portfolio-layout__skip-link" href="#portfolio-main">
        {currentLanguage === "en" ? "Skip to content" : "Pular para o conteúdo"}
      </a>

      <div className="portfolio-layout__identity">
        <Identity copy={copy} />
        {variant === "c" && (
          <aside className="portfolio-layout__sidebar">
            <ContactLinks />
            <SectionNavigation links={links} label={copy.navigation.label} />
            <VariantSelector
              label={variantNavigationLabel}
              variant={variant}
              onChange={setVariant}
              labels={variantLabels}
            />
            <LanguageSwitch
              currentLanguage={currentLanguage}
              onLanguageChange={setLanguage}
              labels={copy}
            />
          </aside>
        )}
      </div>

      <div className="portfolio-layout__content">
        {variant !== "c" && (
          <div className="portfolio-layout__top-controls">
            <SectionNavigation links={links} label={copy.navigation.label} />
            <div className="portfolio-layout__switches">
              <VariantSelector
                label={variantNavigationLabel}
                variant={variant}
                onChange={setVariant}
                labels={variantLabels}
              />
              <LanguageSwitch
                currentLanguage={currentLanguage}
                onLanguageChange={setLanguage}
                labels={copy}
              />
            </div>
          </div>
        )}

        <main className="portfolio-layout__main" id="portfolio-main">
          <SelectedWork copy={copy} variant={variant} />
          <Experience copy={copy} />
          <Capabilities copy={copy} />
          <About copy={copy} />
          <ContactSection copy={copy} />
        </main>

        <footer className="portfolio-layout__footer">
          <a href="#portfolio-main">
            {currentLanguage === "en" ? "Back to top" : "Voltar ao topo"}
          </a>
        </footer>
      </div>

      <EthylUiRegistry />
    </div>
  );
}

function Identity({
  copy,
}: {
  copy: PortfolioCopy;
}) {
  return (
    <header className="identity">
      <div className="identity__text">
        <p className="portfolio-layout__eyebrow">{copy.hero.eyebrow}</p>
        <h1>Nelson Salles de Barros Filho</h1>
        <p className="identity__role">
          {copy.hero.role} <span>{copy.hero.focus}</span>
        </p>
        <p className="identity__positioning">{copy.hero.positioning}</p>
        <p className="identity__details">{copy.hero.details}</p>
        <p className="identity__availability">{copy.hero.availability}</p>
        <nav
          className="portfolio-layout__hero-actions"
          aria-label={copy.hero.professionalLinks}
        >
          <a download href={cvPaths.en}>
            {copy.hero.downloadEn}
          </a>
          <a download href={cvPaths["pt-BR"]}>
            {copy.hero.downloadPt}
          </a>
          <a href={contact.linkedIn}>LinkedIn</a>
          <a href={contact.github}>GitHub</a>
          <a href={`mailto:${contact.email}`}>{copy.hero.contact}</a>
        </nav>
      </div>
      <div className="identity__photo">
        <eui-figure src="/portfolio-photo-placeholder.svg" alt="" />
        <p>{copy.hero.photoPlaceholder}</p>
      </div>
    </header>
  );
}

function SectionNavigation({
  links,
  label,
}: {
  links: { href: string; label: string }[];
  label: string;
}) {
  return (
    <nav className="portfolio-layout__section-nav" aria-label={label}>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function VariantSelector({
  variant,
  labels,
  label,
  onChange,
}: {
  variant: PortfolioVariant;
  labels: Record<PortfolioVariant, string>;
  label: string;
  onChange: (variant: PortfolioVariant) => void;
}) {
  return (
    <label className="portfolio-layout__variant-selector">
      {label}
      <select
        onChange={(event) => {
          const value = event.currentTarget.value;
          const nextVariant = portfolioVariants.find(
            (candidate) => candidate === value,
          );
          if (nextVariant) {
            onChange(nextVariant);
          }
        }}
        value={variant}
      >
        {portfolioVariants.map((item) => (
          <option key={item} value={item}>
            {labels[item]}
          </option>
        ))}
      </select>
    </label>
  );
}

function LanguageSwitch({
  currentLanguage,
  onLanguageChange,
  labels,
}: {
  currentLanguage: SupportedLanguage;
  onLanguageChange: (language: SupportedLanguage) => void;
  labels: PortfolioCopy;
}) {
  return (
    <nav
      className="portfolio-layout__language-switch"
      aria-label={labels.language.navLabel}
    >
      {(["en", "pt-BR"] as const).map((language) =>
        language === currentLanguage ? (
          <span aria-current="page" key={language}>
            {portfolioCopies[language].language.current}
          </span>
        ) : (
          <a
            href={language === "en" ? "/en/" : "/"}
            key={language}
            lang={language}
            onClick={(event) => {
              if (
                event.button === 0 &&
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                onLanguageChange(language);
              }
            }}
          >
            {portfolioCopies[language].language.current}
          </a>
        ),
      )}
    </nav>
  );
}

function ContactLinks() {
  return (
    <address className="portfolio-layout__contact-links">
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      <a href={contact.phoneHref}>{contact.phone}</a>
      <a href={contact.linkedIn}>LinkedIn</a>
      <a href={contact.github}>GitHub</a>
      <a href={contact.website}>nelsonsbf.surge.sh</a>
    </address>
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
    <div className="portfolio-layout__section-heading">
      <p className="portfolio-layout__eyebrow">{eyebrow}</p>
      <h2 id={id}>{heading}</h2>
    </div>
  );
}

function SelectedWork({
  copy,
  variant,
}: {
  copy: PortfolioCopy;
  variant: PortfolioVariant;
}) {
  return (
    <section
      aria-labelledby="selected-work-heading"
      className="portfolio-layout__section portfolio-layout__selected-work"
      id="selected-work"
    >
      <SectionHeading
        eyebrow={copy.selectedWork.eyebrow}
        heading={copy.selectedWork.heading}
        id="selected-work-heading"
      />
      <eui-grid
        className="portfolio-layout__case-grid"
        columns={variant === "a" ? "1" : "2"}
        container
        gap="1rem"
      >
        {copy.cases.map((portfolioCase) => (
          <article className="portfolio-layout__case" id={portfolioCase.id} key={portfolioCase.id}>
            <eui-card>
              <div className="portfolio-layout__case-content">
                <p className="portfolio-layout__case-client">{portfolioCase.client}</p>
                <h3>{portfolioCase.title}</h3>
                <dl>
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
                <TagList label={copy.selectedWork.stack} items={portfolioCase.stack} />
              </div>
            </eui-card>
          </article>
        ))}
      </eui-grid>
    </section>
  );
}

function TagList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="portfolio-layout__tag-list">
      <span>{label}</span>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Experience({
  copy,
}: {
  copy: PortfolioCopy;
}) {
  return (
    <section
      aria-labelledby="experience-heading"
      className="portfolio-layout__section"
      id="experience"
    >
      <SectionHeading
        eyebrow={copy.experience.eyebrow}
        heading={copy.experience.heading}
        id="experience-heading"
      />
      <ol className="portfolio-layout__timeline">
        {copy.experience.entries.map((entry) => (
          <li key={entry.company}>
            <h3>{entry.company}</h3>
            <p className="portfolio-layout__timeline-meta">{entry.meta}</p>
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
      <p className="portfolio-layout__earlier-experience">
        <strong>{copy.experience.earlierLabel}</strong>{" "}
        {copy.experience.earlier}
      </p>
    </section>
  );
}

function Capabilities({
  copy,
}: {
  copy: PortfolioCopy;
}) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="portfolio-layout__section"
      id="capabilities"
    >
      <SectionHeading
        eyebrow={copy.capabilities.eyebrow}
        heading={copy.capabilities.heading}
        id="capabilities-heading"
      />
      <ul className="portfolio-layout__capability-list">
        {copy.capabilities.groups.map((group) => (
          <li key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            {group.relatedWork && (
              <p className="portfolio-layout__related-work">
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
      <article className="portfolio-layout__personal-project" id="personal-chatbot">
        <p className="portfolio-layout__eyebrow">{copy.personalProject.eyebrow}</p>
        <h3>{copy.personalProject.title}</h3>
        <p>{copy.personalProject.description}</p>
        <TagList
          label={copy.personalProject.tools}
          items={copy.personalProject.stack}
        />
      </article>
    </section>
  );
}

function About({
  copy,
}: {
  copy: PortfolioCopy;
}) {
  return (
    <section
      aria-labelledby="about-heading"
      className="portfolio-layout__section"
      id="about"
    >
      <SectionHeading
        eyebrow={copy.about.eyebrow}
        heading={copy.about.heading}
        id="about-heading"
      />
      <p className="portfolio-layout__about-copy">{copy.about.description}</p>
      <p className="portfolio-layout__education">{copy.about.education}</p>
    </section>
  );
}

function ContactSection({
  copy,
}: {
  copy: PortfolioCopy;
}) {
  return (
    <section
      aria-labelledby="contact-heading"
      className="portfolio-layout__section"
      id="contact"
    >
      <SectionHeading
        eyebrow={copy.contact.eyebrow}
        heading={copy.contact.heading}
        id="contact-heading"
      />
      <eui-button
        color="var(--portfolio-accent)"
        font-color="var(--portfolio-button-text)"
        label={copy.hero.contact}
        onClick={() => {
          window.location.href = `mailto:${contact.email}`;
        }}
        type="button"
        variant="primary"
      >
        {copy.hero.contact}
      </eui-button>
      <ul className="portfolio-layout__contact-list">
        <li>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        <li>
          <a href={contact.phoneHref}>{contact.phone}</a>
        </li>
        <li>
          <a href={contact.linkedIn}>LinkedIn</a>
        </li>
        <li>
          <a href={contact.github}>GitHub</a>
        </li>
        <li>
          <a href={contact.website}>nelsonsbf.surge.sh</a>
        </li>
        <li>
          <a download href={cvPaths.en}>
            {copy.hero.downloadEn}
          </a>
        </li>
        <li>
          <a download href={cvPaths["pt-BR"]}>
            {copy.hero.downloadPt}
          </a>
        </li>
      </ul>
    </section>
  );
}
