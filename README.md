# Your Project's Title...
Your project's description...

## Environments
- Preview: https://main--demo-vistra--accdhanashribhagwan.aem.page/
- Live: https://main--demo-vistra--accdhanashribhagwan.aem.live/

## Documentation

Before using the aem-boilerplate, we recommend you to go through the documentation on https://www.aem.live/docs/ and more specifically:
1. [Developer Tutorial](https://www.aem.live/developer/tutorial)
2. [The Anatomy of a Project](https://www.aem.live/developer/anatomy-of-a-project)
3. [Web Performance](https://www.aem.live/developer/keeping-it-100)
4. [Markup, Sections, Blocks, and Auto Blocking](https://www.aem.live/developer/markup-sections-blocks)

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

## Local development

1. Create a new repository based on the `aem-boilerplate` template
1. Add the [AEM Code Sync GitHub App](https://github.com/apps/aem-code-sync) to the repository
1. Install the [AEM CLI](https://github.com/adobe/helix-cli): `npm install -g @adobe/aem-cli`
1. Start AEM Proxy: `aem up` (opens your browser at `http://localhost:3000`)
1. Open the `demo-vistra` directory in your favorite IDE and start coding :)

## Multi-brand repoless setup
- Brand is chosen per site by the `brand` metadata (DA `/metadata` sheet, `/**`). See content/metadata-sheet*.csv.
- `scripts/brand.js` loads `styles/brands/<brand>.css` before the page appears; optional `theme-sheet` metadata
  (e.g. `/theme.json`, columns `token,value`) overrides tokens per site without code changes.
- Sites are created with `tools/onboard-sites.sh` (Config Service, one shared code repo). Sample pages: content/home-*.html.
- Fonts (Nunito, Space Grotesk, IBM Plex Sans) must be added as woff2 under /fonts; until then system fallbacks render.
