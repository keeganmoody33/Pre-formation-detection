# Angle 03 — Specialty Society Rosters × Distributor/GPO Directories × Payer Directory Deltas

**Detection spine:** Intersection-based detection (Argument 1)
**Assigned angle:** The three-source convergence method for surfacing physician-practice MSOs that no single directory catches.

---

## 1. Methodology: How the Three Sources Intersect

The core claim is that high-value MSO targets — particularly independent physician-affiliated (quiet-tier) networks — do not appear on any single public directory. They surface at the **intersection** of three distinct layers, each of which observes the entity from a different angle:

| Source Layer | What It Sees | What It Misses |
|---|---|---|
| **Specialty society rosters** | Clinical identity: which physicians belong to which specialty, which practices list "corporate" memberships, which practices sponsor society events | Business structure, financial relationships, payer affiliations |
| **Distributor/GPO directories** | Purchasing identity: which practices belong to the same group purchasing organization, which vendor sees the practices as a "single account" | Clinical identity, individual physician affiliations |
| **Payer directory deltas** | Claims/contracting identity: which practices suddenly share a TIN, a common "group name," or identical practice-location metadata in Medicare Advantage or commercial payer networks | Business structure, clinical society involvement |

**The intersection logic:**

A single source yields noise. A practice appearing on a specialty society roster is just a dermatologist. A practice appearing on a GPO directory has good vendor pricing. A practice whose payer-directory address changed simply moved offices.

But when:
- **Five independent-appearing dermatology practices** appear together in a GPO directory under a common "parent group" identifier, AND
- **Those same five practices** each list different individual physicians in specialty society membership lists (with no single "corporate" entity name), AND
- **Two of those five practices** have payer directory entries that newly designate a shared "organization name" or "medical group" in their Medicare Advantage Find-a-Doctor listing,

...you have a cluster that is actively consolidating but has not yet been labeled an MSO by any industry tracker.

### Step-by-step methodology

**Step 1 — Specialty society roster mapping (baseline):**

For a target specialty (e.g., orthopedics, gastroenterology, dermatology):
- Compile practice-level rosters from the five major specialty societies: AAOS (orthopedics), AGA/American College of Gastroenterology (GI), AAD (dermatology), AAO/American Academy of Ophthalmology (eye care), AUA (urology).
- Extract: physician names, practice names, practice locations, membership tier (individual, group practice, corporate partner).
- Flag practices whose physicians list different employer names in society directories vs. individual profiles — this suggests a transition period.

**Step 2 — GPO/distributor directory cross-reference:**

- Map practices from Step 1 against known GPO membership directories (Vizient, Premier, HealthTrust, Intalere) and major medical distributor partner directories (McKesson, Cardinal Health, Medline).
- Flag instances where multiple society-rostered practices appear under a single "parent" or "health system" identifier in the GPO/distributor system.
- This is the **signal amplifier**: GPOs aggregate purchasing on behalf of their members. A cluster of independent practices suddenly grouped under one purchasing entity is a proxy consolidation signal.

**Step 3 — Payer directory delta overlay:**

- Compare current payer directory listings (Medicare Advantage plan-level provider directories via CMS Plan Finder, commercial payer directories from UnitedHealthcare, Aetna, Cigna) against historical snapshots.
- Flag: practices that recently appeared in the directory with a shared "group name," identical TIN (if available), or shared practice-location metadata (same suite building where practices previously had different addresses).
- CMS publishes Medicare Advantage provider network data in machine-readable form for every plan (per the CMS Transparency in Coverage rules). Historical snapshots can be obtained by scraping CMS Plan Finder data quarterly.

**Step 4 — Intersection scoring:**

For each flagged cluster, compute a convergence score:
- **1 point** if ≥3 practices appear together in GPO directory
- **1 point** if ≥2 practices show shared TIN/group in payer directory delta
- **1 point** if society roster shows corporate/partner-tier membership for any one practice in the cluster
- **2 points** if all three signals fire for the same cluster (this is the quiet-tier signal)

Clusters scoring ≥3 are candidates for pre-crystallization MSO detection.

---

## 2. Real-World Example MSOs This Method Would Have Surfaced

### Example 1: United Urology Group (UUG)

**Background:** United Urology Group (unitedurologygroup.com) emerged as the dominant urology MSO platform, now supporting 95+ offices and ASCs with 220+ affiliated providers. It is backed by Audax Private Equity, with a planned exit by end of 2024.

**How this method would have detected UUG pre-crystallization:**

