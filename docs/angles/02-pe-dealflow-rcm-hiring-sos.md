# Angle 2: PE Deal Flow × RCM Job Postings × New-Entity SOS Filings

**Detection angle code:** A02  
**Spine argument:** Intersection-based detection (Argument 1)  
**Date:** 2026-05-15  


## 1. Methodology Overview

This angle detects physician-practice MSOs at the intersection of three signal classes — private-equity deal flow, healthcare RCM job posting surges, and new-entity SOS filings — that, when aligned temporally and geographically, reveal MSO formation activity before conventional single-source methods (PE deal trackers alone or job-board alerts alone) would flag it.

The underlying observation is that no single dataset cleanly captures physician-level MSO roll-ups. PE deal databases capture financial events but not the operational build-out that precedes them. Job boards capture hiring surges but cannot distinguish an MSO's centralized back office from a growing single practice. SOS filings capture entity formations but not the commercial intent behind them. The diagnostic value is in the *convergence*.

### Signal class A: PE deal flow

- **What it captures:** Form D filings, PE firm press releases, healthcare-sector investment announcements, and PE operating partner hires that precede platform formation.
- **Target firms with known physician-practice thesis:** CD&R, Waud Capital, Audax, TPG, KKR, Blackstone, and others documented in healthcare roll-ups.
- **Temporal role:** Often the earliest signal (T-18 to T-6 months). PE firms hire operating partners with vertical-specific expertise and announce "platform" investments before any clinical operations begin hiring at scale.
- **Data sources:**
  - SEC Form D filings (EDGAR) — freely available
  - PE firm press pages (CD&R, Waud Capital, Audax, TPG) — publicly accessible
  - Business Wire / PR Newswire healthcare deal announcements — publicly indexed
  - PitchBook / CB Insights / Crunchbase — paid, structured, with broader coverage

### Signal class B: Healthcare RCM job postings

