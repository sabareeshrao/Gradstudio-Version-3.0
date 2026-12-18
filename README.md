# GradStudio V3

The staging pilot opens Explore Engineering and the Linux lesson reader. Linux comes from the replacement AST syllabus and lesson files in Gradstudio-Content. The proof of concept keeps the established catalog and reader layouts. Other subject links use the existing prototype during the pilot.

Build with Node.js 22 or later. Check out the content commit from `content-release.json` alongside this repository and pass that checkout to the build.

```sh
npm run build -- ../Gradstudio-Content
```

Serve `dist` with a static HTTP server. The public entry point is `/subjects/explore-engineering/`.

The Cloudflare configuration targets `gradstudio-v3-staging`. The pilot uses static assets and has no account, payment, or admin bindings.


## Linux staging deployments

A push to Linux lessons or the Linux AST syllabus on Gradstudio-Content main starts the **Deploy Linux to Cloudflare staging** workflow. It builds the current main checkout, records the content commit in the published release manifest, and checks that the live Worker serves that commit. The same workflow supports manual runs from the Actions tab.

The CLOUDFLARE_API_TOKEN Actions secret belongs in **Gradstudio-Content**. Use an account-owned token with Editor access to the gradstudio-v3-staging Worker in GradStudio Non-Production. [Cloudflare account API tokens](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/)
