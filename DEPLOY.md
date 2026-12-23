# Publishing the portfolio

The static site lives in `public/`. Serve that directory at the root of a web host. The existing Netlify configuration runs `npm run build` under Node.js 20 and publishes `dist/`. Build from a clean checkout to avoid stale assets. Run `npm run preview` to check the built files locally with Python 3.

The live custom domains mmudassir.com and www.mmudassir.com are managed separately in Sites. A push here does not update that Sites deployment. This repository contains the public frontend, documents and artwork. Hosting credentials and private service integrations stay outside the repository.

Check the Home, Work, Projects, Bookshelf and Music sections on desktop and mobile. Verify the résumé links, paper and share image. The share metadata and research link point to the production domain.
