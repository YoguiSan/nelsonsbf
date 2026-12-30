import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const portfolioDirectory = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "..",
);
const repositoryDirectory = resolve(portfolioDirectory, "..");
const outputDirectory = join(portfolioDirectory, "public", "cv");

const documents = [
  {
    source: "CV_English_Revised_Dec_2026.md",
    output: "Nelson-Salles-de-Barros-Filho-CV-EN.pdf",
  },
  {
    source: "CV_Portugues_Revisado_Dez_2026.md",
    output: "Nelson-Salles-de-Barros-Filho-CV-PT.pdf",
  },
];

function run(command, args, input) {
  const result = spawnSync(command, args, {
    input,
    maxBuffer: 8 * 1024 * 1024,
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(
      `${command} failed: ${result.stderr.toString("utf8").trim()}`,
    );
  }

  return result.stdout;
}

function escapeText(text) {
  const escaped = text.replaceAll("\\", "\\e");
  return escaped.startsWith(".") || escaped.startsWith("'")
    ? `\\&${escaped}`
    : escaped;
}

function inlineMarkdown(text) {
  const formatting = [];
  let value = text;

  for (const [pattern, font] of [
    [/\*\*(.+?)\*\*/g, "B"],
    [/\*([^*]+)\*/g, "I"],
    [/`([^`]+)`/g, "CW"],
  ]) {
    value = value.replace(pattern, (_, content) => {
      const marker = `\u0001${formatting.length}\u0001`;
      formatting.push(`\\f${font}${escapeText(content)}\\fP`);
      return marker;
    });
  }

  value = escapeText(value);

  return value.replace(/\u0001(\d+)\u0001/g, (_, index) => formatting[index]);
}

function markdownToTroff(markdown) {
  const output = [
    ".pl 10.8i",
    ".po 0.6i",
    ".ll 7.07i",
    ".ps 10",
    ".vs 12",
    ".nh",
  ];

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);

    if (heading) {
      const level = heading[1].length;
      const title = inlineMarkdown(heading[2]);

      if (level === 1) {
        output.push(
          ".sp 0.18i",
          ".ce 1",
          ".ps 18",
          ".ft B",
          title,
          ".br",
          ".ce 0",
        );
      } else {
        output.push(
          ".sp 0.14i",
          `.ps ${level === 2 ? 13 : 11}`,
          ".ft B",
          title,
          ".br",
        );
      }

      output.push(".ps 10", ".ft R", ".sp 0.04i");
      continue;
    }

    const bullet = line.match(/^-\s+(.+)$/);

    if (bullet) {
      output.push(
        ".in 0.22i",
        ".ti -0.22i",
        `\\(bu ${inlineMarkdown(bullet[1])}`,
        ".br",
        ".in 0",
      );
      continue;
    }

    if (!line.trim()) {
      output.push(".br", ".sp 0.06i");
      continue;
    }

    output.push(inlineMarkdown(line), ".br");
  }

  return `${output.join("\n")}\n`;
}

mkdirSync(outputDirectory, { recursive: true });

for (const document of documents) {
  const sourcePath = join(repositoryDirectory, "docs", "cv", document.source);
  const markdown = readFileSync(sourcePath, "utf8").replace(
    /\s*\|\s*\+55\s*11\s*97752-7574\b/g,
    "",
  );

  if (markdown.includes("97752-7574")) {
    throw new Error(`Public CV still contains the phone number: ${sourcePath}`);
  }

  const postScript = run(
    "groff",
    ["-Kutf8", "-Tps", "-P-pa4"],
    markdownToTroff(markdown),
  );
  const outputPath = join(outputDirectory, document.output);
  run(
    "gs",
    [
      "-q",
      "-dBATCH",
      "-dNOPAUSE",
      "-sDEVICE=pdfwrite",
      "-dCompatibilityLevel=1.4",
      `-sOutputFile=${outputPath}`,
      "-",
    ],
    postScript,
  );

  console.log(`Generated ${outputPath}`);
}
