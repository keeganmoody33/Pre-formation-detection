# The Theory

How to see a roll-up coming before it has a name.

## The problem

Roll-ups of licensed practices form quietly. A management services organization (MSO) in medicine, or a dental support organization (DSO) in dentistry, does not have to announce itself. Industry databases list deals after they close. Classifiers that score websites, LinkedIn pages and press coverage only flag a company once it already looks like an MSO, which is after it has raised money, hired a team and started buying practices.

The hardest and most valuable targets are the quiet tier: founder-led groups of 3 to 10 practices with little or no website, no PE portfolio page and no press. They give off faint signals in many places and a loud signal in none.

## Two arguments

**1. Intersection-based detection.** A forming roll-up does not appear in any single public dataset. It appears where several independent datasets agree. A new holding company in a state filing, a new organization record in the provider registry with a familiar authorized official, and a burst of billing and credentialing job posts each mean little alone. Together, tied to the same people and place, they mean a lot.

**2. Pre-formation detection.** The structure arrives before the brand. Capital filings, entity formation, leadership hires, shared addresses and lease guarantees show up roughly 6 to 18 months before the market recognizes the company. Looking for patterns that come before crystallization catches what confirmation-style methods miss.

## Key terms

- **T0, crystallization:** the moment a roll-up becomes publicly recognizable (an announcement, a funding press release, an S-1).
- **Pre-formation window:** the months before T0 when structural signals are already visible.
- **Convergence:** two or more independent signals tied to the same entity, within a set window of time and distance. The map in this repo uses 90 days and 50 miles.

## The method

1. **Collect past formations.** Build a list of roll-ups that already formed, with their T0 dates and public sources.
2. **Reconstruct what they looked like before.** Pull each group's records and web presence from before the deal: practices, locations, leadership, filings. Include pages that have since been removed.
3. **Find the shared precursors.** Line those snapshots up on a T-minus timeline and see which signals fire consistently before T0.
4. **Watch for the pattern now.** Monitor the same sources for groups showing the same precursors, and score them on how many independent signals converge.

## Signal families

The six angles in `angles/` fall into a few families that travel across verticals:

| Family | What it shows | Physician MSO sources used here |
|---|---|---|
| Entity | New holding or management companies, officers | State Secretary of State filings |
| Provider registry | New organization records, shared authorized officials, address clustering | NPPES / NPI registry |
| Capital | Money being raised for a platform | SEC Form D, PE announcements |
| Talent | Operators hired to build a platform, billing teams staffing up | PE team pages, job posts |
| Network | Same physicians showing up together across directories | Specialty societies, GPO and payer directories |
| Real estate | Leases signed under one common guarantor | Lease records, county filings |

The sources change by vertical, the families do not. Dentists hold NPIs like physicians, so the provider registry carries over to DSOs. Veterinary groups are not in NPPES, so state license and entity records stand in. That mapping is the work to do for each new vertical.

## Why point-in-time data matters

Step 2 needs history. Groups heading into a deal often clean up first: pages come down, bios change, locations merge. Many registries only publish the current version. Without point-in-time snapshots, the pre-formation window is mostly invisible after the fact.

## Status

This is a pilot framework. What it still needs, from the paper's own limits section:

- A prospective test: run the method on unlabeled data and compare its yield to single-source methods.
- A false-positive base rate: how often the same signals fire without a roll-up following.
- At least one founder-led, quiet-tier formation in the validation set.

See [`paper.md`](paper.md) section 4.3 for the full list.
