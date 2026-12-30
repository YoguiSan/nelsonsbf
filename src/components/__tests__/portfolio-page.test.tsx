import {
  act,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, jest } from "@jest/globals";
import { LanguageProvider } from "@/app/language-context";
import { PortfolioPage } from "@/app/pages/portfolio-page";
import { getLanguagePath, supportedLanguages } from "@/content/locales";
import { portfolioCopies } from "@/content/portfolio-copy";
import type { Language } from "@/content/locales";

jest.mock("ethyl-ui", () => ({}));

function renderPortfolio(language: Language) {
  return render(
    <LanguageProvider initialLanguage={language}>
      <PortfolioPage />
    </LanguageProvider>,
  );
}

describe("PortfolioPage", () => {
  it("renders the default layout without a toast in the initial server markup", () => {
    window.history.replaceState({}, "", "/?RANDOM_LAYOUT=true");

    try {
      const markup = renderToString(
        <LanguageProvider initialLanguage="en">
          <PortfolioPage />
        </LanguageProvider>,
      );

      expect(markup).toContain('data-variant="a"');
      expect(markup).not.toContain("<eui-toast");
    } finally {
      window.history.replaceState({}, "", "/");
    }
  });

  it.each(["", "?RANDOM_LAYOUT=false", "?RANDOM_LAYOUT=1"])(
    "keeps the default layout when RANDOM_LAYOUT is not true (%s)",
    (search) => {
      window.history.replaceState({}, "", `/${search}`);
      const requestAnimationFrame = jest.spyOn(
        window,
        "requestAnimationFrame",
      );
      const random = jest.spyOn(Math, "random");

      try {
        const { container } = renderPortfolio("en");

        expect(container.querySelector("[data-portfolio-page]")).toHaveAttribute(
          "data-variant",
          "a",
        );
        expect(requestAnimationFrame).not.toHaveBeenCalled();
        expect(random).not.toHaveBeenCalled();
      } finally {
        requestAnimationFrame.mockRestore();
        random.mockRestore();
        window.history.replaceState({}, "", "/");
      }
    },
  );

  it("randomizes the client layout when RANDOM_LAYOUT=true", () => {
    window.history.replaceState({}, "", "/?RANDOM_LAYOUT=true");
    let runAnimationFrame: FrameRequestCallback | undefined;
    const animationFrame = jest
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((callback) => {
        runAnimationFrame = callback;
        return 1;
      });
    const random = jest.spyOn(Math, "random").mockReturnValue(0.99);

    try {
      const { container } = renderPortfolio("en");
      expect(container.querySelector("[data-portfolio-page]")).toHaveAttribute(
        "data-variant",
        "a",
      );
      expect(container.querySelector("eui-toast")).not.toBeInTheDocument();

      act(() => runAnimationFrame?.(0));

      expect(container.querySelector("[data-portfolio-page]")).toHaveAttribute(
        "data-variant",
        "c",
      );
      expect(container.querySelector("eui-toast")).toBeInTheDocument();
    } finally {
      animationFrame.mockRestore();
      random.mockRestore();
      window.history.replaceState({}, "", "/");
    }
  });

  it("switches between all layouts without changing the portfolio content", () => {
    const { container } = renderPortfolio("en");
    const selector = screen.getByRole("combobox", {
      name: "Try out other layout variations",
    });

    for (const variant of ["a", "b", "c"] as const) {
      fireEvent.change(selector, { target: { value: variant } });

      expect(container.querySelector("[data-portfolio-page]")).toHaveAttribute(
        "data-variant",
        variant,
      );
      expect(container.querySelector("eui-grid")).toHaveAttribute(
        "columns",
        variant === "a" ? "1" : "2",
      );
      expect(container.querySelectorAll("[data-portfolio-case]")).toHaveLength(
        4,
      );
    }

    expect(container.querySelector("#personal-chatbot")).not.toBeNull();
  });

  it.each(supportedLanguages)(
    "renders the %s portfolio and its localized content",
    (language) => {
      const copy = portfolioCopies[language];

      renderPortfolio(language);

      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Nelson Salles de Barros Filho",
        }),
      ).toBeInTheDocument();
      expect(screen.getByText(copy.hero.role)).toBeInTheDocument();
      expect(screen.getByText(copy.hero.focus)).toBeInTheDocument();
      expect(screen.getByText(copy.hero.positioning)).toBeInTheDocument();
      expect(screen.getByText(copy.hero.details)).toBeInTheDocument();
      expect(screen.getByText(copy.hero.availability)).toBeInTheDocument();
      const languageNavigation = screen.getByRole("navigation", {
        name: copy.language.navLabel,
      });
      for (const supportedLanguage of supportedLanguages) {
        const label = portfolioCopies[supportedLanguage].language.current;
        if (supportedLanguage === language) {
          expect(
            within(languageNavigation).getByText(label),
          ).toHaveAttribute("aria-current", "page");
          continue;
        }

        const languageLink = within(languageNavigation).getByRole("link", {
          name: label,
        });
        expect(languageLink).toHaveAttribute(
          "href",
          getLanguagePath(supportedLanguage),
        );
        expect(languageLink).toHaveAttribute("lang", supportedLanguage);
      }

      const sectionNavigation = screen.getByRole("navigation", {
        name: copy.navigation.label,
      });
      for (const link of copy.navigation.links) {
        expect(
          within(sectionNavigation).getByRole("link", { name: link.label }),
        ).toHaveAttribute("href", link.href);
      }

      for (const heading of [
        copy.selectedWork.heading,
        copy.experience.heading,
        copy.capabilities.heading,
        copy.about.heading,
        copy.contact.heading,
      ]) {
        expect(
          screen.getByRole("heading", { level: 2, name: heading }),
        ).toBeInTheDocument();
      }

      for (const portfolioCase of copy.cases) {
        const article = screen
          .getByRole("heading", { level: 3, name: portfolioCase.title })
          .closest("article");

        expect(article).not.toBeNull();
        if (!article) {
          continue;
        }

        expect(article).toHaveTextContent(portfolioCase.client);
        expect(article).toHaveTextContent(portfolioCase.challenge);
        expect(article).toHaveTextContent(portfolioCase.role);
        expect(article).toHaveTextContent(portfolioCase.delivered);
        for (const technology of portfolioCase.stack) {
          expect(within(article).getByText(technology)).toBeInTheDocument();
        }
      }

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
        screen.getByText(copy.experience.earlier, { exact: false }),
      ).toBeInTheDocument();
      expect(screen.getByText(copy.about.description)).toBeInTheDocument();
      expect(screen.getByText(copy.about.education)).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          level: 3,
          name: copy.personalProject.title,
        }),
      ).toBeInTheDocument();
      expect(screen.getByText(copy.personalProject.description)).toBeInTheDocument();
      for (const tool of copy.personalProject.stack) {
        expect(screen.getByText(tool)).toBeInTheDocument();
      }
    },
  );

  it("switches the rendered copy when the language link is activated", async () => {
    const user = userEvent.setup();
    renderPortfolio("en");
    const languageLink = screen.getByRole("link", {
      name: portfolioCopies["pt-BR"].language.current,
    });
    languageLink.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });

    await user.click(languageLink);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: portfolioCopies["pt-BR"].selectedWork.heading,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", {
        name: portfolioCopies["pt-BR"].language.navLabel,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: portfolioCopies.en.language.current,
      }),
    ).toHaveAttribute("href", getLanguagePath("en"));
  });

  it("keeps CV links downloadable in both hero and contact sections", () => {
    renderPortfolio("en");

    for (const label of [
      portfolioCopies.en.hero.downloadEn,
      portfolioCopies.en.hero.downloadPt,
    ]) {
      const links = screen.getAllByRole("link", { name: label });
      expect(links).toHaveLength(2);
      for (const link of links) {
        expect(link).toHaveAttribute("download");
        expect(link.getAttribute("href")).toContain("/cv/");
      }
    }
  });
});
