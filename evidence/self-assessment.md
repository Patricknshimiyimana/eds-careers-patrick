# Step 11: self-assessment

Live site: https://main--eds-careers-patrick--patricknshimiyimana.aem.live/en/

| Criterion | 0–2 | Evidence |
|-----------|:---:|----------|
| All required pages exist and are published | 2 | [quality-checks.md](quality-checks.md), [screenshots/](screenshots/) |
| Each page has one Heading 1, Title and Description | 2 | [quality-checks.md](quality-checks.md) ("Every page" table) |
| The `jobs` sheet drives the jobs list; changing the sheet changes the page after publishing | 2 | [sheet-drives-page/](sheet-drives-page/), [quality-checks.md](quality-checks.md) |
| Bulk metadata applies the `article` template and `noindex` correctly | 2 | [metadata sheet](https://main--eds-careers-patrick--patricknshimiyimana.aem.live/metadata.json), [launch-checklist.md](launch-checklist.md) |
| Redirects work (tested on preview first) | 2 | [redirects sheet](https://main--eds-careers-patrick--patricknshimiyimana.aem.live/redirects.json), [launch-checklist.md](launch-checklist.md) |
| Both languages show the right interface texts | 2 | [en](https://main--eds-careers-patrick--patricknshimiyimana.aem.live/en/placeholders.json) and [it](https://main--eds-careers-patrick--patricknshimiyimana.aem.live/it/placeholders.json) placeholders, [after-publish-it-jobs.jpg](change-request/after-publish-it-jobs.jpg) |
| `sitemap.xml` and `query-index.json` contain the expected pages | 1 | [sitemap](https://main--eds-careers-patrick--patricknshimiyimana.aem.live/sitemap.xml), indexes [en](https://main--eds-careers-patrick--patricknshimiyimana.aem.live/en/query-index.json) and [it](https://main--eds-careers-patrick--patricknshimiyimana.aem.live/it/query-index.json), [launch-checklist.md](launch-checklist.md). Drafted as 1: all 12 pages are listed, but the sitemap also lists nav, footer and newsletter fragments. |
| *(Dev)* Lint passes; PSI 100 on home and a job page | 2 | [lighthouse/](lighthouse/), [quality-checks.md](quality-checks.md) |
| *(Dev)* Blocks are keyboard-accessible and scoped to `block` | 2 | [quality-checks.md](quality-checks.md), [change-request.md](change-request.md) (jobs filter keyboard check) |
| *(Dev)* Every block has a documented content model | 1 | [content-models.md](content-models.md). Drafted as 1: no section for `cards`, `footer` and `widget`; redesigned `hero` and `jobs` variants not described. |
| Launch checklist completed, with open points listed | 2 | [launch-checklist.md](launch-checklist.md) |
| Lessons learned written | 2 | [lessons-learned.md](lessons-learned.md) |
| Change request handled with the checklist, including impact analysis | 2 | [change-request.md](change-request.md) |
| Content changes for the change request released together with a snapshot | 2 | [change-request.md](change-request.md), [snapshot-locked-ready.jpg](change-request/snapshot-locked-ready.jpg) |
| *(Dev)* Expand / contract done: no page broke at any step | 2 | [change-request.md](change-request.md), [PR #7](https://github.com/Patricknshimiyimana/eds-careers-patrick/pull/7), [PR #8](https://github.com/Patricknshimiyimana/eds-careers-patrick/pull/8) |

**Total:** 28 / 30
