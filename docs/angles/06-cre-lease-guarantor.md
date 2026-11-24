# Angle 06: Commercial Real Estate Lease Aggregation Under Common Guarantor (Pre-Formation)

**Detection method:** Pre-formation (Argument 2 of the spine)  
**Signal source:** Commercial real estate (CRE) lease records, medical office building (MOB) occupancy changes, county recorder filings, NPPES address deltas  
**Scope:** US physician-practice MSOs only

---

## 1. Methodology: How CRE Lease Data Provides Pre-Formation Signal

### The structural asymmetry

When a private equity firm or entrepreneur-backed platform begins assembling a physician-practice MSO, the physical footprint is among the first things that changes — often before any press release, website rebrand, or public financing. The MSO needs real estate in four overlapping forms:

1. **Existing practice leases being assigned or novated** to a newly formed holding entity (the MSO's operating company). The individual practices that previously held separate leases are now co-guaranteed by a common corporate parent.
2. **Medical office building (MOB) suite consolidations** — previously independent practices occupying scattered suites in the same building or campus area are pulled into a single lease or master sublease under the new entity.
3. **De novo clinic site leasing** — a new holding company simultaneously signs leases for multiple storefront clinic locations (e.g., VillageMD inside Walgreens), often under a standardized lease template negotiated by a centralized real estate team.
4. **Guarantor clustering** — multiple leases across a metro area, previously guaranteed by different individual physicians or small group entities, now list the same guarantor (a management company, sometimes with "Holdings" or "Partners" in the name) that has no prior public footprint.

### Why this is pre-formation, not post-formation

A classifier scanning for MSO websites, LinkedIn job postings, or press releases catches entities that have already crystallized. CRE lease aggregation is structurally earlier because:

- **Lease negotiation lead time.** Commercial medical real estate takes 6–18 months from initial site selection through negotiation, tenant improvement, and occupancy. A lease signed on behalf of "XYZ Medical Holdings, LLC" in Q1 often precedes the first provider hire or patient visit by 6–9 months.
- **Entity formation timing.** The guarantor entity must exist before the lease can be executed. Secretary-of-State filing dates for these entities therefore predate the MSO's operational existence by months.
- **Capital deployment precedes PR.** PE capital is deployed to secure real estate before any public announcement. The 600-clinic Walgreens/VillageMD rollout required hundreds of individual lease assignments and site agreements before the January 2021 majority investment announcement.
- **NPPES address change lag.** Physicians update their NPPES registrations within 30 days of a practice change (federal requirement), but the NPPES database is only useful after the change is complete. The CRE lease appears months before the NPPES data reflects the new address.

**Detection principle:** Track county recorder filings, property-assessor records, and MOB lease registries to identify: (a) multiple previously independent physician practices in a 5–10 mile radius whose leases are simultaneously assigned or re-guaranteed by a newly formed entity, and (b) MOB suite consolidations where one lessee replaces 3–5 previously independent lessees. Cross-reference the guarantor entity's SoS formation date, the NPPES address-change timestamps, and the lease execution dates to build a pre-formation timeline.

---

## 2. Real-World Examples

### Example 1: VillageMD / Walgreens (T0: January 2021)

**What happened:** Walgreens Boots Alliance increased its ownership stake in VillageMD from 30% to 63% through a $5.2 billion investment in January 2021, with plans to open at least 600 Village Medical at Walgreens primary care practices.[^1][^2]

**Pre-formation CRE signal:** The December 2020 announcement that Walgreens and VillageMD would open 40 new co-located clinics[^3] required lease agreements for space inside Walgreens stores across multiple markets. Each of those 40 (ultimately 600+) locations required:
- A lease or sublease agreement assigning the clinical space to VillageMD or a VillageMD subsidiary
- Corporate guarantees from the parent entity
- MOB-style tenant improvement buildouts inside retail footprints

The scale and simultaneity of these lease commitments — 600 clinic locations across 22 markets[^4] — represents a CRE aggregation signal visible 12+ months before T0. A tracking system monitoring commercial lease filings for "VillageMD," "Village Medical," or related entities across multiple state jurisdictions could have flagged this as an anomalous geographic expansion pattern well before the Walgreens majority investment became public.

**Source:** VillageMD press releases (December 2020, January 2021) announcing 40 new clinics and $5.2B investment; SEC EX-99.1 filing.[^1][^2][^3]

### Example 2: GI Alliance (T0: November 2018)

**What happened:** Waud Capital Partners partnered with Texas Digestive Disease Consultants (TDDC) — already the largest independent gastroenterology practice in the U.S. with 110 locations across Texas and Louisiana — to create The GI Alliance (TGIA).[^5]

**Pre-formation CRE signal:** TDDC's pre-existing footprint of 110 locations across two states meant significant lease obligations already existed under one roof. When GI Alliance was formed as the MSO, these 110 leases required:
- Assignment or novation from TDDC (individual practice entity) to TGIA (the new MSO)
- Corporate guarantor consolidation under the GI Alliance holding entity
- Subsequent acquisitions (e.g., the San Antonio acquisition in 2020 bringing in 26 gastroenterologists, 10 offices, and 3 ASCs[^6]) each added new lease clusters to the same guarantor

Before GI Alliance existed, each of these practices held leases independently. After the T0 event, the CRE registry should show 110+ leases (and growing) sharing a common guarantor entity that did not previously exist. A county-recorder-level tracking system scanning for new guarantor entity names appearing across multiple GI practice leases in Texas and Louisiana would have flagged this as early as the entity formation date (likely Q3 2018, before the November 2018 public announcement).

**Source:** Waud Capital Partners press release (November 7, 2018); Becker's ASC coverage of GI Alliance acquisitions.[^5][^6]

### Example 3: United Urology Group / Chesapeake Urology expansion (T0: August 2016)

**What happened:** Audax Private Equity partnered with Chesapeake Urology Associates (CUA) — already a 14-center, 16-surgical-center, 43-urologist practice in Maryland[^7] — to form United Urology Group as a national urology MSO.

**Pre-formation CRE signal:** In December 2015, CUA leased 17,000 sq ft in Buckingham Business Park, indicating physical infrastructure expansion prior to PE involvement.[^8] This lease was signed by CUA as the pre-MSO entity, but the scale (17,000 sq ft for an administrative/corporate facility) is characteristic of a practice preparing for platform growth rather than independent practice expansion. When UUG was formed post-T0, the expansion accelerated into Colorado and Tennessee, adding new lease clusters in previously unserved states.

The CRE trail here is:
1. **T-9 months (December 2015):** CUA signs unusually large corporate lease (17,000 sq ft) — not typical for a single-group practice, characteristic of platform preparation
2. **T0 (August 2016):** Audax investment, formation of UUG holding entity
3. **T+6 to T+18 months:** New lease clusters appear in Colorado (2017–2018) and Tennessee (April 2018) under the UUG guarantor[^9]

A tracking system could have flagged the December 2015 corporate lease as anomalous for a practice of CUA's stated size, then monitored for follow-on guarantor entity formations in the SoS filings.

**Source:** PR Newswire (December 2015, lease announcement); PE Hub (December 2019, UUG acquisition coverage).[^8][^9]

---

## 3. Data Accessibility Assessment

| Data Source | Cost | Accessibility | Pre-Formation Signal Quality | Automation Potential |
|---|---|---|---|---|
| **County recorder / clerk filings** | Free–$50 per county | Public records, varies by county; some digitized (e.g., Maryland, Texas), some paper-only | High — lease assignments, guarantor names, entity formations are all recorded | Medium — scraping requires county-by-county approach; ~3,100 US counties |
| **Secretary of State (SoS) entity filings** | Free | All states provide online entity search APIs or databases | High — new "Holdings" or "Management" entity filings in healthcare verticals | High — systematic, state-by-state API or scrape |
| **CoStar** | $15K–$50K/year+ | Commercial subscription, not freely accessible | Very high — commercial lease comps, tenant histories, vacancy data | High if paid — structured data |
| **REIS (now part of CoStar)** | Similar to CoStar | Same paywall | Similar to CoStar | Same |
| **NPPES NPI Registry** | Free (CMS API) | Public API, updated weekly; physicians required to update within 30 days of address change | Medium — address changes lag CRE lease execution by 3–9 months | Very high — clean API, structured output |
| **Medical office building operators (HCA Healthcare, Community Health Systems, local MOB REITs)** | Mixed — some public tenant rosters | Varies; large MOB operators sometimes list tenants on building websites | Medium — tenant roll-ups visible on occupancy directories | Low–medium — semi-structured, varies by operator |
| **Property-assessor / tax records** | Free | County-level, varies dramatically in digitization | Medium — ownership changes, not lease changes; useful for cross-validation | Low–medium — highly fragmented |
| **Open alternatives: State health departments, CON (Certificate of Need) filings** | Free | Some states require public notice for certain healthcare facility changes | Medium — useful for ASC conversions and major clinic openings | Medium — state-dependent |

### Key finding: NPPES × SoS × county recorder as a free stack

The most accessible pre-formation detection pipeline that doesn't require CoStar/REIS is:

1. **SoS filings** → scan for new entity formations with healthcare keywords ("Management Services," "Healthcare Partners," "[Specialty] Alliance") in each state
2. **County recorder** → find lease assignments where the new guarantor matches a SoS entity from step 1
3. **NPPES NPI** → cross-reference addresses: do 3+ physicians previously at different addresses now share a common registered address matching the step-2 lease?

This three-source pipeline is free, automateable, and geographically bounded only by county recorder digitization quality (which is improving).

---

## 4. Depth / Repeatability Assessment

### Automation potential

**High for SoS + NPPES layers.** Both provide programmatic access. The bottleneck is county recorder data, which is fragmented across ~3,100 counties with wildly varying digitization levels. A practical automation approach would be:
- Build a SoS monitoring pipeline for 10–15 healthcare-dense states (TX, FL, CA, NY, IL, PA, OH, MD, MA, etc.)
- Cross-reference new entity names against NPPES address clusters
- Flag geographic metro areas where 3+ NPI-holding physicians change to a shared address under a newly formed SoS entity
- For flagged metros, manually review county recorder data for lease consolidation evidence

### Geographic resolution

Metro-level (5–10 mile radius) is the right granularity for detecting practice clustering within a service area. ZIP code or MSA-level analysis would be too broad — it misses the neighborhood-level clustering that distinguishes MSO roll-ups from organic practice relocations.

### False-positive rate

Moderate to high. Normal practice relocations, physician retirements, and mergers between two independent groups all produce lease changes. The signal-to-noise ratio requires:
- **Minimum threshold:** ≥3 independent practices changing to a common guarantor or address within a 12-month window
- **Exclusion filter:** practices merging without PE backing (look for PE-linked officer names in SoS filings)
- **Temporal filter:** lease changes clustered in a 3–6 month window (MSO formation involves coordinated lease actions, not organic staggered moves)

### The "guarantor entity" naming pattern

Newly formed MSO guarantors tend to follow recognizable naming conventions:
- `[Geo] + [Specialty] + Partners/Alliance/Healthcare/Management`
- `[Founder name] + Healthcare Holdings`
- Generic LLC/Management entities with no web presence

A heuristic classifier on these entity names (flagging "Holdings," "Management," "Partner," "Alliance" in newly formed SoS entities) combined with geographic lease clustering would significantly reduce false positives.

---

## 5. The Pre-Formation Ladder: Why CRE Aggregation Catches MSOs 6–12 Months Early

This angle directly supports the pre-formation spine argument (Argument 2). Here's the timeline:

| Phase | Signal | When detectable |
|---|---|---|
| **T-12 to T-6 months** | SoS entity filing for new MSO guarantor (e.g., "XYZ Medical Management, LLC") | **CRE layer picks this up** — entity exists before any clinical operation |
| **T-9 to T-3 months** | Lease assignments/consolidations under the new guarantor; MOB suite consolidations | **CRE layer — peak signal** — this is when the physical footprint is being assembled |
| **T-6 to T-1 months** | NPPES address changes reflecting new facility address | **NPPES alone would catch this here** — but 3–9 months after CRE signal |
| **T-3 to T-0 months** | Job postings for RCM staff, clinical directors, facility managers | **Traditional classifiers catch this** — 6+ months after first CRE signal |
| **T0** | Press release, PE investment announcement, SoF (Series A/Platform) | **Classifier baseline** — the entity is now fully visible |
| **T+6 months** | Website launch, LinkedIn presence, press coverage | **Too late for pre-formation** — the MSO is operational |

The CRE aggregation signal sits **6–12 months earlier** than the earliest classifier-detectable signals because real estate must be acquired, leased, and built before any clinical operation begins. The guarantor entity must be formed before it can sign leases. Both events occur before the MSO has a recognizable public identity.

**Bottom line:** A CRE aggregation detection system, even using only free public data (SoS filings + NPPES + digitized county records), catches MSO formation at the entity-creation and lease-execution phase — structurally before any website, LinkedIn job posting, or press release can exist. This is not a marginal improvement over classifiers; it is a different detection layer entirely, operating at a point in the MSO lifecycle where current approaches have zero coverage.

---

## 6. Assessment for the Publication

### Where this angle ranks on the spine arguments

**Pre-formation score:** High. CRE aggregation is a clean, structurally early signal that cannot be detected by any single-source classifier. It requires multi-source correlation (SoS × county recorder × NPPES).

**Intersection-based score:** Moderate. The angle itself is intersection-dependent — CRE data alone is not sufficient. But it's only one data source, not the multi-source convergence that defines the intersection argument (which requires ≥3 independent data types converging).

### Strengths
- Theoretically and practically grounded in real MSO formation timelines
- Supported by named examples (VillageMD, GI Alliance, United Urology Group)
- Feasible with a free data pipeline (SoS + NPPES + selected county recorders)
- Explicitly temporally prior to all classifier-detectable signals

### Weaknesses
- County recorder data fragmentation is the biggest operational barrier (~3,100 counties, varying digitization)
- False-positive rate from organic practice relocations requires careful thresholding
- Requires manual verification for at least the MVP stage (no fully automated county-recorder solution exists)
- Less "clean" than pure data-source approaches — the signal is probabilistic, not deterministic

### Complementarity
This angle is most powerful when combined with **Angle 05 (Form D × PE Hires × Vertical Concentration)** — SoS entity filings that identify the new MSO guarantor can be enriched with PE-backed officer tracking. A newly formed healthcare management entity with a PE-affiliated officer is a much stronger pre-formation signal than either data source alone.

---

## References

[^1]: Walgreens to Invest $5.2 Billion in VillageMD. https://www.villagemd.com/news/walgreens-to-invest-5.2-billion-in-villagemd
[^2]: SEC EX-99.1 Filing: Walgreens/VillageMD transaction. https://www.sec.gov/Archives/edgar/data/1618921/000119312521298778/d228463dex991.htm
[^3]: Walgreens and VillageMD to Open 40 New Primary Care Clinics. https://www.villagemd.com/press-releases/walgreens-and-villagemd-to-open-the-next-40-full-service-primary-care-clinics
[^4]: VillageMD Finalizes Acquisition of Summit Health-CityMD. https://www.villagemd.com/press-releases/villagemd-finalizes-acquisition-of-summit-health-citymd-creating-one-of-the-largest-independent-provider-groups-in-the-u.s
[^5]: Waud Capital Forms Partnership with TDDC to Create The GI Alliance. https://www.waudcapital.com/en/media/waud-capital-forms-partnership-with-tddc-to-create-the-gi-alliance/
[^6]: GI Alliance Makes 1st Acquisition of 2020 in San Antonio. https://www.beckersasc.com/gastroenterology-and-endoscopy/gi-alliance-makes-1st-acquisition-of-2020-in-san-antonio-4-insights/
[^7]: Chesapeake Urology Associates overview. OncLive, January 2013. https://www.onclive.com/view/a-united-front-chesapeake-urology-associates-puts-its-singular-spin-on-integrative-care
[^8]: Chesapeake Urology leases 17,000 sq ft in Buckingham Business Park. PR Newswire, December 21, 2015.
[^9]: Audax-backed United Urology Group buys Arizona Urology Specialists. PE Hub, December 5, 2019. https://www.pehub.com/audax-backed-united-urology-group-buys-arizona-urology-specialists/
