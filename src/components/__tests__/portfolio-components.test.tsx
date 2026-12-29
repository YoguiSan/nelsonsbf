import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, jest } from "@jest/globals";
import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { ContactLinks } from "@/components/contact-links";
import { ContactSection } from "@/components/contact-section";
import { Experience } from "@/components/experience";
import { Identity } from "@/components/identity";
import { LanguageSwitch } from "@/components/language-switch";
import { SectionHeading } from "@/components/section-heading";
import { SectionNavigation } from "@/components/section-navigation";
import { SelectedWork } from "@/components/selected-work";
import { TagList } from "@/components/tag-list";
import { VariantSelector } from "@/components/variant-selector";
import { portfolioCopies } from "@/content/portfolio-copy";
import profile from "@/content/portfolio-profile.json";

jest.mock("ethyl-ui", () => ({}));

const copy = portfolioCopies.en;

describe("portfolio components", () => {
  it("renders a semantic section heading", () => {
    render(
      <SectionHeading eyebrow="Work" heading="Selected projects" id="work" />,
    );

    expect(screen.getByText("Work")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Selected projects" }),
    ).toHaveAttribute("id", "work");
  });

  it("renders navigation links with their supplied destinations", () => {
    render(<SectionNavigation label="Sections" links={copy.navigation.links} />);

    const navigation = screen.getByRole("navigation", { name: "Sections" });
    for (const link of copy.navigation.links) {
      expect(
        within(navigation).getByRole("link", { name: link.label }),
      ).toHaveAttribute("href", link.href);
    }
  });

  it("renders tags as a labeled list", () => {
    const items = ["React", "TypeScript"];
    render(<TagList label="Stack" items={items} />);

    const label = screen.getByText("Stack");
    const list = label.parentElement?.querySelector("ul");
    if (!(list instanceof HTMLElement)) {
      throw new Error("Expected the tag list to render a list element.");
    }
    for (const item of items) {
      expect(within(list).getByText(item)).toBeInTheDocument();
    }
  });

  it("renders the identity and professional links from the selected copy", () => {
    render(<Identity copy={copy} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: profile.name,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(copy.hero.positioning)).toBeInTheDocument();
    const professionalLinks = screen.getByRole("banner");
    expect(
      within(professionalLinks).getByRole("link", {
        name: copy.hero.downloadEn,
      }),
    ).toHaveAttribute("href", profile.cv.en);
    expect(
      within(professionalLinks).getByRole("link", {
        name: copy.hero.downloadPt,
      }),
    ).toHaveAttribute("href", profile.cv["pt-BR"]);
    expect(
      within(professionalLinks).getByRole("link", { name: "LinkedIn" }),
    ).toHaveAttribute("href", profile.linkedIn);
  });

  it("renders profile contact links with the correct protocols and destinations", () => {
    render(<ContactLinks />);

    expect(screen.getByRole("link", { name: profile.email })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`,
    );
    expect(screen.getByRole("link", { name: profile.phone })).toHaveAttribute(
      "href",
      profile.phoneHref,
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      profile.linkedIn,
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      profile.github,
    );
    expect(
      screen.getByRole("link", { name: profile.websiteLabel }),
    ).toHaveAttribute("href", profile.website);
  });

  it("changes language only for an ordinary language-link click", () => {
    const onLanguageChange = jest.fn();
    render(
      <LanguageSwitch
        currentLanguage="pt-BR"
        labels={portfolioCopies["pt-BR"]}
        onLanguageChange={onLanguageChange}
      />,
    );

    const englishLink = screen.getByRole("link", { name: "EN" });
    expect(englishLink).toHaveAttribute("href", "/en/");
    expect(englishLink).toHaveAttribute("lang", "en");
    fireEvent.click(englishLink, { ctrlKey: true });
    expect(onLanguageChange).not.toHaveBeenCalled();

    fireEvent.click(englishLink);
    expect(onLanguageChange).toHaveBeenCalledTimes(1);
    expect(onLanguageChange).toHaveBeenCalledWith("en");
    expect(screen.getByText("PT")).toHaveAttribute("aria-current", "page");
  });

  it("reports valid layout changes and renders localized variant names", () => {
    const onChange = jest.fn();
    render(
      <VariantSelector
        label="Layout variants"
        language="en"
        onChange={onChange}
        value="a"
      />,
    );

    const selector = screen.getByRole("combobox", {
      name: "Layout variants",
    });
    expect(
      within(selector).getByRole("option", { name: "C · Sticky identity" }),
    ).toHaveAttribute("value", "c");
    fireEvent.change(selector, { target: { value: "c" } });
    expect(onChange).toHaveBeenCalledWith("c");

    onChange.mockClear();
    fireEvent.change(selector, { target: { value: "invalid" } });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("renders all selected-work details and technology tags", () => {
    render(<SelectedWork copy={copy} variant="b" />);

    for (const portfolioCase of copy.cases) {
      const heading = screen.getByRole("heading", {
        level: 3,
        name: portfolioCase.title,
      });
      const article = heading.closest("article");
      if (!(article instanceof HTMLElement)) {
        throw new Error(`Expected ${portfolioCase.title} to render in an article.`);
      }
      expect(article).toHaveTextContent(portfolioCase.client);
      expect(article).toHaveTextContent(portfolioCase.challenge);
      expect(article).toHaveTextContent(portfolioCase.role);
      expect(article).toHaveTextContent(portfolioCase.delivered);
      for (const technology of portfolioCase.stack) {
        expect(within(article).getByText(technology)).toBeInTheDocument();
      }
    }
    expect(document.querySelector("eui-grid")).toHaveAttribute("columns", "2");
  });

  it("renders experience entries, their detail blocks, and earlier work", () => {
    render(<Experience copy={copy} />);

    for (const entry of copy.experience.entries) {
      expect(
        screen.getByRole("heading", { level: 3, name: entry.company }),
      ).toBeInTheDocument();
      expect(screen.getByText(entry.meta)).toBeInTheDocument();
      if (entry.summary) {
        expect(screen.getByText(entry.summary)).toBeInTheDocument();
      }
      for (const block of entry.blocks ?? []) {
        expect(
          screen.getByRole("heading", { level: 4, name: block.heading }),
        ).toBeInTheDocument();
        for (const bullet of block.bullets) {
          expect(screen.getByText(bullet)).toBeInTheDocument();
        }
      }
    }
    expect(screen.getByText(copy.experience.earlier)).toBeInTheDocument();
  });

  it("renders every capability and its related-work links", () => {
    render(<Capabilities copy={copy} />);

    for (const group of copy.capabilities.groups) {
      expect(
        screen.getByRole("heading", { level: 3, name: group.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(group.description)).toBeInTheDocument();
      for (const link of group.relatedWork ?? []) {
        expect(
          screen
            .getAllByRole("link", { name: link.label })
            .some((element) => element.getAttribute("href") === link.href),
        ).toBe(true);
      }
    }
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: copy.personalProject.title,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(copy.personalProject.description)).toBeInTheDocument();
  });

  it("renders the about copy and education", () => {
    render(<About copy={copy} />);

    expect(screen.getByText(copy.about.description)).toBeInTheDocument();
    expect(screen.getByText(copy.about.education)).toBeInTheDocument();
  });

  it("renders contact methods and downloadable CV links", () => {
    render(<ContactSection copy={copy} />);

    expect(
      screen.getByRole("heading", { level: 2, name: copy.contact.heading }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: profile.email })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`,
    );
    expect(screen.getByRole("link", { name: profile.phone })).toHaveAttribute(
      "href",
      profile.phoneHref,
    );
    for (const [label, href] of [
      [copy.hero.downloadEn, profile.cv.en],
      [copy.hero.downloadPt, profile.cv["pt-BR"]],
    ]) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("download");
    }
  });
});