- **Specialty society layer:** The American Urological Association (AUA, auanet.org) maintains a chapter-level membership directory. Pre-acquisition, the urologists who would become UUG's initial platform would each appear in their respective state chapter rosters as practice owners (e.g., "Chesapeake Urology" practitioners listing themselves individually). A sudden influx of Chesapeake-area urology practices listing AUA corporate/partner membership — or multiple physicians from different "independent" practices attending the same AUA-sponsored events — would be an early signal.
   
  *What to look for:* AUA chapter-level "corporate supporter" tier listings. Chesapeake Urology (the precursor to UUG) would have appeared here as a growing employer of AUA-member physicians.
   
- **GPO/distributor layer:** Urology groups participate in surgical-device GPOs for cystoscopy, urodynamic testing, and stone-treatment equipment. If Chesapeake Urology was negotiating GPO contracts covering five or more previously independent practices, the GPO (Premier, Vizient, or a specialty urology-specific GPO) would show a consolidation signal in its vendor portal.

- **Payer directory delta:** As Chesapeake Urology aggregated practices into UUG, the individual practice NPIs would have needed to re-register under a new "group name" or share TIN metadata in Medicare and commercial payer directories. Multiple urology practices in the Baltimore/Washington corridor suddenly sharing a unified group designation in their payer-network profiles is the delta signal.

**Public source:** UUG's own website (unitedurologygroup.com) states its scale; ZoomInfo documents its $23.8M revenue. Audax's investment is documented in PE deal databases (PitchBook, though access requires subscription). The AUA directory is publicly accessible to members.

### Example 2: GI Alliance

**Background:** GI Alliance (gialliance.com) is the largest gastroenterology MSO platform, with 500+ physicians, 500+ advanced practitioners, 120+ offices, 50+ endoscopy centers, and ~400,000 patients annually. It describes itself as a "physician-led multispecialty MSO." Backed by Waud Capital since 2018.

**How this method would have surfaced GI Alliance:**

- **Specialty society layer:** The American Gastroenterological Association (AGA, gastro.org) and the American College of Gastroenterology (ACG, gi.org) each maintain member directories spanning the top GI practices. GI Alliance was built through 30+ acquisitions (per the Reverse Engineering report) — each acquisition added a batch of AGA/ACG-member physicians whose practice affiliations changed. Pre-crystallization, the signal would have been: multiple GI practices in a region (Texas specifically, where GI Alliance formed) appearing in AGA directories under increasingly similar practice name patterns (e.g., "[City] Gastroenterology" being renamed to follow a consistent branding convention), or individual physicians updating their listed employer from independent to a common entity across multiple AGA/ACG records.

