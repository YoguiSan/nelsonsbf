# Nelson SBF Portfolio

The portfolio is a Next.js App Router application that exports static pages.
The root route serves English; `/pt-br/` serves the Brazilian Portuguese version.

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

## Deployment

The CircleCI project should point to `YoguiSan/nelsonsbf`, not the monorepo.
Pushes to `develop` run validation only. Pushes to `master` run the same
validation before deploying the static export to `nelsonsbf.surge.sh`.
After logging in to Surge locally, create a domain-scoped token with
`surge tokens add --domain nelsonsbf.surge.sh -m "circleci"` and set the
result as the `SURGE_TOKEN` project environment variable in CircleCI. Do not
commit the token.
