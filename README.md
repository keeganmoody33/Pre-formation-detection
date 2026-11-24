# Pre-Formation Detection

Find roll-ups before they announce.

A lot of the most valuable companies in services never have to tell anyone they formed. MSOs, DSOs, vet groups, PT chains: by the time a database lists them, the deal is done and the vendors who wanted in are late. This repo holds the theory, the research behind it, and a map that replays real formations so you can watch the idea work.

## The theory

Two arguments, meant to be used together.

1. **Intersection.** No single public dataset shows a roll-up forming. Each source alone reads as noise. A new LLC is just an LLC. An NPI change is just a doctor moving. A billing job post is just a job. The signal is when independent sources line up on the same people, the same place, and the same window of time.
2. **Pre-formation.** The structure shows up before the brand. Capital filings, new entities, leadership moves, shared billing addresses and lease guarantees appear 6 to 18 months before anyone calls the company an MSO.

Put them together and the method is simple to say: put known formations on a timeline, learn which signals fired before each one, then look for that same pattern firing right now.

The full write-up is in [`docs/theory.md`](docs/theory.md). The long-form paper is [`docs/paper.md`](docs/paper.md).

## Beyond MSOs

Any roll-up of licensed practices leaves the same kind of trail: who owns the entity, where the providers bill, who signs the lease, who funds it. That covers dental (DSOs), veterinary, optometry, PT and chiropractic, behavioral health, and adjacent professions like accounting and legal. The validation work here is on physician MSOs. Other verticals are the next hypothesis to test. Real examples by vertical are in [`docs/background/vertical-reference-table.md`](docs/background/vertical-reference-table.md).

## The six detection angles

| # | Angle | Sources | Argument |
|---|---|---|---|
| 01 | [SOS × NPPES × officer-name graph](docs/angles/01-sos-nppes-officer-graph.md) | State entity filings, NPI registry, officer names | Intersection |
| 02 | [PE deal flow × RCM hiring × new entities](docs/angles/02-pe-dealflow-rcm-hiring-sos.md) | PE announcements, billing job posts, state filings | Intersection |
| 03 | [Society × GPO × payer directory deltas](docs/angles/03-society-gpo-payer-deltas.md) | Specialty society rosters, GPO directories, payer directories | Intersection |
| 04 | [NPPES organization consolidation](docs/angles/04-nppes-org-consolidation.md) | Org NPIs under one parent, address clustering, authorized official changes | Pre-formation |
| 05 | [Form D × PE operating-partner hires](docs/angles/05-form-d-pe-operating-partners.md) | SEC Form D, PE team pages, specialty concentration | Pre-formation |
| 06 | [CRE lease aggregation](docs/angles/06-cre-lease-guarantor.md) | Leases under a common guarantor, county records, NPPES address changes | Pre-formation |

## The map

[`map/`](map/) is a small Vite + React + Leaflet app. It replays six real MSO formations: agilon health, GI Alliance, Privia Health, United Urology Group, VillageMD and LifeStance Health.

- Scrub the timeline from 2012 to 2025 and signals fade onto the map in the order they happened.
- When two signals from the same company land within 90 days and 50 miles of each other, the MSO crystallizes on the map.
- Click it to see the full signal chain, each with its public source.

```bash
cd map
npm install
npm run dev
```

## Why removed pages matter

Companies tidy up before a deal goes public. Pages come down, leadership bios change, practice locations merge. A lot of public registries only show the current version too: the NPPES download page, for one, replaces last month's file every month. So the history you need to learn the pattern is often the history that is gone. Point-in-time web data is what turns this from a hunch into something you can test.

## What is proven and what is not

Straight up: this is a pilot framework. It started as two of my working repos plus a lot of ideation, and it's still messy in places.

- The examples are reconstructed after the fact, not detected live.
- The validation set is big PE-backed platforms, not the small founder-led roll-ups the method is really after.
- Nobody has measured the false-positive rate yet.

The paper lays these out in section 4.3, along with the tests that would settle them.

## What is in here

```
docs/
  theory.md        the framework in plain language
  paper.md         the full paper: methods, results, limits, references
  angles/          the six detection angles, one file each
  background/      real roll-up examples by vertical
figures/           open in a browser: field guide, timelines, comparison charts
map/               the timeline map app
```
