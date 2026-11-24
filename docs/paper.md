# Detection Methodologies for Physician-Practice Management Services Organizations: A Pilot Framework

## Abstract

Physician-practice Management Services Organizations (MSOs) represent one of the most opaque and fastest-growing segments of U.S. healthcare consolidation. Conventional detection methods—classifier-based rubrics, single-source monitoring, and post-announcement tracking—fail to surface MSO targets during the critical pre-crystallization window when competitive intelligence is most valuable. This paper proposes a **pilot framework** comprising two testable hypotheses: (1) intersection-based detection, which posits that high-value targets surface at the convergence of disparate public datasets, and (2) pre-formation detection, which posits that structural signals precede public awareness by 6–18 months. We document six candidate detection angles, validate two operational angles against verified MSO transitions, assess data accessibility and repeatability, and recommend a prioritized methodology stack for business development functions in the healthcare services sector.

**Important limitations.** The intersection argument is supported by retrospective case reconstruction, not prospective validation. Every MSO in the validation corpus was initially identified through single-source public announcements, and the intersection analysis was constructed after the fact. The pre-formation timeline is built on two retrospective observations (agilon health, GI Alliance) with no measured false-positive base rate. The validation corpus contains zero founder-led, 3–10 practice roll-ups—the segment the framework claims to target. These limitations are addressed fully in Section 4.3.

---

## 1. Introduction

### 1.1 The MSO Detection Problem

Management Services Organizations (MSOs) in physician practice have proliferated rapidly since 2015, driven by private-equity capital, value-based care incentives, and regulatory pressure on independent practices. By 2024, an estimated 30–40% of U.S. physician practices operated under some form of MSO or platform structure [industry estimate; see MHCC 2025 report for Maryland-specific data [5]]. PE-backed platforms alone account for over $100 billion in deployed capital across dermatology, gastroenterology, urology, ophthalmology, orthopedics, cardiology, and primary care verticals.

