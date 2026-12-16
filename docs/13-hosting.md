# Hosting

## GitHub Pages (now)

- Address: https://thronesgit.github.io/swimlane-fronthouse/
- Source: branch `main`, folder `/ (root)`. Settings > Pages.
- Each push to `main` updates the site after a short time.
- `.nojekyll` tells GitHub to serve the files as they are.
- The site and the repository are public. Do not add real data.

## What a visitor gets

Each browser has its own board. Two people do not see the changes of each other. To start again, open `/reset`.

## Other options

| Option | When |
|---|---|
| **Cloudflare Workers with static assets** | When the demo needs a login, or when the app gets a server. Cloudflare recommends Workers for new static sites. Cloudflare Access can ask for a sign-in, and has a free plan for small teams |
| **Vercel** | Good for a framework app. The free Hobby plan is for personal, non-commercial use only, so a commercial product needs Pro |

Sources, read on 2026-12-15: [Cloudflare Pages docs](https://developers.cloudflare.com/pages/), [Access for Workers](https://developers.cloudflare.com/workers/configuration/cloudflare-access/), [Vercel Hobby plan](https://vercel.com/docs/plans/hobby). Check them again before you select a plan.

### Cloudflare Workers, the short version

Put the public files in their own folder first, so that tests and documents are not served. Then add `wrangler.jsonc`:

```jsonc
{
  "name": "swimlane-fronthouse",
  "compatibility_date": "2026-12-01",
  "assets": { "directory": "./public" }
}
```

Run `npx wrangler deploy`. This setup was not tested in this project.
