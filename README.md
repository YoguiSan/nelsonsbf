# Nelson SBF Portfolio

The portfolio is a Next.js App Router application that exports static pages.
The root route is Brazilian Portuguese; `/en/` serves the English version.

## Development

```sh
npm run start --workspace=nelsonsbf
```

## Validation and build

```sh
npm run lint --workspace=nelsonsbf
npm run typecheck --workspace=nelsonsbf
npm test --workspace=nelsonsbf
```

`npm test` builds the static site, checks exported HTML and CV downloads, and
runs the UI tests.
