# Launch checklist (module 14): CodeHills careers

Site: `https://main--eds-careers-patrick--patricknshimiyimana.aem.live` (no production domain yet). Checked 2026-12-09.

**Content** (authors)

- [x] All pages, `nav`, `footer`, fragments and sheets are **published**, not only previewed. (EN + IT pages, root/EN/IT nav and footer, newsletter fragments, jobs-data, placeholders, metadata, redirects all return 200 on aem.live.)
- [x] The `redirects` sheet covers the old site's most visited addresses. There is no old site; it covers `/` → `/en/`, `/careers` → `/en/jobs`, `/about` → `/en/about`.
- [ ] The `metadata` sheet sets a default sharing image and `noindex` on drafts and test pages. `noindex` on `/drafts/**` and `/*/drafts/**` is set; the default image is still the boilerplate `helix0.jpg`. Missing: a CodeHills default image (author).
- [x] The 404 page has been reviewed. Unknown addresses return status 404 with the site's `404.html`.

**SEO** (authors + developers)

- [ ] `robots.txt` is right for production. Today it is the AEM default and `*.aem.live` sends `x-robots-tag: noindex`. Missing: production domain and a production `robots.txt` in the site config (developer).
- [ ] `sitemap.xml` uses the production domain and is submitted to Search Console. Today it is the automatic sitemap on aem.live and also lists `nav`, `footer` and fragments. Missing: a sitemap config per language with the production origin, then submit it (developer + site owner).
- [x] Key pages have Title and Description; one Heading 1 per page (see [quality-checks.md](quality-checks.md)).
- [ ] Multilingual sites: hreflang in the sitemaps, `<html lang>` correct on every language, each language has its own header, footer and placeholders. `lang`, headers, footers and placeholders are correct per language; the sitemap has no hreflang yet. Missing: hreflang sitemap config (developer).

**Performance and quality** (developers)

- [x] Lighthouse 100 (mobile) on the key page types. Home and a job page: performance, accessibility and best practices 100, CLS 0. SEO 69 only because of the aem.live `noindex` header.
- [x] Third-party scripts loaded from `consented.js` after consent, no CSP errors in the Console. The site loads no third-party scripts and the walk showed 0 console errors; a real CMP is needed only if tracking is added.
- [x] Accessibility checked (keyboard, contrast, alt text), including the navigation checklist of module 13. Dropdown works with Tab/Enter/Escape, hamburger below 900 px, all images have alt, Lighthouse accessibility 100.

**Configuration and security** (everyone)

- [ ] `access/admin` has a role mapping; publish rights limited to the right people; unused admins removed. Anonymous admin calls are refused (401). Missing: confirm the user list in User Admin (site owner).
- [x] No secrets in `public` configuration, sheets or the repository (repository search for keys, tokens and passwords found none).
- [ ] Custom headers (security, CORS) applied and tested. None configured. Missing: security headers in the site config (developer).
- [ ] Push invalidation tested. No production CDN yet (developer, at go-live).

**People**

- [ ] Authors trained. Course project, no client authors (would be the project lead).
- [ ] Block library up to date and documented. No Sidekick library yet (developer).
- [ ] Handover document written. Not done (project lead).

## CDN plan for www.example.com

- Fastly service with origin `main--eds-careers-patrick--patricknshimiyimana.aem.live`, Host header set to that origin, and `X-Forwarded-Host: www.example.com`.
- Set the production host in the site config so the sitemap and canonical addresses use `www.example.com`.
- Configure push invalidation credentials in the site's `cdn/prod` setting so publishing purges Fastly within seconds; test with one publish.
- DNS: `www` CNAME to Fastly; redirect the bare domain to `www`.
