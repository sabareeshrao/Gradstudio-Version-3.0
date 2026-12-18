# GradStudio V3

The staging pilot opens Explore Engineering and the Linux lesson reader. Linux comes from the replacement AST syllabus and lesson files in Gradstudio-Content. The proof of concept keeps the established catalog and reader layouts. Other subject links use the existing prototype during the pilot.

Build with Node.js 22 or later. Check out the content commit from `content-release.json` alongside this repository and pass that checkout to the build.

```sh
npm run build -- ../Gradstudio-Content
```

Serve `dist` with a static HTTP server. The public entry point is `/subjects/explore-engineering/`.

The Cloudflare configuration targets `gradstudio-v3-staging`. The pilot uses static assets and has no account, payment, or admin bindings.
