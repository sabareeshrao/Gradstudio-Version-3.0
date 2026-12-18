# GradStudio V3

The Cloudflare staging site hosts the public GradStudio homepage, discovery, library, subject overviews, Shorts, archive, and project demos. Published lessons come from Gradstudio-Content. Other subject overviews use the pinned prototype catalog and available syllabus outlines. The JSON files in scripts/curricula record source paths and map each installed subject to its syllabus sections and lesson IDs.

Build with Node.js 22 or later. Check out the content commit from `content-release.json` alongside this repository and pass that checkout to the build.

```sh
npm run build -- ../Gradstudio-Content
```

Serve `dist` with a static HTTP server. The public entry point is `/`.

The Cloudflare configuration targets `gradstudio-v3-staging`. The site uses static assets. The account preview stores its state in the browser.


## Staging deployments

A push to lessons or AST syllabus files on Gradstudio-Content main starts the **Deploy GradStudio to Cloudflare staging** workflow. It builds the current main checkout, records the content commit in the published release manifest, and checks that the live Worker serves that commit. The same workflow supports manual runs from the Actions tab.

The CLOUDFLARE_API_TOKEN Actions secret belongs in **Gradstudio-Content**. Use an account-owned token with Editor access to the gradstudio-v3-staging Worker in GradStudio Non-Production. [Cloudflare account API tokens](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/)
