# Step 9: quality checks

Checked on 2026-12-09 on the live site `https://main--eds-careers-patrick--patricknshimiyimana.aem.live`, desktop (1280 px) and mobile (390 px), with a headless Chrome script.

## Every page

| Page | H1 | Title | Description | `lang` | Language switch goes to | Mobile overflow | Console errors |
|---|---|---|---|---|---|---|---|
| /en/ | 1 | Careers at CodeHills | yes | en | /it/ | no | 0 |
| /en/jobs | 1 | Open positions | yes | en | /it/jobs | no | 0 |
| /en/jobs/frontend-developer | 1 | Front-end developer – Careers at CodeHills | yes | en | /it/jobs/frontend-developer | no | 0 |
| /en/jobs/content-author | 1 | Content author – Careers at CodeHills | yes | en | /it/jobs/content-author | no | 0 |
| /en/about | 1 | About CodeHills | yes | en | /it/about | no | 0 |
| /en/life | 1 | Life at CodeHills | yes | en | /it/life | no | 0 |
| /it/ | 1 | Lavora in CodeHills | yes | it | /en/ | no | 0 |
| /it/jobs | 1 | Posizioni aperte | yes | it | /en/jobs | no | 0 |
| /it/jobs/frontend-developer | 1 | Sviluppatore front-end – Lavora in CodeHills | yes | it | /en/jobs/frontend-developer | no | 0 |
| /it/jobs/content-author | 1 | Autore di contenuti – Lavora in CodeHills | yes | it | /en/jobs/content-author | no | 0 |
| /it/about | 1 | Chi siamo | yes | it | /en/about | no | 0 |
| /it/life | 1 | La vita in CodeHills | yes | it | /en/life | no | 0 |

Every image in `main` has an `alt` attribute. `/` redirects (301) to `/en/`.

Screenshots: [screenshots/](screenshots/) has one desktop and one mobile full-page screenshot per page (`<lang>-<page>-desktop.jpg`, `<lang>-<page>-mobile.jpg`).

## Navigation and jobs filter

- **Dropdown with the keyboard:** Tab reaches "Company", Enter opens it, Tab moves to "About", Escape closes it and focus returns to "Company". [screenshot](screenshots/check-dropdown-keyboard.jpg)
- **Hamburger below 900 px:** visible at 390 px; it opens the menu and the Jobs link is shown. [screenshot](screenshots/check-hamburger-open.jpg)
- **Jobs filter:** /en/jobs shows "Showing 4 of 4 roles"; choosing Location = Rome shows "Showing 1 of 4 roles" (Content author) and the address becomes `/en/jobs?location=Rome`. [screenshot](screenshots/check-jobs-filter-rome.jpg)

## The sheet drives the page

1. Before: /en/jobs lists Back-end developer in Milan. [1-before-en-jobs.jpg](sheet-drives-page/1-before-en-jobs.jpg)
2. In da.live, /en/jobs-data: Back-end developer, Location changed from Milan to Rome; saved and published. [2-sheet-edited-backend-rome.jpg](sheet-drives-page/2-sheet-edited-backend-rome.jpg)
3. After a reload, live /en/jobs lists Back-end developer in Rome, with no code change. [3-after-en-jobs.jpg](sheet-drives-page/3-after-en-jobs.jpg)
4. The sheet was then set back to Milan and published again (live `/en/jobs-data.json` shows Milan).

## Lighthouse (mobile, live site)

| Page | Performance | Accessibility | Best practices | SEO | CLS | LCP |
|---|---|---|---|---|---|---|
| /en/ | 100 | 100 | 100 | 69 | 0 | 1.0 s |
| /en/jobs/frontend-developer | 100 | 100 | 100 | 69 | 0 | 1.1 s |

SEO is 69 only because of "Page is blocked from indexing": `*.aem.live` sends `x-robots-tag: noindex, nofollow` until a production domain is set up. No other SEO audit fails. Reports: [lighthouse/](lighthouse/).