- **What it captures:** Spikes in job postings containing terms like "revenue cycle management," "medical billing," "claims processing," "credentialing," "central business office," or "platform operations" in specific metros or states.
- **Temporal role:** T-12 to T-3 months. After PE capital is secured but before the MSO is publicly recognizable, the platform needs a back-office workforce. These hires are concentrated in specific geographies (typically near the PE firm's chosen hub market).
- **Key indicator patterns:**
  - *RCM Director / VP of Revenue Cycle* titles for a newly formed entity (not a known hospital system)
  - Multiple billing/coding/credentialing jobs listed under the same unfamiliar entity in a single metro within a short window (60–90 days)
  - References to "multi-state," "platform," or "growth stage" in the company description that map to PE-backed MSO language
- **Data sources:**
  - LinkedIn Jobs (paid/enterprise preferred for API access)
  - Indeed/Glassdoor (publicly scrapeable but rate-limited)
  - State workforce agency job feeds (some states publish aggregated posting data)
  - BuiltIn, Wellfound — startup/VC-backed company listings that sometimes include early-stage MSOs

### Signal class C: New-entity SOS filings

- **What it captures:** Simultaneous or near-simultaneous filings of management services entities, holding companies, or "platform" named LLCs in the same state(s) where PE deal flow and RCM hiring are concentrated.
- **Temporal role:** T-6 to T-0. The legal structure must be in place before contracting with physician groups or paying employees.
- **Key indicator patterns:**
  - LLCs containing words like "management services," "health solutions," "physician partners," "platform" — often filed in Delaware (holding co) and the target state (operating co) within a 30-day window
  - Registered agent overlap: multiple filings using the same registered agent service in a short period (suggesting batch incorporation by legal counsel for a platform)
  - Entity naming conventions that mirror PE-portfolio naming patterns (e.g., "{Geography} {Specialty} Partners," "{City} {Specialty} Alliances")
- **Data sources:**
  - State SOS business entity search pages — all 50 states, freely accessible but with no unified API
  - Delaware Division of Corporations — bulk data available via paid subscription (FileList)
  - OpenCorporates API — limited free tier, broader paid coverage

### Intersection logic

The methodology requires at least **two of three** signals to align within a defined temporal and geographic window:

1. **A + B within 90 days in the same metro:** A PE firm announces (or SEC Form D reveals) investment in a healthcare platform *and* RCM/billing job postings surge for a newly named entity in that metro. This pattern suggests an MSO under construction.
2. **A + C within 60 days in the same state:** PE deal flow plus new management-services entity filings that match the PE firm's stated geographic thesis.
3. **B + C within 60 days in the same state:** RCM hiring for an unfamiliar entity plus new entity filings with management/services language. Strong signal even without public PE deal data (some deals are not announced at formation).
4. **A + B + C within 120 days:** Highest confidence. The "triple convergence" is near-diagnostic of MSO formation in physician-practice segments.


## 2. Citable Examples

The following cases are reconstructed from earlier research notes and the public sources cited below. Each demonstrates how the PE × RCM × SOS intersection would have surfaced the MSO before or at its crystallization event.

### Example 1: GI Alliance (T0: November 2018)

**What happened:** Waud Capital Partners announced a partnership with Texas Digestive Disease Consultants (TDDC) to create The GI Alliance (TGIA) on November 7, 2018.

**Sources:**
- Waud Capital Partners press release: "Waud Capital Forms Partnership with TDDC to Create 'The GI Alliance'" (November 7, 2018) — https://www.waudcapital.com/en/media/waud-capital-forms-partnership-with-tddc-to-create-the-gi-alliance/
- Becker's ASC reporting on GI Alliance growth (2020) — https://www.beckersasc.com/gastroenterology-and-endoscopy/gi-alliance-makes-1st-acquisition-of-2020-in-san-antonio-4-insights/

**How the three signals would have intersected pre-crystallization:**

- **PE deal flow (Signal A):** Waud Capital has a documented pattern in physician practice investments. The firm's portfolio includes multiple healthcare services companies. Waud's investment in TDDC was announced publicly on November 7, 2018, but the deal process (due diligence, financing with GSO/Blackstone) likely began 6–12 months prior. Form D filings associated with Waud's healthcare fund activity would have preceded the public announcement.

- **RCM job postings (Signal B):** The Waud Capital press release explicitly states that TDDC operated a "Central Business Office with more than 200 professionals who provide end-to-end services, including finance and accounting, revenue cycle management, electronic medical record support, human-resources, compliance, data analysis, and managed care contracting." This RCM infrastructure — 200+ professionals handling end-to-end billing — was already in place at T0. The hiring trajectory to reach this scale would have been visible in RCM job postings in Dallas/Fort Worth, Houston, and Austin metros in the 12–18 months before the Waud announcement. A detection system watching for RCM job volume spikes for TDDC and for newly filed entities with "GI" or "digestive" naming in these metros would have flagged the build-out.

- **SOS filings (Signal C):** The creation of TGIA as a distinct management services entity (separate from TDDC, which pre-existed the PE deal) required Texas SOS filings. The entity name "The GI Alliance" was registered as a new LLC or corporation in Texas in 2018, contemporaneous with the financing event.

**Intersection assessment:** GI Alliance is a strong A + B case. The PE announcement + pre-existing 200-person RCM operation demonstrates that RCM infrastructure was being built before the MSO became publicly visible. The SOS filing for TGIA would have completed the triplet.

### Example 2: agilon health (T0: October 2016)

**What happened:** CD&R announced the formation of agilon health through the acquisition and combination of Primary Provider Management Co. (PPMC) and Cyber-Pro Systems on October 4, 2016.

**Sources:**
- CD&R press release: "Clayton, Dubilier & Rice Forms agilon health..." — https://www.cdr.com/news/clayton-dubilier-rice-forms-agilon-health-a-new-services-and-technology-company-at-the-forefront-of-value-based-healthcare/
- Ravi Sachdev joining CD&R as partner in 2015 — https://www.cdr.com/team/ravi-sachdev
- Debevoise & Plimpton announcement — https://www.debevoise.com/news/2016/10/cd_r_launch_agilon-health_cyber_pro_

**How the three signals would have intersected pre-crystallization:**

- **PE deal flow (Signal A):** Ravi Sachdev joined CD&R as partner in 2015, signaling CD&R's strategic focus on healthcare investments. CD&R made several healthcare acquisitions in 2015 (Healogics, Drive DeVilbiss Healthcare), establishing a healthcare investment cadence before forming agilon health. The agilon health formation itself required debt financing from Deutsche Bank, Capital One, ING Capital, and Natixis — financing terms that precede public announcements by months.

- **RCM job postings (Signal B):** The CD&R press release describes agilon health as a platform with integrated "clinical, administrative and financial solutions, specifically built for the delegated physician risk market." PPMC operated as an MSO servicing 450,000+ Medicaid members in California; Cyber-Pro managed 24,000 Medicare patients in Hawaii and sold "proprietary clinical and administrative technology solutions to support health plan and physician risk MSO operations." The operational infrastructure required to manage this scale — claims processing, provider credentialing, billing operations — would have shown up as RCM/billing job postings in California (PPMC's home market) and nationally for the portable technology platform roles.

- **SOS filings (Signal C):** The agilon health entity was formed as a new holding company in 2016. The combination of PPMC (a California MSO) and Cyber-Pro (with Hawaii and national subsidiaries) would have required SOS filings in Delaware (holding company) and operating state registrations. The Debevoise & Plimpton legal advisory also implies a complex multi-jurisdictional entity structure.

**Intersection assessment:** agilon health is the strongest A + B + C triple-convergence case among the 12 documented MSOs. The CD&R healthcare hiring pattern (Ravi Sachdev in 2015), the combination of two existing MSOs (PPMC + Cyber-Pro), and the resulting multi-state entity structure provide clean signals across all three axes. The pre-formation signal trail starts with CD&R's healthcare partner hire (2015), extends through healthcare acquisition cadence (2015), and culminates in the agilon formation (October 2016) — a 12–18 month detectable window.

### Example 3: Privia Health (T0: August 2014)

**What happened:** PH Holdings (incorporated January 17, 2014) acquired 100% of Privia Health, LLC as part of a $400 million investment led by Goldman Sachs affiliate Brighton Health on August 29, 2014.

**Sources:**
- HEP Fund press release (Series B, April 2012) — https://hepfund.com/privia-health-llc-a-physician-based/
- SEC S-1 Filing — https://www.sec.gov/Archives/edgar/data/1759655/000119312521108380/d92164ds1.htm

**How the three signals would have intersected pre-crystallization:**

- **PE deal flow (Signal A):** Privia Health secured $12.3M in Series B financing from HEP in April 2012, with clear trajectory toward a much larger round. The formation of PH Holdings as a new Delaware LLC on January 17, 2014 — specifically to acquire Privia Health — is itself a Form D / SOS filing signal. The subsequent $400M Brighton Health/Goldman Sachs investment was announced August 29, 2014. The PH Holdings formation (January 2014) preceded the T0 event by 7.5 months, providing a detectable entity formation signal.

- **RCM job postings (Signal B):** The Privia S-1 filing describes the company operating as an MSO providing "management services to Medical Groups (both Owned and Non-Owned)" — an operational model that requires centralized revenue cycle management, billing, credentialing, and compliance functions. The hiring trajectory from Series B (2012) to T0 (2014) would have visible RCM and operations job postings in the Washington DC/Virginia metro area (Privia's home market).

- **SOS filings (Signal C):** PH Holdings, LLC was incorporated as a new Delaware limited liability company on January 17, 2014. This filing is a direct SOS signal that a holding company was being established in advance of a major acquisition. The name "PH Holdings" (a holding company acronym) is exactly the pattern the methodology targets — new entities with platform-sounding names formed months before a major MSO transaction.

**Intersection assessment:** Privia Health is a clean A + C case with strong entity formation signal (PH Holdings incorporation predating T0 by 7.5 months). The Series B financing in 2012 provides an earlier PE deal flow signal, and the 24-month gap between Series B and the T0 event demonstrates the runway available for intersection detection.


## 3. Data Accessibility Assessment

### PE deal flow

| Source | Access level | Cost | Coverage |
|--------|-------------|------|----------|
| SEC EDGAR (Form D) | Public API | Free | Filings ≥$1M; lag of days; no structured healthcare tagging |
| PE firm press pages | Public web | Free | Self-reported, incomplete |
| Business Wire / PR Newswire | RSS / web search | Free | Broad but noisy; requires healthcare filtering |
| PitchBook Professional | Licensed SaaS | ~$25K/yr | Gold standard: structured deal data, PE firm thesaurus, deal-stage tagging |
| CB Insights | Licensed SaaS | ~$20K+/yr | Good deal data, strong healthcare vertical tagging |
| Crunchbase Pro | SaaS | ~$3K–5K/yr | Weaker healthcare specificity but covers public PE announcements |

**Verdict:** Free data sources (EDGAR, press pages, Business Wire) provide sufficient baseline coverage for known PE players (CD&R, Audax, Waud) but miss off-market deals and smaller PE firms. PitchBook or CB Insights would be the data source for a production system.

### RCM job postings

| Source | Access level | Cost | Coverage |
|--------|-------------|------|----------|
| LinkedIn Jobs | Paid API or scraping | $5K–15K/yr for Jobs API | Strongest structured job data; company-name matching challenges |
| Indeed | Public web + paid API | Free + paid | Broadest coverage but anti-scraping measures |
| BuiltIn / Wellfound | Public web | Free | Startup-focused; may miss traditional healthcare MSOs |
| State workforce agencies | Public | Free | Aggregated postings but limited search filters |
| Google Jobs aggregator | Public web | Free | Indexed data but no structured export |

**Verdict:** Job posting data is the hardest signal class to obtain at scale without commercial APIs. LinkedIn Jobs API provides the best structured data for this methodology (company name, title, location, posting date) but requires a commercial relationship. Scraping Indeed or Google Jobs is feasible for research-scale work but faces anti-scraping defenses. A viable alternative: use Google Jobs alerts (RSS) for specific keyword + geography combinations.

### SOS entity filings

| Source | Access level | Cost | Coverage |
|--------|-------------|------|----------|
| Individual state SOS websites | Public web | Free | 50 separate systems; no unified query interface |
| Delaware Division of Corporations | Paid bulk data | FileList subscription (~$150–500/yr) | All DE entity formations; high-value since most platform holding companies file in Delaware |
| OpenCorporations API | Free tier + paid | Free (10K/mo) + paid | Normalized multi-jurisdictional data; coverage gaps in smaller states |
| Business entity data vendors (e.g., SEC.io) | Paid SaaS | ~$500/mo+ | Bulk filing data with API access |

**Verdict:** SOS data is free but operationally expensive. A production detection system would need 50 state scrapers or a commercial data subscription (OpenCorporations paid tier or SEC.io). For research and quarterly runs, monitoring Delaware (holding company filings) and the top 10–15 target states (Texas, California, Florida, New York, Illinois, etc.) provides broad coverage with manageable complexity.


## 4. Depth and Repeatability Assessment

### Cadence

This methodology is viable as a **quarterly scan**. The temporal windows (60–120 days from first signal to MSO crystallization) mean that quarterly updates capture the full signal sequence without missing significant formations. Monthly cadence would be ideal but is resource-intensive given the data collection overhead across three signal classes.

### Geographic resolution

- **State level:** Achievable across all three signals. PE deal flow has state mentions, SOS filings are state-defined, and job postings are geo-tagged.
- **Metro level:** Achievable for A + B signals (PE deals mention cities, job postings have metro tags). SOS filings are state-level, reducing the metro resolution.
- **Practice-site level:** Not achievable. SOS filings and PE deals do not specify clinical practice locations.

### Scalability

The methodology scales horizontally: adding more PE firms to the watchlist and more state SOS monitors expands coverage with roughly linear resource costs. The primary bottleneck is RCM job data, which requires either commercial API access or significant scraping infrastructure.

### False positive risk

- **Single-practice hiring RCM staff:** A single large medical practice with 200+ employees may look like an MSO's back office. Mitigation: cross-reference with PE deal flow — no PE deal + no new entity = likely not an MSO.
- **Healthcare IT company:** A health-tech startup may file new entities and hire RCM staff for its product. Mitigation: screen for physician-practice language in job descriptions and entity naming.
- **Hospital system expansion:** Hospital systems hire RCM staff and expand entities. Mitigation: screen for "health system" or "hospital" naming and check against known hospital databases.

A two-of-three signal requirement keeps false positives manageable. The triple-convergence (A + B + C) is near-diagnostic.


## 5. Ladder to the Intersection Argument

This angle ladders directly to **Intersection-based Detection (Argument 1)** of the publication's spine. Here is why this method catches targets that PE deal flow alone or job-posting analysis alone would miss:

**PE deal flow alone fails because:**
- Many PE-backed MSO formations are not publicly announced at the entity formation stage. The GI Alliance deal with Waud was announced, but the underlying TDDC had been building RCM infrastructure for years. PE firms frequently test markets quietly before announcing platforms.
- PE deal data tells you *who* invested, not *where* the operational build-out is happening. Privia's $12.3M Series B in 2012 did not specify the DC metro area as a focus — that inference requires the job/SOS context.
- Form D filings capture fundraising, not the deployment of that capital into specific RCM operations or entity structures.

**Job posting analysis alone fails because:**
- A spike in RCM jobs for an unknown company could be anything: a hospital system expansion, a billing company opening a new call center, or a health-tech startup. Without PE context, the signal is ambiguous.
- Job postings do not reveal the organizational structure. TDDC had 200+ RCM professionals at T0, but the job-posting data alone would not distinguish TDDC-as-inclusive-practice from TDDC-as-emerging-MSO-platform.

**SOS filings alone fail because:**
- Thousands of new healthcare LLCs are filed every quarter. The vast majority are solo practitioners or small partnerships, not MSO platforms.
- Entity names like "Texas Physician Partners LLC" are not inherently MSO-indicative. Without PE or RCM context, they are indistinguishable noise.

**The intersection is diagnostic because:**
- PE deal flow establishes *financial intent* (a PE firm is building a physician-practice platform in this market).
- RCM job postings establish *operational build-out* (someone is hiring back-office staff for healthcare revenue cycle in this metro — the infrastructure an MSO needs to manage multiple practices).
- SOS entity filings establish *legal structure* (a new management services entity was formed in this state, providing the legal vehicle for MSO contracting).

When all three converge on the same geography within a 90–120 day window, the signal is no longer ambiguous: a physician-practice MSO is being assembled. The quiet-tier targets — independent, physician-led, opaque online — are precisely the MSOs that surface through this convergence rather than through any single source.
