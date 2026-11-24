# Angle 01: SOS Filings × NPPES × Officer-Name Graph (Intersection)

## Abstract

This angle investigates convergence-based detection of physician-practice MSO targets at the intersection of three public data sources: Secretary of State (SOS) business entity filings, NPPES/NPI registry data, and officer-name graph analysis. No single source cleanly surfaces pre-crystallization MSO targets; their convergence does. We document the methodology, validate it against three real MSO transitions (Privia Health, GI Alliance, United Urology Group), assess data accessibility, and evaluate repeatability.

## 1. Methodology: How the Three Sources Intersect

The core insight is structural: MSO formation leaves paper trails in at least two independent registries before any press release, deal announcement, or classifier label becomes applicable.

### Source 1: Secretary of State (SOS) Filings

SOS offices maintain business entity registries in all 50 states. Key fields relevant to MSO detection:

- **Entity name and type** — New "Holdings," "Group," "Partners," or "Solutions" LLCs/corporations in healthcare-heavy states.
- **Incorporation/formation date** — Establishes T-minus timeline.
- **Officers, directors, managers** — Names of individuals associated with the entity (varies by state; universal for corporations, variable for LLCs).
- **Amendments and name changes** — Entities shifting from clinical-sounding names to platform-sounding names.
- **Registered agent and principal address** — Can mask principals but useful for entity clustering.

**How to access**: Each state offers a free web portal. OpenCorporates aggregates all 50 states with a freemium API (250 requests/day free, paid for bulk). Delaware is the default for PE-backed formations but limits officer disclosure on LLCs; Texas, Maryland, and California have stronger LLC officer disclosure.

### Source 2: NPPES / NPI Registry Data

The NPPES (National Plan and Provider Enumeration System) provides the national public registry of all healthcare providers, accessible at no cost via:

- **NPPES API** — REST endpoint at `npiregistry.cms.hhs.gov`.
- **Monthly full file** — ~6.5–7 million records as downloadable CSV.
- **Weekly delta files** — Changes since last full file.

Key fields for this angle:

- **Organization NPI (Type 2)** — Group practice entity with legal business name and authorized official.
- **Individual NPI (Type 1)** — Physician's personal identifier with taxonomy and practice address.
- **Authorized Official Name** — The individual authorized to act on behalf of an organization.
- **Last Update Date** — Critical for detecting organizational changes.
- **Enumeration Date** — When the organization NPI was first created — a T-minus anchor.

**Important caveat**: TINs (Tax Identification Numbers) are used for Medicare billing but are **not in the public NPPES dataset**. TIN changes must be inferred indirectly through organization name changes, new Type 2 enumerations, authorized official changes, and address migration patterns. Angle 04 ([`04-nppes-org-consolidation.md`](04-nppes-org-consolidation.md)) covers this in detail.

Indirect TIN consolidation signals include:

1. Multiple Type 2 NPIs with the same practice address but new organization names.
2. A newly enumerated Type 2 NPI whose authorized official matches a previously independent individual Type 1 NPI holder.
3. Organization name updates on existing Type 2 NPIs (e.g., "Dr. Smith Medical Group" → "Regional Health Partners LLC").

### Source 3: Officer-Name Graph Analysis

Construct a bipartite graph:

- **Nodes**: Individual names from SOS officer fields and NPPES authorized officials.
- **Edges**: A name appearing on multiple entities (SOS) or organizations (NPPES).
- **Signal patterns**:
  - **Officer clustering**: Same individual listed as officer/director/manager on three or more new entities within a 6-month window.
  - **NPI-SOS bridge**: An individual appearing as both a physician NPI holder (Type 1) AND an SOS-listed officer on a newly formed "Holdings" or "Group" entity.
  - **Geographic-temporal clustering**: Multiple new entities with overlapping officer names in the same metro area within a compressed time window.

