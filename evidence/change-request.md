# Step 10: change request (team → department)

## Change request

**Need** (what, for whom, why): the jobs list groups roles by **department** instead of **team**: the `Team` column of the jobs sheets becomes `Department`, and the site shows "Department: …" (IT: "Reparto: …") on jobs and job pages.

**Impact analysis**
- [x] Blocks / sheets / settings involved: `jobs` block (`blocks/jobs/jobs.js`, `jobs.css`); sheets `/en/jobs-data`, `/it/jobs-data` (only sheets with `Team`); placeholders `/en/placeholders`, `/it/placeholders` (`filterTeam`, `allTeams`); job pages with "Milan · Engineering"; home teasers linking to `/en/jobs?team=…` and `/it/jobs?team=…`.
- [x] Pages using them (from query-index `blocks`): `jobs` on `/en/`, `/en/jobs`, `/it/`, `/it/jobs` (`jobs list` variant on the home pages). Text or links on `/en/jobs/frontend-developer`, `/en/jobs/content-author`, `/it/jobs/frontend-developer`, `/it/jobs/content-author`, `/en/`, `/it/`.
- [x] Additive or breaking? **Breaking** (a column rename: code reading `Department` shows nothing on a sheet that still has `Team`). Plan: expand → migrate → contract.
  1. Expand: the block reads `Department`, falling back to `Team`; `?team=` links still work.
  2. Migrate: rename the column and update texts, previewed only, published together with a snapshot.
  3. Contract: the block reads only `Department`.

**Content model** (agreed with authors: not applicable, I was both developer and author):

| Role | Location | Department | Link |
|---|---|---|---|
| Front-end developer | Milan | Engineering | /en/jobs/frontend-developer |

Placeholders: `department` (Department / Reparto), `allDepartments` (All departments / Tutti i reparti), replacing `filterTeam` and `allTeams`.

**Implementation**
- [x] Branch: `dept-expand` ([PR #7](https://github.com/Patricknshimiyimana/eds-careers-patrick/pull/7), expand), `department-only` ([PR #8](https://github.com/Patricknshimiyimana/eds-careers-patrick/pull/8), contract).
- [x] Test content in /drafts/: `/drafts/patrick/jobs-dept` (a sheet with the new `Department` column) and `/drafts/patrick/jobs-dept-test` (a page with a jobs block reading it), preview only.
- [x] Real pages checked on the branch address: `https://dept-expand--…aem.page/en/jobs`, `/en/jobs?team=Engineering` (old links, 2 of 4 roles), `/drafts/patrick/jobs-dept-test`; `https://department-only--…aem.page/en/jobs`, `/it/jobs?department=Sviluppo` (2 of 4 roles).
- [x] Lint OK · PSI 100 on test URLs · keyboard/accessibility checked
  - `npm run lint` passes on both branches; CI (build, aem-psi-check) green on both PRs.
  - Lighthouse mobile, branch `/en/jobs`: PR #7 performance 100 (first cold-cache run 93), accessibility 100, best practices 100; PR #8 100 / 100 / 100, LCP 1.0 s, CLS 0.001 (two runs). SEO 69 only because aem.live sends `x-robots-tag: noindex` (see [quality-checks.md](quality-checks.md)).
  - Keyboard on live `/en/jobs`: Tab order is keyword → Location → Department; typing "Eng" on the Department select filters to 2 of 4 roles and the address becomes `?department=Engineering`; Enter on the "Design" chip shows 1 of 4 roles. [screenshot](change-request/after-keyboard-department-filter.jpg)

**Release**
- [x] Code merged: PR #7 (expand) before the content changed; PR #8 (contract) after the snapshot was published.
- [x] Content migrated / published (snapshot or bulk) — versions labelled before bulk changes
  - Edited in da.live and **previewed only**: both jobs sheets (`Team` → `Department`), both placeholders sheets, the four job pages ("Milan · Department: Engineering", "Milano · Reparto: Sviluppo"), both home pages (`?team=` → `?department=`).
  - Snapshot `dept-release`, 12 URLs: `/en/`, `/en/jobs`, `/en/jobs-data.json`, `/en/jobs/content-author`, `/en/jobs/frontend-developer`, `/en/placeholders.json` and the same six under `/it/`.
  - Review address `https://dept-release--main--eds-careers-patrick--patricknshimiyimana.aem.reviews/en/jobs` showed the new version while live still had the `Team` column, the `filterTeam` / `allTeams` keys, "Milan · Engineering" and `?team=` links (checked item by item before publishing).
  - Request review (snapshot locked, "Ready"), then **Approve & publish** on 2026-12-10. After publishing, live had `Department` in both sheets and no `Team` anywhere.
  - No bulk operation was used, so no versions were labelled.
- [x] Contract step done (if breaking): PR #8 merged; live `jobs.js` no longer reads `Team` or `?team=`.

**Close**
- [x] Block library sample and documentation updated: no block library in this project; the jobs block comment and [content-models.md](content-models.md) describe the `Department` column.
- [x] Authors informed (what changed, what they need to do): not applicable, I was both developer and author.
- [x] AGENTS.md updated (if conventions changed): no convention changed.

## Screenshots

| | Review copy (before publishing) | Live after publishing |
|---|---|---|
| /en/jobs | [review-en-jobs.jpg](change-request/review-en-jobs.jpg) | [after-publish-en-jobs.jpg](change-request/after-publish-en-jobs.jpg) |
| /it/jobs | [review-it-jobs.jpg](change-request/review-it-jobs.jpg) | [after-publish-it-jobs.jpg](change-request/after-publish-it-jobs.jpg) |
| /en/jobs/frontend-developer | [review-en-jobs-frontend-developer.jpg](change-request/review-en-jobs-frontend-developer.jpg) | [after-publish-en-jobs-frontend-developer.jpg](change-request/after-publish-en-jobs-frontend-developer.jpg) |

- Snapshot locked and ready for approval: [snapshot-locked-ready.jpg](change-request/snapshot-locked-ready.jpg)
- Before the change (Step 9): [it-jobs-desktop.jpg](screenshots/it-jobs-desktop.jpg), [en-jobs-frontend-developer-desktop.jpg](screenshots/en-jobs-frontend-developer-desktop.jpg) ("Milan · Engineering"). Screenshots of live taken just before publishing were overwritten by mistake; the text check above covers that moment.

## What happened at each step

| Moment | /en/jobs (live) | /it/jobs (live) |
|---|---|---|
| Before PR #7 | "Team" filter; each job shows the team name | "Team" filter; each job shows the team name |
| PR #7 merged, content not yet published | "Department: Engineering" (from `Team`); `?team=Engineering` 2 of 4 | Works, but shows the English fallback "Department" until the IT placeholder is published |
| Snapshot published | "Department: Engineering" (from `Department`) | "Reparto: Sviluppo"; `?department=Sviluppo` 2 of 4 |
| PR #8 merged | Same; reads only `Department` | Same |

Lesson: the new placeholder keys could have been published before the expand code was merged (an additive change), so /it/jobs would never have shown the English fallback.
