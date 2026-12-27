# Alore Consulting Services website

The one-page site for Alore Consulting Services, a bookkeeping and accounting firm for small business owners.

- **Design:** [docs/superpowers/specs/2026-12-27-alorecs-website-design.md](docs/superpowers/specs/2026-12-27-alorecs-website-design.md)
- **Change the wording:** edit `lib/content.ts`. Every word on the page is there.
- **Change the colors or sizes:** edit the top of `app/globals.css`.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm test
```

```bash
npm run e2e
```

## Before launch

`npm run build` writes the finished site to `out/`, which any static host can serve. Settings are listed in `.env.example`.

- [ ] Set `NEXT_PUBLIC_FORM_ENDPOINT` to the firm's form address. Until then the form tells visitors nothing was sent.
- [ ] Send a real enquiry and check it reaches the inbox.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the site's address.
- [ ] Set `NEXT_PUBLIC_LIVE=true` so search engines can list the site.
- [ ] Confirm the CPA license is active, and add a name and license number if the owner agrees.
- [ ] Confirm the lines marked † in `lib/content.ts`, which say clients get a monthly report.