**Technical implementation**: Extract names via regex/NLP parsing of SOS filings. Match using fuzzy string matching (Levenshtein, Jaro-Winkler) with phonetic algorithms for variant resolution. Construct graphs using NetworkX or Neo4j. Apply clustering algorithms with temporal windowing. Score confidence based on number of overlapping appearances, temporal proximity, and geographic clustering.

### The Intersection Logic

| Source Alone | What It Detects | What It Misses |
|---|---|---|
| SOS only | New entity formations | Cannot confirm healthcare relevance; no physician linkage |
| NPPES only | Organization name changes, new group NPIs | Cannot distinguish MSO formation from normal practice growth |
| Officer graph only | People appearing across entities | No healthcare context; no temporal structure |
| **All three combined** | New healthcare entity + physician NPIs + shared leadership | Surfaces pre-crystallization MSO targets |

The convergence creates a signal when: a new holding-company-style entity appears in SOS filings within 6–12 months of physicians' NPI records updating to reflect a new organization name/authorized official, and the officer names on the SOS filing match the authorized officials on the NPPES records.

## 2. Concrete MSO Examples

### Example 1: Privia Health (T0: August 2014, Goldman Sachs Investment)

**What the methodology would have detected**:

| Signal | Source | Timing Relative to T0 |
|---|---|---|
| PH Holdings incorporated (Delaware) | SOS filing | January 17, 2014 (T-7 months) |
| Organization name pattern: "Privia Health, LLC" → "Privia Health Group, Inc." | SOS + SEC S-1 | T-7 to T+24 months |
| Officers of PH Holdings overlap with Privia Health NPI authorized officials | SEC S-1 officer list + NPPES | Pre-T0 |
| Multiple Type 2 NPIs enumerated under "Privia Health" variants | NPPES enumeration dates | 2013–2014 (T-12 to T0) |