- **GPO/distributor layer:** GI practices procure endoscopes (Boston Scientific, Olympus), sedation medications (Pfizer, Hospira), and pathology services — all available through GPO contracting. If 5–10 Texas GI practices suddenly appeared under a single GPO account (e.g., within Premier's Gastroenterology member network or via an Intalere arrangement), the distributor would see a consolidated purchasing entity where the market previously saw independents.

- **Payer directory delta:** GI Alliance's acquisition activity would necessitate re-enrollment of acquired practices under a common TIN or group name in payer networks. CMS's Medicare Advantage provider directory data (published per-plan per CMS transparency rules) would show multiple previously independent GI practices in Texas newly sharing the same "parent organization" field.

**Public source:** GI Alliance's own website (gialliance.com) describes its scale and physician-led model. Waud Capital's investment is referenced in the Reverse Engineering research. The 30+ acquisition timeline is well-documented.

### Example 3: EyeCare Partners

**Background:** EyeCare Partners (eyecare-partners.com) is the leading ophthalmology/optometry MSO, with 1,000+ providers, 2.5 million clinical encounters, and 170,000+ surgeries in 2025. It operates across 18 states.

**How this method would have surfaced EyeCare Partners:**

- **Specialty society layer:** The American Academy of Ophthalmology (AAO, aao.org) maintains a Find an Ophthalmologist directory. EyeCare Partners grew through a roll-up model — acquiring individual ophthalmology practices and rebranding them. Pre-crystallization, the signal would be: multiple AAO-member ophthalmologists in the same metro area updating their listed practice affiliation from independent names to a common entity, or AAO "corporate supporter" tier entries showing a new entity (EyeCare Partners) listing multiple acquired practices as part of its network.

- **GPO/distributor layer:** Ophthalmology practices procure surgical equipment (Alcon, Johnson & Johnson Vision), IOLs, and diagnostic devices through specialty distributor channels. A clustering of previously independent ophthalmology practices under a single GPO/purchasing-account identifier would signal consolidation.

- **Payer directory delta:** As EyeCare Partners acquired practices, the acquired practices' payer-network profiles would need updating. Medicare Advantage plan directories (available for every county, per CMS) would show ophthalmology practices in the same geographic area sharing a common "organization name" where previously they had independent names.

---

## 3. Data Accessibility Assessment

### Specialty Society Rosters

| Society | Directory Type | Access Level | Automation Potential |
|---|---|---|---|
| **AGA (gastro.org)** | Member directory via ACG portal | Member-gated (login required). Limited public-facing "Find a Gastroenterologist" search available. | Manual search feasible. Bulk extraction would require membership credentials. |
| **ACG (gi.org)** | "Find a Gastroenterologist" (public-facing) | Partially public. Searchable by location/specialty. | Search form is web-based. Could be scraped, but rate limits apply. No official bulk download. |
| **AUA (auanet.org)** | Chapter membership directory | Member-gated. Chapter-level directories accessible to members. | Manual only, unless credentials are available. |
| **AAO (aao.org)** | "Find an Eye M.D." directory | **Public.** Searchable by location, subspecialty, accepting new patients. | The public-facing directory at eyenetweb.org is scrape-able, though ToS compliance is needed. |
| **AAD (aad.org)** | "Find a Dermatologist" | **Public.** Searchable by location, specialty area. | Scrape-able. No official API. |
| **AAOS (aaos.org)** | "Find an Orthopaedic Surgeon" | **Public.** Searchable by location, subspecialty. | Scrape-able. Similar to AAD/AAO. |

**Key finding:** Three of the six top specialty societies (AAO, AAD, AAOS) offer public-facing physician directories. The other three (AGA/ACG, AUA) require membership for full directory access. The public directories are sufficient for the methodology but introduce a coverage asymmetry — GI and urology targets may require an alternative approach or membership.

### Distributor/GPO Directories

| GPO/Distributor | Member Directory | Access Level | Notes |
|---|---|---|---|
| **Vizient (vizientinc.com)** | Member network is not publicly listed. Vizient serves hospitals and health systems, but also has physician-practice networks. | Restricted. Membership details are not published. | Some member information surfaces in press releases, case studies, and vendor partner materials. |
| **Premier Inc. (premierinc.com)** | "Our Members" page exists but typically emphasizes hospitals and health systems, not individual physician practices. | Partially public (high-level, no practice-level detail). | Member lists appear in press releases. |
| **HealthTrust (healthtrustgpo.com)** | No public member directory. | Restricted. | HCA-affiliated GPO; member info in press materials only. |
| **Intalere (intalere.com)** | Public-facing, physician-practice-focused. Intalere serves ambulatory and post-acute settings specifically. | More accessible. Targets the segment this methodology is designed for. | **Best-fit GPO for this angle** — serves the ambulatory/specialty segment rather than acute-care hospitals. |
| **McKesson (mckesson.com)** | Medical-surgical distributor. Partner/practice lists are not publicly published. | Restricted. | Vendor relationships visible through trade-show sponsor lists and press releases. |
| **Cardinal Health (cardinalhealth.com)** | Similar to McKesson — no public practice directory. | Restricted. | Same limitation. |

**Key finding:** GPO/distributor member lists are the **weakest-access** layer of the three. Vizient, Premier, and HealthTrust do not publish practice-level directories. Intalere is the most promising for physician-practice-level analysis because its entire market is ambulatory care. However, GPO membership changes often surface indirectly: in press releases ("Intalere signs agreement with [Practice Group]"), trade publications, or vendor partner announcements. An alternative approach: monitor vendor conference sponsor lists for practice-group-level consolidation patterns.

### Payer Directory Deltas

| Data Source | Access Level | Format | Frequency |
|---|---|---|---|
| **CMS Medicare Advantage Plan Finder (medicare.gov/plan-compare)** | **Public.** Per-plan provider directories are legally required to be published. | Web-based search + downloadable network files (per CMS transparency rules). | Annual (plans submit annually; updates mid-year). |
| **CMS Open Payments data (openpaymentsdata.cms.gov)** | **Public.** Payments from pharmaceutical/device companies to physicians and teaching hospitals. | CSV bulk download. | Annual, lagged by ~1 year. |
| **CMS NPPES NPI Registry (npiregistry.cms.hhs.gov)** | **Public.** Full NPI database with practice addresses, authorized officials. | Monthly bulk download (~500MB); REST API for individual/batch queries. | Monthly updates. |
| **Commercial payer directories (UnitedHealthcare, Aetna, Cigna, BCBS)** | Partially public. Each payer publishes a "Find a Doctor" tool. | Web-based only. No bulk downloads. | Varies by payer (some monthly, some quarterly). |
| **CMS PECOS (pecos.cms.hhs.gov)** | **Authenticated.** Definitive provider enrollment data with owner-to-TIN linkage. | Query-based (online). No bulk download. | Updated as enrollments change. |

**Key finding — the TIN gap:** The most powerful signal — a group of independent practices suddenly sharing a single TIN in payer directories — is **NOT available in public NPPES data**. TINs exist in PECOS but require authenticated access. However, an indirect TIN-consolidation signal can be inferred:

1. **NPPES organization NPIs:** When multiple independent practices' organization NPIs are updated to share the same "authorized official" or practice address, this implies a common billing entity.
2. **CMS Open Payments data:** If payments previously flowing to individual practices now flow to a single entity (e.g., "GI Alliance LLC" instead of "Dallas Gastroenterology Associates"), the ownership change is detectable.
3. **Medicare Advantage plan network files:** These are published in machine-readable format (per CMS rules). The files include provider NPI, practice name, and organization affiliation. Comparing Year N vs. Year N+1 files reveals group-name, practice-name, and affiliation changes at scale.

**Recommendation for maximum automation:** Build the payer directory delta layer on CMS Medicare Advantage network files (annual, machine-readable, public) + NPPES monthly bulk file (monthly, machine-readable, public). Cross-reference these two datasets — practices whose NPPES "authorized official" changes AND whose MA network affiliation changes in the same period are high-confidence consolidation signals.

---

## 4. Depth/Repeatability Assessment

| Dimension | Rating | Details |
|---|---|---|
| **Update frequency** | Quarterly feasible | Specialty directories change slowly (annual membership cycles). GPO affiliations change episodically (contract renewal cycles, typically annual). CMS MA network files update annually. NPPES bulk files update monthly. A quarterly cadence captures all meaningful changes. |
| **Automation potential** | Medium-high | The AAO/AAD/AAOS public directories and NPPES/MA datasets are machine-readable or scrape-able. GPO/distributor data is the automation bottleneck — it requires manual research or press-release monitoring. A hybrid pipeline: automate the society + NPPES + MA layers, with GPO/Intalere monitoring via RSS/alerts on trade publications. |
| **Manual effort required** | 4–8 hours per specialty per quarter | Initial setup: 20–30 hours to build the society-directory extract, NPPES cross-reference, and MA network diff pipeline. Per specialty, per quarter: 4–8 hours to review flagged clusters, validate against trade publications, and update the intersection scores. GPO/distributor research adds 2–4 hours per quarter (press-release monitoring, trade-show sponsor lists). |
| **Scalability across sub-verticals** | High once built | The methodology generalizes cleanly: each specialty has at least one public-facing directory and at least one relevant GPO/distributor channel. The pipeline is parameterized per specialty. |
| **False-positive risk** | Medium | Practices co-locating in the same building (shared surgical centers) or sharing a GPO without actual business consolidation will trigger false positives. The intersection-scoring approach mitigates this: a practice appearing in one source is noise; three sources is signal. But the GPO/distributor layer's weakness means some clusters may score only 2/4 and remain ambiguous. |

---

## 5. Why This Angle Catches What Single-Source Methods Miss

**The failure mode of single-source detection:**

- **SOS filings alone** catch the entity structure but miss practices that consolidate without creating new holding companies (e.g., management service agreements where the PC remains independently filed).
- **NPPES TIN analysis alone** catches ownership changes but only after the TIN consolidation is complete — i.e., post-crystallization. It cannot see the pre-formation GPO consolidation or society-level coordination.
- **PE deal-flow monitoring alone** catches publicly announced investments but misses the MSOs that bootstrapped without PE (the quiet-tier independents that are exactly the targets for this publication).
- **Society directories alone** show individual physicians and practices but lack the financial/business-structure signal that identifies a multi-practice entity.
- **GPO/distributor data alone** shows purchasing consolidation but doesn't tell you whether the consolidated purchasing is MSO-driven, hospital-affiliated, or simply a multi-specialty group sharing a contract.

**The intersection advantage:**

A practice group consolidating under an MSO generates detectable perturbations across **all three layers simultaneously**, each with different latency and observability:

1. **GPO affiliation change** happens first (purchasing consolidation is often step one in an MSO formation). This is the T-12 to T-6 signal.
2. **Payer-directory affiliation change** happens as practices are re-enrolled under the new entity. This is T-6 to T-0.
3. **Society roster updates** (physicians updating their listed employer, new corporate-tier membership) happen last. This is T-0 to T+6.

By tracking all three layers, you detect a target **during consolidation**, not after crystallization. This is the pre-formation advantage — not just the intersection advantage — that makes this angle complementary to the other five detection methods in the pipeline.

**Specific gap this angle fills vs. other angles in this project:**

- **Angle 01 (SOS × NPPES × officer graph):** Catches entity structure via legal filings. Angle 03 catches the *operational* signals (purchasing, contracting) that happen before or alongside entity filings. An MSO can consolidate purchasing across practices without filing a new SOS entity — Angle 01 would miss this; Angle 03 would catch it.
- **Angle 02 (PE deal × RCM jobs × SOS):** Catches externally funded consolidations. Angle 03 catches internally funded / bootstrapped consolidations that never trigger PE deal-flow or bulk RCM hiring.
- **Angle 04 (NPPES TIN consolidation):** Catches post-TIN changes. Angle 03 catches pre-TIN signals (GPO consolidation, society-level coordination) that happen before the TIN is consolidated.

---

## 6. Limitations and Recommendations

### Limitations

1. **GPO/distributor data is not machine-readable.** This layer requires manual research or trade-publication monitoring. An automated pipeline cannot currently extract GPO member lists at scale.

2. **Specialty society directories are inconsistent.** Some are public and searchable (AAO, AAD, AAOS); others require membership (AGA, AUA). This creates coverage gaps for certain specialties.

3. **TIN-level consolidation is hidden behind PECOS.** Without PECOS access, TIN changes can only be inferred indirectly through NPPES authorized-official changes or CMS Open Payments data.

4. **Payer directory delta detection requires baseline data.** To detect changes, you need the prior quarter's directory — this means maintaining a time-series archive of MA network files (feasible but requires ongoing storage/processing).

### Recommendations

1. **Prioritize the three accessible specialties first.** Build the pipeline for ophthalmology (AAO public directory), dermatology (AAD public directory), and orthopedics (AAOS public directory) before attempting GI/urology.

2. **Build the CMS MA network file diff as a standalone module.** This is the most automatable component and has the cleanest data (machine-readable, public, annual). It can serve as the backbone of the payer-direction delta layer.

3. **Use Intalere as the primary GPO proxy.** Intalere targets the ambulatory/specialty segment and is more likely to serve the physician-practice MSOs this methodology seeks to surface, compared to Vizient/Premier which focus on hospitals.

4. **Archive CMS MA network files quarterly starting now.** The longer the archive, the more delta-detection power the method accumulates. Begin building the baseline immediately.

---

## 7. Sources and References

- United Urology Group: unitedurologygroup.com/about (95+ offices, 220+ providers). ZoomInfo: UUG revenue ~$23.8M. Audax Private Equity investment, planned exit by end of 2024.
- GI Alliance: gialliance.com (500+ physicians, 120+ offices, 50+ endoscopy centers). Waud Capital investment, 2018. 30+ acquisitions to reach current scale.
- EyeCare Partners: eyecare-partners.com (1,000+ providers, 18 states, 2.5M clinical encounters in 2025).
- American Academy of Ophthalmology (AAO): aao.org — public Find an Eye M.D. directory at eyenetweb.org.
- American Academy of Dermatology (AAD): aad.org — public Find a Dermatologist directory.
- American Academy of Orthopaedic Surgeons (AAOS): aaos.org — public Find an Orthopaedic Surgeon directory.
- American Gastroenterological Association (AGA): gastro.org — member-gated directory.
- American College of Gastroenterology (ACG): gi.org — public Find a Gastroenterologist search (limited).
- American Urological Association (AUA): auanet.org — member-gated chapter directories.
- Vizient: vizientinc.com — member network not publicly listed at practice level.
- Premier Inc.: premierinc.com — member page emphasizes hospitals/health systems.
- Intalere: intalere.com — serves ambulatory and post-acute settings; physician-practice focused.
- CMS Medicare Advantage Plan Finder: medicare.gov/plan-compare — per-plan provider directories (machine-readable files per CMS transparency rules).
- CMS NPPES NPI Registry: npiregistry.cms.hhs.gov — monthly bulk download, REST API.
- CMS PECOS: pecos.cms.hhs.gov — provider enrollment (authenticated access, no bulk download).
- CMS Open Payments: openpaymentsdata.cms.gov — annual CSV bulk download, ~1-year lag.
- MSO Vertical Reference Table: [`../background/vertical-reference-table.md`](../background/vertical-reference-table.md).
