import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const englishHtml = await readFile(
  new URL("../out/index.html", import.meta.url),
  "utf8",
);
const portugueseHtml = await readFile(
  new URL("../out/pt-br/index.html", import.meta.url),
  "utf8",
);
const englishCv = await readFile(
  new URL("../out/cv/Nelson-Salles-de-Barros-Filho-CV-EN.pdf", import.meta.url),
);
const portugueseCv = await readFile(
  new URL("../out/cv/Nelson-Salles-de-Barros-Filho-CV-PT.pdf", import.meta.url),
);

async function readExportedHtml(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const directoryPath =
    directory instanceof URL ? fileURLToPath(directory) : directory;
  const contents = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directoryPath, entry.name);
      if (entry.isDirectory()) {
        return readExportedHtml(path);
      }
      if (entry.isFile() && entry.name.endsWith(".html")) {
        return [await readFile(path, "utf8")];
      }
      return [];
    }),
  );

  return contents.flat();
}

test("static HTML contains the portfolio identity and role", () => {
  assert.match(englishHtml, /<html lang="en">/);
  assert.match(englishHtml, /<h1[^>]*>Nelson Salles de Barros Filho<\/h1>/);
  assert.match(englishHtml, /Senior Full-Stack Developer/);
  assert.match(portugueseHtml, /<html lang="pt-BR">/);
  assert.match(portugueseHtml, /Engenheiro de Software Sênior Full-Stack/);
});

test("the root route defaults to English with localized metadata", () => {
  assert.match(englishHtml, /<html lang="en">/);
  assert.match(
    englishHtml,
    /<link rel="canonical" href="https:\/\/nelsonsbf\.surge\.sh\/"\/>/,
  );
  assert.match(englishHtml, /<meta property="og:locale" content="en_US"\/>/);
  assert.match(
    portugueseHtml,
    /<link rel="canonical" href="https:\/\/nelsonsbf\.surge\.sh\/pt-br\/"\/>/,
  );
  assert.match(portugueseHtml, /<meta property="og:locale" content="pt_BR"\/>/);
});

test("both static routes expose the approved portfolio sections", () => {
  for (const section of [
    "selected-work",
    "experience",
    "capabilities",
    "about",
    "contact",
  ]) {
    assert.match(englishHtml, new RegExp(`id="${section}"`));
    assert.match(portugueseHtml, new RegExp(`id="${section}"`));
  }
});

test("both static routes include selected work and the personal project", () => {
  for (const project of [
    "IBM TechXchange",
    "Reusable component library",
    "commercetools transition",
    "dental quote summary",
    "LLM chatbot with cross-validation",
  ]) {
    assert.ok(
      englishHtml.includes(project),
      `Expected English static HTML to include ${project}`,
    );
  }
  assert.ok(portugueseHtml.includes("IBM TechXchange e IBM Community"));
  assert.ok(portugueseHtml.includes("Biblioteca de componentes"));
  assert.ok(portugueseHtml.includes("Chatbot com validação cruzada de LLMs"));
});

test("language selector links both static routes without JavaScript", () => {
  assert.match(
    englishHtml,
    /<a[^>]*href="\/pt-br\/"[^>]*lang="pt-BR"[^>]*>PT<\/a>/,
  );
  assert.match(portugueseHtml, /<a[^>]*href="\/"[^>]*lang="en"[^>]*>EN<\/a>/);
});

test("both static routes include downloadable CV links", () => {
  for (const html of [englishHtml, portugueseHtml]) {
    assert.match(html, /\/cv\/Nelson-Salles-de-Barros-Filho-CV-EN\.pdf/);
    assert.match(html, /\/cv\/Nelson-Salles-de-Barros-Filho-CV-PT\.pdf/);
  }
});

test("the main portfolio includes the layout selector and all three variants", () => {
  for (const [language, html] of [
    ["en", englishHtml],
    ["pt-BR", portugueseHtml],
  ]) {
    const selectorLabel =
      language === "en"
        ? "Try out other layout variations"
        : "Experimente outras variações de layout";
    const variantLabels =
      language === "en"
        ? ["B · Dark technical", "C · Sticky identity"]
        : ["B · Técnico escuro", "C · Identidade fixa"];

    assert.match(html, /data-variant="a"/);
    assert.ok(html.includes(`>${selectorLabel}<select`));
    assert.ok(html.includes(`<option value="b">${variantLabels[0]}</option>`));
    assert.ok(html.includes(`<option value="c">${variantLabels[1]}</option>`));
    assert.equal((html.match(/data-portfolio-case/g) ?? []).length, 4);
    assert.doesNotMatch(html, /noindex/);
  }
});

test("static export includes both valid PDF downloads", () => {
  for (const pdf of [englishCv, portugueseCv]) {
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
    assert.ok(pdf.length > 10_000);
  }
});

test("the exported pages contain no placeholder copy", async () => {
  const exportedHtml = await readExportedHtml(
    new URL("../out", import.meta.url),
  );

  assert.doesNotMatch(
    exportedHtml.join("\n"),
    /to be provided|a ser fornecida|lorem/i,
  );
});

test("the exported hero photo exists", async () => {
  const heroPhoto = englishHtml.match(/<eui-figure\b[^>]*\bsrc="([^"]+)"/)?.[1];
  assert.ok(heroPhoto, "Expected the English export to reference a hero photo");

  const heroPhotoContents = await readFile(
    new URL(`../out${heroPhoto}`, import.meta.url),
  );
  assert.ok(heroPhotoContents.length > 0);
});