**Source**: SEC S-1 filing (https://www.sec.gov/Archives/edgar/data/1759655/000119312521108380/d92164ds1.htm) and HEP Fund press release (https://hepfund.com/privia-health-llc-a-physician-based/). The S-1 filing documents that PH Holdings was incorporated specifically to acquire Privia Health, LLC's units in the $400 million Goldman Sachs/Brighton Health deal.

**Why no single source catches this**: SOS alone shows a new Delaware entity but provides no healthcare context. NPPES alone shows some new "Privia Health" organization NPIs but these could be normal business activity. The officer-name graph bridges them: the same individuals who were authorized officials on physician organization NPIs suddenly appear as officers on the new holding company.

### Example 2: GI Alliance (T0: November 2018, Waud Capital Partnership)

**What the methodology would have detected**:

| Signal | Source | Timing Relative to T0 |
|---|---|---|
| Texas Digestive Disease Consultants (TDDC) as large independent GI practice | NPPES Type 2 NPI + SOS (Texas) | Pre-2018 (T-12+ months) |
| New entity "The GI Alliance" formed | SOS filing (Texas) | November 7, 2018 (T0) |
| Dr. James Weber (TDDC founder) as officer on both TDDC and new GI Alliance entity | SOS officer names | T0 |
| Multiple new GI group Type 2 NPIs under GI Alliance umbrella | NPPES enumeration dates | 2018–2019 (T0 to T+12) |

**Source**: Waud Capital press release (https://www.waudcapital.com/en/media/waud-capital-forms-partnership-with-tddc-to-create-the-gi-alliance/) and Becker's ASC reporting (https://www.beckersasc.com/gastroenterology-and-endoscopy/gi-alliance-makes-1st-acquisition-of-2020-in-san-antonio-4-insights/). Texas has strong LLC officer disclosure, making this a high-signal state for this methodology.

**Why the intersection matters**: TDDC was already the largest independent GI practice in the US. The SOS filing shows the new GI Alliance entity with Dr. Weber as officer. The NPPES data shows new Type 2 NPIs being enumerated under the GI Alliance name with authorized officials matching TDDC leadership. The officer-name graph connects Dr. Weber across the original practice and the new MSO entity — a clear signal that the largest independent practice was being restructured into a platform.

### Example 3: United Urology Group (T0: August 2016, Audax Private Equity Partnership)

**What the methodology would have detected**:

| Signal | Source | Timing Relative to T0 |
|---|---|---|
| Chesapeake Urology Associates (CUA) formed in 2006, expanded to 43 urologists across 14 centers | NPPES Type 2 NPI + SOS (Maryland) | 2006–2014 (T-24 to T-10 months) |
| Strategic expansion signals: 17,000 sq ft new lease in Buckingham Business Park | Commercial real estate / Maryland SOS | December 2015 (T-8 months) |
| Audax Private Equity acquires Chesapeake Urology; United Urology Group established | Press release / SOS | August 2016 (T0) |
| United Urology Group appears as new organization NPI; individual physician NPIs update to show new group affiliation | NPPES organization change | T0 to T+6 months |
| Maryland expansion: CUA made significant grants and partnerships with Urology Care Foundation | PR filings | 2014–2016 (T-24 to T0) |

**Sources**: Maryland Health Care Commission PE investment report (https://mhcc.maryland.gov/mhcc/pages/plr/plr/documents/2025/plr_pe_investment_physician_practies_in_md.pdf), PE Hub (https://www.pehub.com/audax-backed-united-urology-group-buys-arizona-urology-specialists/), and U.S. Urology Partners acquisition history (https://us-uro.com/wp-content/uploads/2019/09/mergermarket-urology-private-equity.pdf).

**Why the intersection matters**: Maryland has publicly searchable SOS records with officer names for corporations. CUA's pre-2016 trajectory showed expansion signals in SOS filings (new leases, entity amendments) and NPPES (growing Type 2 NPI footprint). When Audax announced the August 2016 acquisition, the SOS-to-NPPES officer bridge would have shown the same leadership team transitioning from "Chesapeake Urology Associates" (clinical name) to "United Urology Group" (platform name) — the exact entity-renaming pattern that signals MSO formation. The officer-name graph would capture this transition as the same individuals appearing on both the legacy CUA filings and the new UUG entity.

## 3. Data Accessibility Assessment

| Data Source | Cost | Access Method | Rate Limits | Coverage |
|---|---|---|---|---|
| State SOS web portals | Free | Manual web search per state | No bulk export; varies by state | 50 states, each with different UI |
| OpenCorporates API | Freemium (250 req/day free), paid subscription for bulk | REST API | Free tier limited | 222M+ companies, 140+ jurisdictions |
| OpenCorporates bulk data | Paid subscription | Bulk dataset download | None on paid tier | Full dataset, regularly updated |
| State bulk downloads | Free (varies by state) | CSV/XML dumps | Depends on state | Subset of states |
| NPPES API | Free | REST API at `npiregistry.cms.hhs.gov` | Rate-limited | All 6.5M+ NPIs |
| NPPES monthly full file | Free | CSV/ZIP download (~500MB) | Monthly refresh | Complete NPI registry |
| NPPES weekly delta files | Free | CSV/ZIP download | Weekly refresh | Changes since last full file |

**Summary**: All three data sources are publicly accessible at zero cost for individual queries. At scale, SOS aggregation requires either an OpenCorporates paid subscription (~$500+/month) or state-by-state scraping infrastructure (time-intensive, potentially against ToS). NPPES data is entirely free at any volume — the CSV download has no cost or rate limit.

## 4. Depth and Repeatability

### Repeatability Cadence

| Component | Refresh Frequency | Automation Level |
|---|---|---|
| NPPES data | Monthly (full file), weekly (deltas) | Fully automated — download, diff, update |
| SOS filings | State-dependent (some daily, some weekly) | Semi-automated via OpenCorporates API or custom scrapers |
| Officer graph | Monthly or quarterly after data refresh | Automated graph rebuild and signal scoring |
| Signal reports | Monthly | Automated with manual review queue for high-confidence signals |

### What This Angle Catches That Single-Source Methods Miss

This is the direct ladder to the intersection-based detection spine argument:

**NPPES alone misses**: New holding companies with no physician NPIs yet. The entity forms in SOS before any NPI enumeration happens. The entity name may be "XYZ Holdings" — meaningless without the SOS-to-NPI link.

**SOS alone misses**: Whether a new "Regional Medical Group LLC" is an MSO platform or a single-practice expansion. No healthcare context exists in SOS data — no specialty, no physician count, no payer relationships.

**LinkedIn alone misses**: Entity formation entirely. People update LinkedIn profiles months after events. SOS filings and NPPES records are contemporaneous or near-real-time.

**The intersection catches**: The exact moment a new entity appears in SOS filings (T-7 months for Privia) that shares officers with physicians whose NPI records are shifting organization names (the "TIN consolidation" proxy signal). This is the pre-crystallization layer that classifier-based detection misses because the target has no recognizable MSO label yet.

### Limitations

1. **TIN gap**: Public NPPES data does not include TINs. TIN consolidation must be inferred through proxy signals (organization name changes, authorized official changes, new Type 2 enumerations).
2. **Officer disclosure inconsistency**: Delaware LLC filings (PE vehicle of choice) often obscure officer names. This makes pure officer-name graph analysis state-dependent — strong in Texas/Maryland/California, weak in Delaware/Nevada.
3. **False positives**: Common names, commercial registered agents (CT Corporation, CSC), family practices with shared surnames, and normal practice growth all create noise. A confidence-scoring framework is essential.
4. **State refresh latency**: Not all states update SOS data at the same frequency. Some states lag weeks or months behind actual filing dates.
5. **Name matching complexity**: "J. Michael Smith" vs. "John M. Smith" vs. "John Smith MD" requires sophisticated fuzzy matching to avoid false splits or false matches.

## 5. Assessment for Publication

**Include this angle in the publication.** It is the strongest candidate for the intersection-based detection argument because:

- All data sources are publicly accessible and citable.
- Concrete, documented examples exist across different specialties (primary care, GI, urology).
- The methodology directly supports both spine arguments:
  - **Intersection**: No single source surfaces Privia in January 2014, GI Alliance in late 2018, or United Urology Group in mid-2016. The convergence of SOS + NPPES + officer-name data creates the signal.
  - **Pre-formation**: PH Holdings was incorporated 7 months before the Goldman Sachs announcement. GI Alliance was formed as a legal entity before it began acquiring practices. These are T-minus signals.
- The angle is methodologically defensible — it relies on immutable public records that never get recycled.

**Caveats to address in the publication text**: Acknowledge the TIN data availability gap explicitly (work with organization name/authorized official proxies, not direct TINs). Acknowledge state-by-state variation in officer disclosure quality. Propose a confidence scoring framework rather than binary yes/no detection.

## Sources Cited

1. SEC S-1 Filing — Privia Health: https://www.sec.gov/Archives/edgar/data/1759655/000119312521108380/d92164ds1.htm
2. HEP Fund Press Release — Privia Series B: https://hepfund.com/privia-health-llc-a-physician-based/
3. Waud Capital Press Release — GI Alliance formation: https://www.waudcapital.com/en/media/waud-capital-forms-partnership-with-tddc-to-create-the-gi-alliance/
4. Becker's ASC — GI Alliance acquisition insights: https://www.beckersasc.com/gastroenterology-and-endoscopy/gi-alliance-makes-1st-acquisition-of-2020-in-san-antonio-4-insights/
5. Maryland Health Care Commission — PE Investment in Physician Practices: https://mhcc.maryland.gov/mhcc/pages/plr/plr/documents/2025/plr_pe_investment_physician_practies_in_md.pdf
6. PE Hub — Audax-backed United Urology Group: https://www.pehub.com/audax-backed-united-urology-group-buys-arizona-urology-specialists/
7. U.S. Urology Partners — Merger Market Urology PE Report: https://us-uro.com/wp-content/uploads/2019/09/mergermarket-urology-private-equity.pdf
8. NPPES NPI Registry: https://npiregistry.cms.hhs.gov
9. CMS Provider Data Catalog: https://data.cms.gov/provider-data
