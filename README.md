# Leasecrest website

A static multi-page site, plus an in-browser demo that runs on a fictional Lagos landlord, fictional tenants and sample leases. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4330 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures, their sources and the status of the Lagos tenancy bill are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The fictional portfolio: Ridgeline Estates, three buildings and five leases, each with extracted terms, source clauses, flags and pre-set questions and answers. It also holds the date, rent and deadline calculations and the sample exchange rates. It is shared by the build (for the page visuals) and the demo. No document is read and no AI runs. |
| `src/assets/js/demo.js` | The `/demo` app, with four views:<ul><li>leases (`#/leases`)</li><li>deadlines (`#/deadlines`)</li><li>ask a lease (`#/ask`)</li><li>portfolio (`#/portfolio`)</li></ul>State is kept in `localStorage` under `leasecrest-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#lease-abstraction`, `#deadline-alerts`, `#clause-qa`, `#risk-flagging`, `#portfolio-dashboard` |
| `/how-it-works/` | |
| `/solutions/` | `#landlords`, `#occupiers`, `#accountants`, `#law-firms` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/leases`, `#/deadlines`, `#/ask`, `#/portfolio` |
| `/contact/` | `?plan=portfolio`, `onboarding`, `review`, `integration` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Rebuilding the share image

Open `tools/og.html` in a headless browser at 1200×630 and save a screenshot to `src/assets/img/og-image.png`. With Microsoft Edge on Windows:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=4000 --screenshot=<full path>\src\assets\img\og-image.png file:///<full path>/tools/og.html
```

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