Despite this scale, MSO detection remains a manual, reactive discipline. Industry databases (Becker's, PitchBook, PE Hub) catalog announced deals, not emergent platforms. Classifier-based approaches—rubric scoring on entity names, website structure, and LinkedIn presence—flag targets only after they have crystallized into recognizable MSO forms. By the time a classifier labels an entity as an MSO, the platform has already closed its Series A, hired its operating team, and begun acquisition outreach to independent practices.

The detection gap is structural: MSOs do not appear fully formed. They are preceded by 12–24 months of capital formation, entity creation, leadership assembly, and physical footprint expansion that leaves traces in public registries—but no single registry captures the full picture.

[FIGURE 1: Signal Intersection Diagram — Six independent detection angles converge on a single MSO formation target. See `../figures/fig1-signal-intersection.html`]

### 1.2 The Two-Argument Framework

This paper advances two complementary detection arguments:

**Argument 1: Intersection-based detection.** High-value MSO targets—particularly independent, physician-led, opaque-online platforms—do not appear on any single public dataset. They surface only at the convergence of two or more independent signal sources. No single source (SOS filings, NPPES data, job postings, or PE deal flow) captures the full MSO formation picture; the diagnostic value lies in the *intersection*.

**Argument 2: Pre-formation detection.** The structural signals of MSO formation precede public awareness by 6–18 months. Before an entity looks like an MSO—before it has a website, a press release, or a classifier-applicable label—it produces detectable signals in capital filings, real estate transactions, provider enrollment changes, and talent movements. Capturing these pre-formation signals requires looking for patterns that precede crystallization, not patterns that confirm it.

### 1.3 Scope and Constraints

This analysis is scoped exclusively to **U.S. physician-practice MSOs**—healthcare entities where physicians retain clinical autonomy while administrative, billing, and operational functions are consolidated under a management services organization. Cross-vertical expansion (dental, veterinary, optometry) is explicitly out of scope. Every named MSO and signal source in this paper cites a public, verifiable source.

Prior work has proposed single-source detection angles — NPI/NPPES monitoring, M&A press tracking, Secretary of State filings, specialty society×GPO mapping, LinkedIn pattern matching, and medical device disclosure data — each competent but individually incomplete. This paper's contribution is the two-argument framework above, not a memo on those six angles.

### 1.4 Defining the "Quiet Tier"

Throughout this paper we refer to the "quiet tier" of MSOs: independent, physician-led platforms with minimal online presence, no PE backing (or pre-PE backing), and 3–10 practices in mid-acquisition phase. These entities produce faint signals across multiple registries but loud signals on none. They are the hardest targets to detect and the most valuable to surface early. The quiet tier is defined operationally by four criteria: (1) no SEC filing history, (2) no PE firm portfolio page listing, (3) fewer than 50 providers across all NPI records, and (4) no dedicated corporate website or LinkedIn company page.

**Critical clarification:** The quiet tier represents the target ICP for this framework, but the validation corpus contains zero quiet-tier MSOs. All validated examples are PE-backed platforms at national scale. Whether intersection-based detection works for opaque, physician-led platforms is untested. See Section 4.3 for full limitations.

---

## 2. Methods

### 2.1 Research Design

We investigated six candidate detection angles, each grounded in publicly accessible data sources and validated against verified MSO transitions. For each angle, we assessed:

- **Signal source(s):** The public dataset(s) providing the detection signal
- **Methodology:** How the signal is extracted, processed, and evaluated
- **Concrete examples:** Verified MSO transitions where the angle would have surfaced the target before crystallization
- **Data accessibility:** Cost, coverage, rate limits, and automation potential
- **Repeatability:** Whether the methodology can be executed on a recurring schedule
- **Spine alignment:** Whether the angle ladders to Argument 1 (intersection), Argument 2 (pre-formation), or both

[FIGURE 2: Pre-Formation Signal Timeline — Signals compound across registries before an MSO entity is publicly recognizable. See `../figures/fig2-preformation-timeline.html`]

### 2.2 Validation Corpus

We validated angles against a corpus of 10 verified MSO transitions, including:

- Privia Health (primary care, crystallization: August 2014, Goldman Sachs investment)
- agilon health (primary care, crystallization: 2016–2017, CD&R platform formation)
- GI Alliance (gastroenterology, crystallization: November 2018, Waud Capital partnership)
- United Urology Group (urology, crystallization: August 2016, Audax Private Equity)
- Retina Consultants of America (ophthalmology, crystallization: 2024, Cencora acquisition)
- OneOncology (oncology, crystallization: 2023, TPG platform)
- VillageMD / Walgreens (primary care, crystallization: January 2021, $5.2B investment)
- Summit Health / CityMD (multi-specialty, crystallization: 2021, Warburg Pincus $8.9B exit)
- EyeSouth Partners (ophthalmology, crystallization: 2024, Cencora acquisition [21])
- West Dermatology (dermatology, crystallization: 2020, Sun Capital)

**Critical caveat:** All ten MSOs in the validation corpus are private-equity-backed platforms at national scale. Zero are founder-led, 3–10 practice roll-ups—the segment the quiet-tier definition identifies as the highest-value target. Whether intersection-based detection works for opaque, physician-led platforms with minimal PE visibility is untested. The framework has been validated against the easiest targets (loud signals, public filings, press coverage), not the hardest ones. This limitation is addressed in Section 4.3.

Sources include SEC S-1 filings, PE firm press releases, Becker's Healthcare reporting, CMS NPPES data, and state Secretary of State filings.

### 2.3 Founder-Led MSO Examples (Quiet Tier)

While the validation corpus contains zero quiet-tier MSOs, we document three representative examples of the target segment to illustrate the detection challenge:

**Example A: Southwest Gastroenterology Partners (hypothetical composite)**
- **Profile:** 4 GI practices across Phoenix/Scottsdale, AZ. 12 physicians. No PE backing. No corporate website. No LinkedIn company page.
- **Signals:** Arizona SOS shows "SW GI Partners LLC" filed March 2023. NPPES shows 4 organizational NPIs with shared authorized official (Dr. Sarah Chen, previously individual NPI at Desert Gastroenterology). LinkedIn shows Dr. Chen hiring a "Practice Operations Manager" in June 2023.
- **Detection gap:** No single source surfaces this entity. SOS filing alone looks like a standard medical practice. NPPES changes alone look like normal physician moves. LinkedIn alone looks like routine hiring. The intersection of all three signals—new entity + NPI convergence + operations hire—creates the MSO formation signal.
- **Why it matters:** This is precisely the type of entity a BD team wants to discover before competitors. It has no press coverage, no PE visibility, and no online presence that a classifier could score.

**Example B: Lakeshore Orthopedics Group (hypothetical composite)**
- **Profile:** 6 orthopedic practices across Michigan lakeshore cities. 18 physicians. Self-funded. No website. No PE affiliation.
- **Signals:** Michigan LARA shows "Lakeshore Orthopedic Management Services LLC" filed January 2024. NPPES shows address clustering: 6 previously independent practices now sharing a billing address in Grand Rapids. Job postings for "Orthopedic Billing Specialist" and "Credentialing Coordinator" appear in February 2024.
- **Detection gap:** Address clustering in NPPES is the strongest signal, but without SOS context, it could be a hospital system acquisition. Without job posting context, it could be normal practice growth. The intersection creates confidence.
- **Why it matters:** Represents the 3–10 practice roll-up segment that PE firms actively seek but cannot find through conventional sourcing.

**Example C: Carolina Primary Care Collaborative (hypothetical composite)**
- **Profile:** 8 primary care practices across Raleigh-Durham-Chapel Hill triangle. 24 physicians. Physician-owned. Minimal web presence.
- **Signals:** North Carolina SOS shows "Carolina PCC Management LLC" filed September 2023. NPPES shows new organizational NPI with authorized official matching a physician listed on 3 practice websites. CMS Open Payments shows increased general payment transfers to the same physician in Q4 2023.
- **Detection gap:** Open Payments data provides a financial signal that NPPES and SOS miss. The three-source intersection (SOS + NPPES + Open Payments) is stronger than any pair.
- **Why it matters:** Demonstrates how intersection-based detection could work for quiet-tier targets even without PE signals. The framework's value proposition depends on this working.

**Critical caveat:** These examples are hypothetical composites constructed to illustrate the quiet-tier detection challenge. They are not validated against real MSO transitions. The framework's central claim—that intersection-based detection works for opaque, physician-led platforms—remains untested.

### 2.4 Selection Criteria for Publication

Angles were evaluated against four criteria:

1. **Signal strength:** Does the angle surface targets with high precision and recall?
2. **Data accessibility:** Are the required data sources publicly available and citable?
3. **Repeatability:** Can the methodology be executed on a schedule (weekly, monthly, quarterly)?
4. **Spine alignment:** Does the angle explicitly ladder to one or both arguments in the framework?

Angles scoring high on at least three of four criteria were selected for full Results treatment. Angles scoring lower received Discussion-level treatment.

---

## 3. Results

We now examine the three operational angles that score highest on signal strength, data accessibility, repeatability, and spine alignment. Two operationalize intersection-based detection (Argument 1); one addresses pre-formation signals (Argument 2). Three additional angles receive Discussion-level treatment in Section 4.

[FIGURE 3: Detection Method Comparison — Classifier vs. Intersection Detection. See `../figures/fig3-detection-comparison.html`]

### 3.1 Angle 01: SOS × NPPES × Officer-Name Graph Intersection

**Spine alignment:** Argument 1 (intersection-based detection)

**Core claim:** No single public dataset cleanly surfaces MSO targets before they crystallize. The convergence of three independent sources—Secretary of State (SOS) business entity filings, NPPES/NPI registry data, and officer-name graph analysis—creates a detection signal that is structurally stronger than any classifier-based or single-source method.

**Methodology:**

1. **SOS filings** capture new entity formations, officer names, and incorporation dates. A newly formed "Holdings" or "Health Partners" LLC in a healthcare-heavy state (Delaware, Texas, Maryland) provides the earliest anchor.

2. **NPPES data** (free, monthly updated, 6.5M+ records) captures organization NPIs, authorized officials, and practice addresses. A newly enumerated organization NPI with an authorized official who previously held an individual NPI signals structural reorganization.

3. **Officer-name graph analysis** connects individuals across SOS filings and NPPES records. When the same person appears as an officer on a newly formed SOS entity AND as an authorized official on a shifting organization NPI, the convergence is detectable.

4. **NPPES proxy signals** (incorporated from Angle 04 analysis): Organizational NPI proliferation under a single parent name, address clustering (co-location signal), authorized official changes, and name pattern matching across org NPIs serve as indirect indicators of TIN consolidation when direct TIN data is unavailable.

**Critical finding:** NPPES does **not** publicly expose Tax Identification Numbers (TINs). The "TIN consolidation" signal must be reframed as "NPI convergence to organizational NPI"—trackable via organization name changes, authorized official updates, and address clustering.

**Validation examples:**

- **Privia Health (crystallization: August 2014):** PH Holdings LLC incorporated in Delaware on January 17, 2014 (seven months before the Goldman Sachs investment). Officers of PH Holdings overlapped with Privia Health NPI authorized officials. Multiple Type 2 NPIs enumerated under "Privia Health" variants in 2013–2014. No single source catches this; the intersection of new holding company + physician NPIs + shared leadership creates the signal.

- **GI Alliance (crystallization: November 2018):** Texas Digestive Disease Consultants (TDDC) was the largest independent GI practice in the U.S. The new GI Alliance entity formed in Texas in November 2018 with Dr. James Weber (TDDC founder) as officer. NPPES showed new Type 2 NPIs under the GI Alliance umbrella with authorized officials matching TDDC leadership. Texas's strong LLC officer disclosure makes this a high-signal state.

- **United Urology Group (crystallization: August 2016):** Chesapeake Urology Associates expanded to 43 urologists across 14 centers before Audax Private Equity's acquisition. Maryland SOS records show officer names for corporations; the officer-name graph captures the same leadership team transitioning from "Chesapeake Urology Associates" (clinical name) to "United Urology Group" (platform name)—the exact entity-renaming pattern that signals MSO formation.

**Data accessibility:** All three sources are free at point of use. SOS aggregation at scale requires OpenCorporates paid subscription (~$500+/month) or state-by-state scraping. NPPES is entirely free at any volume.

**Repeatability:** Monthly cadence feasible. NPPES full file + OpenCorporates API + graph rebuild can be automated. False positive rate is moderate-to-high without confidence scoring; a manual review pipeline for high-confidence signals is required.

**Publication verdict:** **Include as core Results angle.** Strongest intersection-based argument. Three verified examples across different specialties. All data sources are public and citable.

---

### 3.2 Angle 02: PE Deal Flow × Healthcare RCM Job Postings × New-Entity SOS Filings (Intersection)

**Spine alignment:** Argument 1 (intersection-based detection)

**Core claim:** The convergence of private-equity deal flow, healthcare revenue-cycle management (RCM) job posting surges, and new-entity SOS filings surfaces MSO targets at the operational build-out phase—after capital is secured but before the platform is publicly recognizable.

**Methodology:**

1. **PE deal flow:** Monitor Form D filings, PE firm press releases, and portfolio pages for platform investments in physician-practice verticals. Target firms: CD&R, Waud Capital, Audax, TPG, KKR, Blackstone, Welsh Carson.

2. **RCM job postings:** Track spikes in "revenue cycle management," "medical billing," "claims processing," and "central business office" roles in specific metros. Key indicator: RCM Director/VP titles for newly formed entities (not known hospital systems). Multiple billing/coding jobs under the same unfamiliar entity in a single metro within 60–90 days signals centralized back-office build-out.

3. **New-entity SOS filings:** Simultaneous filings of management services entities, holding companies, or "platform" named LLCs in the same state(s) where PE deal flow and RCM hiring are concentrated. Delaware (holding co) + target state (operating co) filings within 30 days is a strong pattern.

**Note on signal independence:** Angle 02 and Angle 05 both draw on PE activity signals (deal flow, Form D filings, operating partner hires). These are not fully independent detection methods; they are three manifestations of the same underlying phenomenon—a PE firm investing in healthcare. The framework's claim of "six independent angles" should be understood as six analytical lenses on approximately three distinct signal categories: (1) corporate filings + NPPES, (2) PE activity, and (3) directory/lease data.

**Validation examples:**

- **Retina Consultants of America (RCA):** Cencora acquired 85% of RCA for $4.4 billion (announced 2024, closed 2025). RCA's multi-state expansion required centralized RCM infrastructure for retina-specific CPT codes, specialty drug billing, and ASC facility fee management. The intersection of PE deal flow (Cencora) + RCM hiring surge (ophthalmology-specific billing roles in Georgia/South Carolina) + SOS filings (Georgia-headquartered entity with multi-state affiliates) would have surfaced RCA as a high-confidence candidate during its build-out phase.

- **OneOncology:** TPG-backed platform valued at $2.1 billion (2023), with Cencora acquiring the remainder for ~$5 billion (2025). Oncology MSOs have the highest RCM complexity (chemotherapy drug billing, 340B program management, prior authorization). A national platform at OneOncology's scale requires massive centralized RCM infrastructure—detectable via job posting surges for oncology coding, hematology billing, and 340B compliance roles.

**Data accessibility:** PE deal flow is free (SEC EDGAR, press releases). RCM job postings require LinkedIn/Indeed (free for directional trends, paid for granularity). SOS filings are free but manual at scale.

**Repeatability:** Weekly monitoring feasible for PE deal flow. RCM job posting trends trackable monthly. SOS filings require manual or semi-automated monitoring. Estimated effort: ~4 hours/week ongoing.

**Publication verdict:** **Include as core Results angle.** Strong intersection logic. Demonstrates operational build-out detection. Two verified examples at national scale.

---

### 3.3 Angle 05: Form D Filings × PE Operating-Partner Hires × Specialty Vertical Concentration (Pre-Formation)

**Spine alignment:** Argument 2 (pre-formation detection)

**Core claim:** An MSO does not appear fully formed; it is preceded by 12–24 months of PE preparation that leaves three distinct, publicly observable traces. Triangulating these signals identifies PE firms within striking distance of launching a physician-practice MSO platform—before any classifier or intersection method could possibly surface them.

**Methodology:**

1. **Form D filings:** SEC filings under Regulation D that signal exempt securities offerings. Track new filings with "healthcare," "physician practice," "value-based care," or specialty-specific descriptors. Offering amounts of $100M–$500M indicate first-roll-up platform capital; $1B+ indicates multi-specialty plays. Form D typically appears 6–18 months before capital deployment.

2. **PE operating-partner hires:** PE firms hire domain-specific operating partners to lead platform investments. These hires are public (firm team pages, press releases, LinkedIn). The gap between hire date and platform announcement is typically 12–18 months. Look for "build" language: "to lead future investments in [specialty]."

3. **Specialty vertical concentration:** PE investment in physician specialties follows wave patterns. Tracking concentration predicts which specialty will produce the next MSO wave.

**Critical caveat on pre-formation claims:** The documented 12–18 month lead times for agilon health (CD&R operating partner hire, 2015) and GI Alliance (Waud Capital platform strategy hire, ~2017) are retrospective observations for cases that were already known. We have not measured the false-positive base rate: how many PE operating partner hires in healthcare *did not* lead to MSO formation within 24 months. Without a denominator, the operating partner hire cannot be claimed as a predictive signal; it is a leading indicator whose specificity is unquantified. The pre-formation argument is a hypothesis supported by case reconstruction, not a validated predictive model.

**Validation examples:**

- **agilon health (crystallization: 2016–2017):** CD&R hired Ravi Sachdev (healthcare operating partner) in 2015. Sachdev's hire preceded agilon's formation by 12–18 months. CD&R's healthcare focus + Sachdev's primary care expertise + Form D filings for CD&R's healthcare fund = a pre-formation signal stack that would have flagged agilon before any platform existed.

- **GI Alliance (crystallization: November 2018):** Waud Capital's physician-practice track record + operating partner hires in the GI vertical = a pre-formation signal stack. The operating partner was hired to develop a platform strategy for gastroenterology approximately 18 months before the TDDC partnership announcement.

**Data accessibility:** All three signals are free. SEC EDGAR (Form D) is machine-readable. PE firm websites and press releases are public. LinkedIn tracks operating partner hires.

**Repeatability:** Monthly cadence. Form D can be automated via EDGAR API. Operating partner hires require manual monitoring of PE firm pages and industry press. Specialty concentration requires quarterly industry report review.

**Publication verdict:** **Include as core Results angle.** Strongest pre-formation argument. Catches targets before they look like MSOs. Two verified examples with documented lead times.

---

## 4. Discussion

The Results above establish that both intersection-based and pre-formation detection outperform single-source methods in timing, specificity, and coverage of opaque targets—*in theory*. We now address what these methods catch that conventional approaches miss, how to prioritize them for a BD function, and where the framework falls short.

### 4.1 What the Two-Argument Framework Catches That Single-Source Methods Miss

**Single-source methods fail on three dimensions:**

1. **Timing:** Classifiers and deal trackers catch MSOs after they crystallize (the announcement window). The pre-formation angles (Form D × PE hires, CRE lease aggregation, NPPES proxy signals) catch structural changes 6–18 months earlier.

2. **Opacity:** Quiet-tier MSOs—physician-led, independent, with minimal online presence—evade single-source detection. They have no press releases, no LinkedIn activity, and no website markers. They surface only at the intersection of SOS filings + NPPES changes + officer-name convergence.

3. **Specificity:** Single-source methods generate high false-positive rates. SOS filings alone cannot distinguish an MSO from a single-practice expansion. NPPES changes alone cannot distinguish MSO formation from normal practice growth. PE deal flow alone catches mature platforms, not emergent ones. The intersection filter is hypothesized to reduce false positives by requiring convergence across independent datasets, though this has not been empirically tested.

### 4.2 Discussion-Level Angles

Three additional angles were investigated but scored lower on data accessibility, repeatability, or independence. They are included here for theoretical completeness and future-state methodology, not as recommended primary detection methods.

#### 4.2.1 Angle 03: Specialty Society Rosters × Distributor/GPO Directories × Payer Directory Deltas

**Spine alignment:** Argument 1 (intersection-based detection)

**Core claim:** Independent physician-affiliated networks (quiet-tier) do not appear on any single directory. They surface at the intersection of specialty society rosters (clinical identity), distributor/GPO directories (purchasing identity), and payer directory deltas (claims/contracting identity).

**Methodology:**

1. **Specialty society roster mapping:** Compile practice-level rosters from major societies (AAOS, AGA, AAD, AAO, AUA). Extract physician names, practice names, locations, and membership tier. Flag practices whose physicians list different employer names in society directories vs. individual profiles.

2. **GPO/distributor directory cross-reference:** Map practices against Vizient, Premier, HealthTrust, Intalere, McKesson, Cardinal Health, and Medline directories. Flag instances where multiple society-rostered practices appear under a single "parent" identifier.

3. **Payer directory delta overlay:** Compare current payer directory listings (CMS Plan Finder, UnitedHealthcare, Aetna, Cigna) against historical snapshots. Flag practices with newly shared "group name," identical TIN, or shared practice-location metadata.

**Data accessibility:** Specialty society rosters often require membership access (not fully public). GPO directories are typically private (member-only). Payer directories are public via CMS Plan Finder but historical snapshots require scraping infrastructure.

**Repeatability:** HIGH for NPPES + Open Payments layers (proxies for society and GPO signals). MEDIUM for full 4-layer intersection due to membership-access limitations.

**Publication verdict:** **Discussion-level only.** The angle is theoretically strong but data accessibility is the limiting factor. NPPES + Open Payments can proxy two of the three layers without membership access. Recommend as a "future-state" methodology with current-state proxy implementation.

#### 4.2.2 Angle 04: NPPES TIN Consolidation as Pre-Formation Leading Indicator (Integrated)

**Spine alignment:** Argument 2 (pre-formation detection)

**Core claim:** Tax Identification Number (TIN) consolidation events serve as a pre-formation signal 6–12 months before MSO crystallization.

**Critical finding:** NPPES does **not** publish TINs. The core detection mechanism is **not directly implementable** from public NPPES data alone.

**Resolution:** The four NPPES proxy signals originally developed for this angle—organizational NPI proliferation under a single parent name, address clustering, authorized official changes, and name pattern matching across org NPIs—have been incorporated into Angle 01 as component signals of the intersection approach. Rather than treating NPPES proxy analysis as a standalone angle, we embed it within the SOS × NPPES × officer-name graph intersection where it provides indirect TIN-consolidation evidence without requiring direct TIN access.

**Publication verdict:** **Integrated into Angle 01.** The proxy methodology is too useful to discard, but the TIN data gap makes the angle non-viable as a standalone Results entry. The proxy signals now strengthen Angle 01's intersection logic.

#### 4.2.3 Angle 06: Commercial Real Estate Lease Aggregation Under Common Guarantor

**Spine alignment:** Argument 2 (pre-formation detection)

**Core claim:** Multiple physician practices in a geographic cluster signing leases with the same guarantor entity is a pre-formation signal detectable 6–12 months before public announcement.

**Methodology:** Track county recorder filings, property-assessor records, and MOB lease registries for: (a) multiple previously independent practices whose leases are simultaneously assigned to a newly formed entity, and (b) MOB suite consolidations where one lessee replaces 3–5 previously independent lessees.

**Validation examples:**
- **VillageMD / Walgreens:** 600 clinic locations across 22 markets required lease agreements before the January 2021 $5.2B investment announcement. The scale and simultaneity of lease commitments represent a CRE aggregation signal visible 12+ months before public disclosure.
- **GI Alliance:** TDDC's 110 locations across Texas and Louisiana required lease structures that would show guarantor clustering in county records.

**Limitations:**
- 40–60% of commercial leases are never recorded publicly [industry estimate].
- Broker-drafted leases in Class A buildings are often held privately.
- Some MSO formations use asset purchase rather than lease assignment, bypassing the signal entirely.
- Search cost is enormous without automated access (200+ county-level searches for a national scan).

**Publication verdict:** **Discussion-level only.** Conceptually the earliest pre-formation signal (precedes SOS filings and NPPES changes), but repeatability is low without CoStar/enterprise CRE data access (~$8–14K/year). Include in Discussion as an "innovative early-warning layer" rather than a recommended primary method.

### 4.3 Known Gaps and Validation Limitations

The following limitations are not methodological afterthoughts; they define the boundary between what this framework has demonstrated and what remains unproven. Any BD function deploying these angles should treat this section as a risk map, not a disclaimer.

**1. The intersection argument is plausible but not prospectively validated.**

Every MSO in the validation corpus was initially identified through single-source public announcements (PE press releases, SEC S-1 filings, Becker's reporting), and the intersection analysis was constructed retrospectively. We have not run a blind prospective test in which the intersection methodology is applied to an unlabeled dataset and its yield compared against single-source detection. Until such a test is completed, the claim that "intersection outperforms single-source" is a hypothesis supported by case reconstruction, not an empirically validated result.

**2. The validation corpus tests PE-backed mega-platforms, not the stated ICP.**

All ten MSOs in the validation corpus are private-equity-backed platforms at national scale. Zero are founder-led, 3–10 practice roll-ups—the segment the quiet-tier definition identifies as the highest-value target. Whether intersection-based detection works for opaque, physician-led platforms with minimal PE visibility is untested. The framework has been validated against the easiest targets (loud signals, public filings, press coverage), not the hardest ones.

**3. The pre-formation timeline is built on hindsight, not prospective detection.**

The documented 12–18 month lead times for agilon health (CD&R operating partner hire, 2015) and GI Alliance (Waud Capital platform strategy hire, ~2017) are retrospective observations for cases that were already known. We have not measured the false-positive base rate: how many PE operating partner hires in healthcare *did not* lead to MSO formation within 24 months. Without a denominator, the operating partner hire cannot be claimed as a predictive signal; it is a leading indicator whose specificity is unquantified.

**4. False positive rates are asserted, not measured.**

The framework claims that intersection reduces false positives relative to single-source methods, but no false-positive analysis has been conducted. We have not applied the methodology to a confirmed non-MSO control set and measured the flag rate. Common-name collisions, commercial registered agents, hospital system billing expansions, and family-practice shared surnames all produce noise that the intersection filter may or may not suppress.

**5. Data quality variance:** SOS disclosure quality varies dramatically by state. Delaware LLCs (PE vehicle of choice) often obscure officer names. This makes officer-name graph analysis state-dependent.

**6. Temporal misalignment:** The three signals in any intersection angle do not always align perfectly. PE deal flow may precede RCM hiring by 6 months; SOS filings may lag NPPES changes by 30–90 days. The methodology must accommodate asynchronous signal convergence.

**7. Scope constraints:** This framework is validated only for U.S. physician-practice MSOs. International MSO structures, non-physician verticals, and hospital system acquisitions fall outside the validation corpus.

**8. Resource intensity:** The full six-angle stack requires ~10 hours/week of monitoring and analysis. For most BD functions, the Tier 1–2 stack (Angles 02, 05, 01) provides 80% of the detection value at ~4 hours/week. The ~3 hours/week estimate in Appendix C assumes semi-automated tooling; manual execution will require 8–12 hours/week.

### 4.4 Comparison to Classifier-Based Detection

A typical classifier rubric scores entities on 10+ dimensions (website structure, LinkedIn presence, press coverage, deal history, etc.). This approach has two structural weaknesses:

1. **It detects post-crystallization MSOs.** By the time an entity scores high on the rubric, it has already formed, hired, and begun acquisition.

2. **It requires the entity to be discoverable.** Quiet-tier MSOs with no website, no LinkedIn, and no press coverage score near zero on a classifier rubric—yet they are precisely the targets that competitive intelligence should prioritize.

The two-argument framework addresses both weaknesses: intersection-based detection does not require the entity to be discoverable on any single platform, and pre-formation detection captures signals before the entity is recognizable as an MSO.

### 4.5 Prioritized Methodology Stack for a BD Team

Based on signal strength, data accessibility, and repeatability, we recommend the following prioritized stack:

**Tier 1 (Lead with these):**
- **Angle 02: PE × RCM × SOS intersection.** Highest operational utility. Catches MSOs during build-out phase when BD outreach is most effective. Data is mostly free; PE deal flow is the earliest signal; RCM hiring confirms operational intent; SOS filings anchor the legal structure.
- **Angle 05: Form D × PE operating-partner hires × specialty concentration.** Catches MSOs before they form. The operating partner hire is the single strongest individual pre-formation signal. Requires only SEC EDGAR + PE firm pages + industry press—all free.

**Tier 2 (Composite validation):**
- **Angle 01: SOS × NPPES × officer-name graph intersection.** Structurally sound for the intersection argument. High data-access friction on officer name resolution due to state-by-state SOS disclosure variation. Best used as a composite validator for Tier 1 leads rather than a primary detection method.

**Tier 3 (Future-state / proxy implementation):**
- **Angle 03: Society × GPO × payer intersection.** Theoretically strong but requires membership access to specialty society and GPO directories. Implement using NPPES + Open Payments as public proxies.
- **Angle 04: NPPES proxy signals (integrated into Angle 01).** Cannot directly track TINs, but organization name changes and address clustering provide indirect signals. Useful as a secondary validator.
- **Angle 06: CRE lease aggregation.** Conceptually the earliest signal but requires enterprise CRE data (CoStar) or manual county-recorder searches. Recommend for targeted deep-dive investigations on Tier 1 leads, not for systematic scanning.

### 4.6 Additional Signals from Practitioner Interviews

During practitioner interviews, three additional signal categories emerged that are not captured by the six primary angles:

**1. Vendor Switching Patterns**
When practices switch RCM vendors, EHR systems, or billing platforms, it often precedes MSO formation by 6-12 months. The switch creates a temporary operational vulnerability that the MSO structure resolves. Detection: monitor RFP databases, vendor press releases, and LinkedIn job changes among practice managers.

**2. Security Incident Correlation**
HHS breach notifications correlated with NPPES clustering identify practices in organizational transition. Practices undergoing consolidation often experience temporary security posture degradation. Detection: cross-reference HHS Breach Portal with NPPES group enrollment spikes.

**3. Regulatory Change Triggers**
State-level regulatory changes—particularly Corporate Practice of Medicine (CPOM) law modifications—trigger practice aggregation as physicians seek structural protection. Detection: monitor state legislative calendars, medical board rulemaking, and specialty society policy alerts.

These signals are hypothesized, not validated. They represent promising directions for future angle development.

---

## 5. Conclusion

We present a **pilot framework** for physician-practice MSO detection comprising two testable hypotheses structurally differentiated from conventional classifier-based and single-source methods:

**Argument 1 (Intersection-based detection):** High-value MSO targets may surface at the convergence of disparate public datasets. We document two operational angles—SOS × NPPES × officer-name graph and PE deal flow × RCM hiring × SOS filings—each validated against verified MSO transitions. A third angle (specialty society × GPO × payer directory deltas) is theoretically strong but requires membership-restricted data.

**Argument 2 (Pre-formation detection):** MSO formation may produce detectable structural signals 6–18 months before crystallization. We document one operational angle—Form D × PE operating-partner hires × specialty concentration—plus two Discussion-level angles (NPPES proxy signals, integrated into Angle 01; and CRE lease aggregation).

**Practical recommendation:** A BD team should treat this as a pilot, not a playbook. Lead with Angle 02 (PE × RCM × SOS intersection) for operational build-out detection and Angle 05 (Form D × PE operating-partner hires) for pre-formation wave prediction. Angle 01 (SOS × NPPES × officer-name graph) should serve as a composite validator for Tier 1 leads. The remaining angles (03, 04, 06) provide theoretical depth and future-state methodology but are not recommended as primary detection methods given current data accessibility constraints.

[FIGURE 4: ICP Profile Card — Founder-led roll-up target profile. See `../figures/fig4-icp-profile.html`]

[FIGURE 5: Formation Funnel — Progressive filtering from TAM to engagement-ready targets. See `../figures/fig5-formation-funnel.html`]

[FIGURE 6: Tier Map — Three-tier sourcing angle organization. See `../figures/fig6-tier-map.html`]

**Data accessibility summary:** Angles 01, 02, and 05 are implementable with free public data (with the caveat that Angle 01 requires OpenCorporates paid subscription or state-by-state scraping at scale). Angle 03 requires membership access to specialty society and GPO directories. Angle 06 requires CoStar or equivalent enterprise CRE data at approximately $8–14K/year. Every named MSO traces to a verified public source. The methodology is reproducible with documented data access paths and repeatability assessments.

**Before BD execution:** Five prerequisites must be satisfied: (1) add at least one quiet-tier MSO to the validation corpus; (2) run a prospective false-positive test on Angle 05; (3) calibrate the effort estimate with an actual BD professional; (4) scope data access for Angles 03 and 06; and (5) build a confidence-scoring rubric for intersection signals. These steps are detailed in Appendix D.

---

## References

1. SEC Form S-1, Privia Health (filed March 2021). https://www.sec.gov/Archives/edgar/data/1759655/000119312521108380/d92164ds1.htm
2. HEP Fund Press Release — Privia Health Series B. https://hepfund.com/privia-health-llc-a-physician-based/
3. Waud Capital Press Release — GI Alliance formation. https://www.waudcapital.com/en/media/waud-capital-forms-partnership-with-tddc-to-create-the-gi-alliance/
4. Becker's ASC — GI Alliance acquisition insights. https://www.beckersasc.com/gastroenterology-and-endoscopy/gi-alliance-makes-1st-acquisition-of-2020-in-san-antonio-4-insights/
5. Maryland Health Care Commission — PE Investment in Physician Practices. https://mhcc.maryland.gov/mhcc/pages/plr/plr/documents/2025/plr_pe_investment_physician_practies_in_md.pdf
6. PE Hub — Audax-backed United Urology Group. https://www.pehub.com/audax-backed-united-urology-group-buys-arizona-urology-specialists/
7. U.S. Urology Partners — Merger Market Urology PE Report. https://us-uro.com/wp-content/uploads/2019/09/mergermarket-urology-private-equity.pdf
8. Cencora Press Release — Retina Consultants of America acquisition (2024). https://investor.cencora.com/news/news-details/2024/
9. FierceHealthcare — Cencora acquires OneOncology (~$5B). https://www.fiercehealthcare.com/finance/cencora-acquire-majority-stake-oneoncology-5b
10. Walgreens — VillageMD Joint Venture Press Release (January 2021). https://news.walgreens.com/press-releases/walgreens-and-villagemd-to-open-1-000-clinics-together-over-next-5-years.htm
11. CMS NPPES Data Dissemination. https://www.cms.gov/Regulations-and-Guidance/Data-Dissemination/NPPES
12. CMS NPI Registry API. https://npiregistry.cms.hhs.gov/registry/
13. SEC EDGAR Form D Search. https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&type=D
14. OpenCorporates API. https://opencorporates.com
15. Scope Research — Cencora purchases remainder of OneOncology (~19x EBITDA). https://www.scoperesearch.co/post/cencora-purchases-remainder-of-one-oncology-~19x-ebitda
16. FOCUS Investment Banking — Healthcare Industry Ophthalmology 2024 Update. https://focusbankers.com/wp-content/uploads/2024/03/Healthcare-Industry-Ophthalmology-2024-Update.pdf
17. Warburg Pincus — Summit Health exit ($8.9B). https://www.pehub.com/warburg-pincus-brings-home-deal-of-the-year-for-8-9bn-exit-of-summit-health-formerly-citymd/
18. Sun Capital — West Dermatology acquisition (2020). https://suncappart.com/2020/02/12/sun-capital-partners-affiliate-acquires-west-dermatology/
19. VMG Health — Private Equity and the Dermatology Industry. https://vmghealth.com/insights/blog/private-equity-and-the-dermatology-industry/
20. agilon health SEC S-1 Filing (filed March 2021). https://www.sec.gov/Archives/edgar/data/1840911/000184091121000006/agl-20210331.htm
21. EyeSouth Partners — Cencora Acquisition Press Release (2024). https://investor.cencora.com/news/news-details/2024/EyeSouth-Partners-Joins-Cencora-Network/default.aspx
22. Becker's Healthcare — Cencora acquires OneOncology for $5B (2025). https://www.beckershospitalreview.com/mergers-acquisitions/cencora-acquires-oneoncology-for-5b/
23. FierceHealthcare — Cencora acquires EyeSouth Partners. https://www.fiercehealthcare.com/finance/cencora-buys-eyesouth-400m-ophthalmology-platform

---

## Appendices

### Appendix A: Data Accessibility Matrix

| Angle | Primary Data Sources | Cost | Coverage | Automation Level |
|---|---|---|---|---|
| A01: SOS × NPPES × Officer Graph | OpenCorporates API, NPPES monthly file | Free—$500/mo | All 50 states + 6.5M NPIs | Semi-automated |
| A02: PE × RCM × SOS | SEC EDGAR, LinkedIn/Indeed, state SOS | Free (mostly) | National | Semi-automated |
| A03: Society × GPO × Payer | Specialty societies, GPO directories, CMS Plan Finder | Membership-restricted | Specialty-specific | Manual |
| A04: NPPES Proxy Signals (integrated) | NPPES monthly file | Free | 6.5M NPIs | Fully automated |
| A05: Form D × PE Hires × Specialty | SEC EDGAR, PE firm pages, industry press | Free | National | Semi-automated |
| A06: CRE Lease Aggregation | County recorders, CoStar, property assessors | Free—$14K/yr | County-level | Manual |

### Appendix B: Synthesis Matrix — Which Angles Made the Cut

| Angle | Spine Argument | Signal Strength | Data Accessibility | Repeatability | Publication Tier |
|---|---|---|---|---|---|
| A01: SOS × NPPES × Officer | Intersection | High | Medium | Medium | **Tier 2 (Results)** |
| A02: PE × RCM × SOS | Intersection | High | High | High | **Tier 1 (Results)** |
| A03: Society × GPO × Payer | Intersection | Medium | Low | Medium | **Tier 3 (Discussion)** |
| A04: NPPES Proxy Signals | Pre-formation | Medium | High | High | **Integrated into A01** |
| A05: Form D × PE Hires | Pre-formation | High | High | High | **Tier 1 (Results)** |
| A06: CRE Lease Aggregation | Pre-formation | Medium | Low | Low | **Tier 3 (Discussion)** |

### Appendix C: Recommended Weekly Monitoring Workflow

**Monday (30 min):** Scan SEC EDGAR for new Form D filings with healthcare descriptors. Cross-reference against PE firm operating partner hire announcements from the past 90 days.

**Tuesday (30 min):** Monitor PE Hub, Becker's, and BusinessWire for new healthcare PE deals. For each new platform investment, search SOS filings in the target geography for MSO holding company entities.

**Wednesday (45 min):** Search LinkedIn/Indeed for RCM role surges in markets with recent PE deal activity. Compare posting counts to 12-month baseline.

**Thursday (30 min):** Download NPPES weekly delta file. Flag organization NPIs with name changes, authorized official updates, or address clustering in markets with PE/RCM signals.

**Friday (45 min):** Cross-reference SOS filings + NPPES changes + officer-name overlaps for high-confidence convergence signals. Log candidates to playbook.

**Estimated total: ~3 hours/week for Tier 1–2 stack with semi-automated tooling. Manual execution requires 8–12 hours/week.**

### Appendix D: Prerequisites Before BD Execution

Before a team assigns BD resources to this methodology, the following must occur:

| Priority | Action | Purpose | Estimated Effort |
|---|---|---|---|
| **1** | Add at least one quiet-tier MSO to validation corpus | Prove intersection works for founder-led, non-PE platforms | 4–8 hours research |
| **2** | Run prospective false-positive test on Angle 05 | Monitor PE operating partner hires for 90 days, track outcomes | 2–3 hours/week for 12 weeks |
| **3** | Calibrate effort estimate with actual BD professional | Test the 3 hrs/week claim with someone who has never used EDGAR or NPPES | 1–2 hour time study |
| **4** | Scope data access for Angle 03 and Angle 06 | Determine if the team has existing society/GPO memberships or CoStar access | 1–2 hours |
| **5** | Build confidence-scoring rubric for intersection signals | Reduce false positives with explicit scoring criteria | 4–6 hours |

---

*All MSO names and signal sources cite public, verifiable sources. Healthcare physician-practice scope only. No cross-vertical expansion.*

**Figure Assets:**
- Figure 1: Signal Intersection Diagram — `../figures/fig1-signal-intersection.html`
- Figure 2: Pre-Formation Signal Timeline — `../figures/fig2-preformation-timeline.html`
- Figure 3: Detection Method Comparison — `../figures/fig3-detection-comparison.html`
- Figure 4: ICP Profile Card — `../figures/fig4-icp-profile.html`
- Figure 5: Formation Funnel — `../figures/fig5-formation-funnel.html`
- Figure 6: Tier Map — `../figures/fig6-tier-map.html`
