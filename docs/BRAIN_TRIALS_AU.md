# Brain tumour clinical trials with Australian sites: registry search, 16 December 2026

Scope: all primary brain and CNS tumours (adults and children), Australian sites, including multinational trials. Brain-metastasis-only studies excluded.

## Coverage: which registries were searched

| Registry | Searched? | Result |
|---|---|---|
| ClinicalTrials.gov (API v2) | Yes, 16 Dec 2026 | 86 records with an Australian site matched the brain/CNS search (recruiting, not yet recruiting, by invitation, or active not recruiting); 41 are open and relevant (below) |
| ANZCTR (anzctr.org.au) | **No** | Host blocked by this session's network policy; no public API. Needs a manual XML export (see `data/raw/README.md`). Many investigator-led Australian trials (e.g. COGNO, ANZCHOG) are registered only here. |
| WHO ICTRP (trialsearch.who.int) | **No** | Host blocked. Its XML export is supported by `scripts/anzctr_import.py`. |
| Australian Cancer Trials (Cancer Australia) | **No** | Host blocked. It aggregates ANZCTR and ClinicalTrials.gov, so mostly overlaps the two above. |
| ISRCTN, EU CTIS | **No** | Hosts blocked. Low yield expected for Australian sites. |

**Confidence:** high that this list is complete for ClinicalTrials.gov at the time of the pull; **low** for total Australian coverage until an ANZCTR export is added. How many ANZCTR-only brain trials exist is unknown until the export is run; no estimate is given.

## Method

- Query: `query.cond` = glioma, glioblastoma, astrocytoma, oligodendroglioma, ependymoma, medulloblastoma, DIPG/diffuse midline glioma, brain stem glioma, meningioma, primary CNS lymphoma, AT/RT, craniopharyngioma, germ cell tumour, pineoblastoma, choroid plexus, brain/CNS tumour terms; `query.locn` = Australia; statuses Recruiting, Not yet recruiting, Enrolling by invitation (and Active, not recruiting counted only).
- Kept if a condition, title or keyword names a primary brain/CNS tumour, or the requirements open a cohort to primary CNS tumours. Dropped: brain metastases only, extracranial germ cell, solid-tumour studies that don't mention primary CNS tumours.
- Result: **41 open studies** (37 brain-tumour specific, 4 multi-tumour that include brain tumours). 35 more relevant studies are active but not recruiting. 5 open studies were excluded as not primary brain tumour: NCT02582697, NCT03067181, NCT05786924, NCT06907043, NCT03340129.
- Raw data: `docs/brain-trials-au-2026-12-16.csv` (one row per study).

## Summary

| Measure | Count |
|---|---|
| Open studies | 41 |
| Registry says recruiting at an Australian site and record updated in last 12 months ("Listed as recruiting") | 31 |
| Opening soon | 5 |
| Needs verification (stale or conflicting) | 4 |
| Closed or paused at all Australian sites despite open overall status | 1 |
| Hospital-confirmed open | 0 (no hospital confirmations yet) |
| Adults only | 23 |
| Open to children (incl. children and young adults) | 18 |

**By tumour type** (a study can count in more than one):

| Tumour type | Studies |
|---|---|
| Glioblastoma | 17 |
| Brain/CNS tumours, multiple or any | 15 |
| DIPG / diffuse midline glioma | 7 |
| High-grade glioma (other/paediatric) | 7 |
| IDH-mutant astrocytoma / oligodendroglioma | 7 |
| Craniopharyngioma | 3 |
| Glioma (unspecified) | 3 |
| Low-grade glioma | 2 |
| Medulloblastoma / embryonal / AT/RT | 2 |
| CNS germ cell tumour | 1 |
| Primary CNS lymphoma | 1 |

**By state** (states with a recruiting, else listed, site):

| State | Studies |
|---|---|
| NSW | 30 |
| VIC | 27 |
| WA | 19 |
| QLD | 18 |
| SA | 10 |
| TAS | 4 |
| state not stated | 4 |

**Gaps (fact, from this pull):** no open ClinicalTrials.gov study with an Australian site lists meningioma or ependymoma as a condition; primary CNS lymphoma has 1; medulloblastoma/embryonal 2. Children-only: 1 study, but 17 more accept children and young adults.

## The studies

Verification uses the Trialwise scale: Listed as recruiting, Opening soon, Needs verification, Closed or paused. None are hospital-confirmed yet.

| Registry ID | Title (registry) | Tumour types | Ages | Phase | Verification | AU sites (recruiting) | States | First listed | Last update | Sponsor |
|---|---|---|---|---|---|---|---|---|---|---|
| [NCT02402244](https://clinicaltrials.gov/study/NCT02402244) | Project: Every Child for Younger Patients With Cancer | Brain/CNS tumours, multiple or any | Children and adults (no min–25 Years) | N/A | Listed as recruiting | 10 (8) | NSW,QLD,SA,VIC,WA | 2015-03-30 | 2026-12-10 | Children's Oncology Group |
| [NCT04075305](https://clinicaltrials.gov/study/NCT04075305) | The MOMENTUM Study: The Multiple Outcome Evaluation of Radiation Therapy Using the MR-Linac Study | Brain/CNS tumours, multiple or any | Adults only (18 Years–no max) | N/A | Opening soon | 1 (0) | VIC | 2019-08-30 | 2026-03-05 | UMC Utrecht |
| [NCT05184790](https://clinicaltrials.gov/study/NCT05184790) | LEARN: Learning Environment for Artificial Intelligence in Radiotherapy New Technology | Brain/CNS tumours, multiple or any | Adults only (18 Years–no max) | N/A | Listed as recruiting | 4 (1) | NSW | 2022-01-11 | 2026-05-19 | University of Sydney |
| [NCT05504772](https://clinicaltrials.gov/study/NCT05504772) | Precision Medicine for Every Child With Cancer | Brain/CNS tumours, multiple or any | Children and adults (0 Years–25 Years) | N/A | Needs verification | 9 (9) | NSW,QLD,SA,TAS,VIC,WA,state not stated | 2022-08-17 | 2024-07-17 | Australian & New Zealand Children's Haematology/Oncology Group |
| [NCT06208657](https://clinicaltrials.gov/study/NCT06208657) | Optimal Precision TherapIes to CustoMISE Care in Childhood and Adolescent Cancer | Brain/CNS tumours, multiple or any | Children and adults (0 Years–21 Years) | Ph1/Ph2 | Listed as recruiting | 9 (9) | NSW,QLD,SA,TAS,VIC,WA | 2024-01-17 | 2026-01-28 | Australian & New Zealand Children's Haematology/Oncology Group |
| [NCT06951659](https://clinicaltrials.gov/study/NCT06951659) | Investigating Visual Verticality Disorder and Lateropulsion in a Neurosurgical Cohort of Patients With Brain Tumours | Brain/CNS tumours, multiple or any | Adults only (18 Years–80 Years) | N/A | Needs verification | 1 (1) | WA | 2025-04-30 | 2025-06-19 | The University of Western Australia |
| [NCT05286788](https://clinicaltrials.gov/study/NCT05286788) | MEKTOVI® for the Treatment of Pediatric Adamantinomatous Craniopharyngioma | Craniopharyngioma | Children and adults (1 Year–39 Years) | Ph2 | Listed as recruiting | 3 (3) | NSW,QLD,WA | 2022-03-18 | 2026-04-08 | Nationwide Children's Hospital |
| [NCT05465174](https://clinicaltrials.gov/study/NCT05465174) | Tovorafenib for Treatment of Craniopharyngioma in Children and Young Adults | Craniopharyngioma | Children and adults (1 Year–39 Years) | Ph2 | Listed as recruiting | 5 (5) | NSW,TAS,VIC,WA | 2022-07-19 | 2026-04-23 | Sabine Mueller, MD, PhD |
| [NCT05919264](https://clinicaltrials.gov/study/NCT05919264) | FOG-001 in Locally Advanced or Metastatic Solid Tumors | Craniopharyngioma | Adults only (18 Years–no max) | Ph1/Ph2 | Listed as recruiting | 2 (2) | QLD,VIC | 2023-06-26 | 2026-10-07 | Parabilis Medicines, Inc. |
| [NCT05009992](https://clinicaltrials.gov/study/NCT05009992) | Combination Therapy for the Treatment of Diffuse Midline Gliomas | DIPG / diffuse midline glioma | Children and adults (2 Years–39 Years) | Ph2 | Closed or paused | 8 (0) | NSW,QLD,SA,VIC,WA | 2021-08-18 | 2026-12-10 | University of California, San Francisco |
| [NCT05580562](https://clinicaltrials.gov/study/NCT05580562) | ONC201 in H3 K27M-mutant Diffuse Glioma Following Radiotherapy (the ACTION Study) | DIPG / diffuse midline glioma | Children and adults (no min–no max) | Ph3 | Listed as recruiting | 6 (6) | NSW,QLD,TAS,VIC,WA | 2022-10-14 | 2026-04-16 | Jazz Pharmaceuticals |
| [NCT06838676](https://clinicaltrials.gov/study/NCT06838676) | ACT001 for the Treatment of Diffuse Intrinsic Pontine Gliomas and H3K27-altered High Grade Gliomas | DIPG / diffuse midline glioma; High-grade glioma (other/paediatric) | Children and adults (12 Months–39 Years) | Ph2 | Listed as recruiting | 4 (1) | NSW | 2025-02-21 | 2026-11-17 | Nationwide Children's Hospital |
| [NCT05500612](https://clinicaltrials.gov/study/NCT05500612) | MRI Hypoxia Study for Glioblastoma Multiforme (GBM) Radiation Therapy | Glioblastoma | Adults only (18 Years–no max) | N/A | Listed as recruiting | 2 (1) | NSW | 2022-08-15 | 2026-05-19 | University of Sydney |
| [NCT06132438](https://clinicaltrials.gov/study/NCT06132438) | Immunotherapy Targeting of Cytomegalovirus Antigens in Glioblastoma | Glioblastoma | Adults only (18 Years–100 Years) | Ph1 | Listed as recruiting | 2 (2) | NSW | 2023-11-15 | 2026-09-15 | Charlotte Lemech |
| [NCT06816927](https://clinicaltrials.gov/study/NCT06816927) | Trial of Glioblastoma Immunotherapy Advancement With Nivolumab and Relatlimab | Glioblastoma | Adults only (18 Years–no max) | Ph2 | Listed as recruiting | 1 (1) | VIC | 2025-02-10 | 2026-12-02 | Duke University |
| [NCT06926075](https://clinicaltrials.gov/study/NCT06926075) | Early Phase Study of KESONOTIDE™in Participants With Solid Tumours | Glioblastoma | Adults only (18 Years–no max) | Ph1/Ph2 | Listed as recruiting | 3 (3) | NSW | 2025-04-13 | 2026-03-17 | Filamon LTD |
| [NCT07052877](https://clinicaltrials.gov/study/NCT07052877) | The Effect of Glioblastoma PSMA Expression Following Tumour VEGF Blockade From Bevacizumab | Glioblastoma | Adults only (18 Years–no max) | N/A | Listed as recruiting | 1 (1) | NSW | 2025-07-07 | 2026-08-13 | Royal North Shore Hospital |
| [NCT03175224](https://clinicaltrials.gov/study/NCT03175224) | APL-101 Study of Subjects With NSCLC With c-Met EXON 14 Skip Mutations and c-Met Dysregulation Advanced Solid Tumors | Glioblastoma; Brain/CNS tumours, multiple or any | Adults only (18 Years–no max) | Ph2 | Needs verification | 1 (1) | VIC | 2017-06-05 | 2025-06-27 | Apollomics Inc. |
| [NCT07100730](https://clinicaltrials.gov/study/NCT07100730) | Study of TLX101-Tx Plus Standard of Care (SoC) Versus SoC Alone for the Treatment of Patients With Recurrent Glioblastoma | Glioblastoma; Brain/CNS tumours, multiple or any | Adults only (18 Years–no max) | Ph3 | Listed as recruiting | 4 (3) | QLD,VIC,WA | 2025-08-03 | 2026-11-16 | Telix Pharmaceuticals (Innovations) Pty Limited |
| [NCT07739017](https://clinicaltrials.gov/study/NCT07739017) | OLIG2 Inhibitor CT-179 for Recurrent and Newly-diagnosed Glioblastoma | Glioblastoma; Brain/CNS tumours, multiple or any | Adults only (18 Years–75 Years) | Ph1 | Opening soon | 6 (0) | NSW,QLD,VIC | 2026-07-31 | 2026-12-02 | Olivia Newton-John Cancer Research Institute |
| [NCT06333899](https://clinicaltrials.gov/study/NCT06333899) | Lorlatinib for Newly-Diagnosed High-Grade Glioma With ROS or ALK Fusion | Glioblastoma; DIPG / diffuse midline glioma; High-grade glioma (other/paediatric) | Children and adults (1 Year–21 Years) | Early Ph1 | Opening soon | 3 (0) | NSW,QLD,WA | 2024-03-27 | 2026-06-29 | Nationwide Children's Hospital |
| [NCT05839379](https://clinicaltrials.gov/study/NCT05839379) | Targeted Pediatric High-Grade Glioma Therapy | Glioblastoma; DIPG / diffuse midline glioma; High-grade glioma (other/paediatric); Brain/CNS tumours, multiple or any | Children and adults (12 Months–39 Years) | N/A | Listed as recruiting | 4 (4) | NSW,QLD,VIC,WA | 2023-05-03 | 2026-09-08 | Nationwide Children's Hospital |
| [NCT05843253](https://clinicaltrials.gov/study/NCT05843253) | Study of Ribociclib and Everolimus in HGG and DIPG or Ribociclib and Temozolomide in DHG, H3G34-mutant | Glioblastoma; DIPG / diffuse midline glioma; High-grade glioma (other/paediatric); Brain/CNS tumours, multiple or any | Children and adults (12 Months–39 Years) | Ph2 | Listed as recruiting | 4 (4) | NSW,QLD,VIC,WA | 2023-05-06 | 2026-05-29 | Nationwide Children's Hospital |
| [NCT04094610](https://clinicaltrials.gov/study/NCT04094610) | A Study of Repotrectinib in Pediatric and Young Adult Subjects Harboring ALK, ROS1, OR NTRK1-3 Alterations | Glioblastoma; High-grade glioma (other/paediatric); Brain/CNS tumours, multiple or any | Children and adults (no min–25 Years) | Ph1/Ph2 | Listed as recruiting | 4 (3) | NSW,QLD,WA | 2019-09-19 | 2026-09-25 | Turning Point Therapeutics, Inc. |
| [NCT03970447](https://clinicaltrials.gov/study/NCT03970447) | A Trial to Evaluate Multiple Regimens in Newly Diagnosed and Recurrent Glioblastoma | Glioblastoma; IDH-mutant astrocytoma / oligodendroglioma | Adults only (18 Years–no max) | Ph2/Ph3 | Listed as recruiting | 6 (5) | NSW,QLD,SA,VIC | 2019-05-31 | 2026-11-02 | Global Coalition for Adaptive Research |
| [NCT07712770](https://clinicaltrials.gov/study/NCT07712770) | Pilot Radioembolisation Clinical Trial Assessing Safety and Efficacy in Recurrent Glioma | Glioblastoma; IDH-mutant astrocytoma / oligodendroglioma | Adults only (18 Years–no max) | Early Ph1 | Opening soon | 1 (0) | VIC | 2026-07-17 | 2026-07-17 | Olivia Newton-John Cancer Research Institute |
| [NCT07908147](https://clinicaltrials.gov/study/NCT07908147) | Biomarker-guided RAdiation-deferring Treatment in Younger GBM Patients - Pilot Study | Glioblastoma; IDH-mutant astrocytoma / oligodendroglioma | Adults only (18 Years–55 Years) | Early Ph1 | Opening soon | 1 (0) | VIC | 2026-10-30 | 2026-10-30 | Olivia Newton-John Cancer Research Institute |
| [NCT06326411](https://clinicaltrials.gov/study/NCT06326411) | A Study to Investigate the Safety and Efficacy of NST-628 Oral Tablets in Subjects With Solid Tumors | Glioma (unspecified) | Adults only (18 Years–no max) | Ph1 | Listed as recruiting | 6 (5) | NSW,QLD,SA,VIC | 2024-03-22 | 2026-04-20 | Nested Therapeutics, Inc |
| [NCT07465796](https://clinicaltrials.gov/study/NCT07465796) | A First-in-Human Study of the CIPHER System During Brain Surgery for Newly Diagnosed Glioma | Glioma (unspecified) | Adults only (18 Years–75 Years) | N/A | Listed as recruiting | 1 (1) | VIC | 2026-03-12 | 2026-06-03 | Coherence Neuro Australia Pty Limited |
| [NCT05303519](https://clinicaltrials.gov/study/NCT05303519) | SIGMA (Safusidenib in IDH1 Mutant Glioma Maintenance) | IDH-mutant astrocytoma / oligodendroglioma | Adults only (18 Years–no max) | Ph3 | Listed as recruiting | 6 (6) | NSW,QLD,VIC,WA | 2022-03-31 | 2026-11-17 | Nuvation Bio Inc. |
| [NCT06809322](https://clinicaltrials.gov/study/NCT06809322) | Vorasidenib Maintenance for IDH Mutant Astrocytoma | IDH-mutant astrocytoma / oligodendroglioma | Adults only (18 Years–no max) | Ph3 | Listed as recruiting | 10 (3) | VIC,WA,state not stated | 2025-02-05 | 2026-12-04 | European Organisation for Research and Treatment of Cancer - EORTC |
| [NCT07286292](https://clinicaltrials.gov/study/NCT07286292) | Vorasidenib Study in Pediatric Participants With Grade 2 Astrocytoma or Oligodendroglioma With an IDH1 or IDH2 Mutation | IDH-mutant astrocytoma / oligodendroglioma | Children only (12 Years–17 Years) | Ph2 | Listed as recruiting | 1 (1) | NSW | 2025-12-16 | 2026-12-14 | Institut de Recherches Internationales Servier (I.R.I.S.) |
| [NCT06161974](https://clinicaltrials.gov/study/NCT06161974) | Study of Olutasidenib and Temozolomide in HGG | IDH-mutant astrocytoma / oligodendroglioma; DIPG / diffuse midline glioma; High-grade glioma (other/paediatric); Brain/CNS tumours, multiple or any | Children and adults (12 Years–39 Years) | Ph2 | Listed as recruiting | 3 (2) | NSW,WA | 2023-12-08 | 2026-11-24 | Rigel Pharmaceuticals |
| [NCT04775485](https://clinicaltrials.gov/study/NCT04775485) | A Study to Evaluate Tovorafenib in Pediatric and Young Adult Participants With Relapsed or Progressive Low-Grade Glioma and Advance Solid Tumors | Low-grade glioma | Children and adults (6 Months–25 Years) | Ph2 | Needs verification | 5 (5) | NSW,QLD,VIC,WA | 2021-03-01 | 2025-04-10 | Day One Biopharmaceuticals, Inc. |
| [NCT05230758](https://clinicaltrials.gov/study/NCT05230758) | Effect of Metformin on Behaviour and the Brain in Children Treated for a Brain Tumour | Medulloblastoma / embryonal / AT/RT; Brain/CNS tumours, multiple or any | Children and adults (7 Years–21 Years) | Ph3 | Listed as recruiting | 6 (5) | NSW,SA,VIC,WA | 2022-02-09 | 2026-09-24 | Donald Mabbott |
| [NCT04684368](https://clinicaltrials.gov/study/NCT04684368) | A Study of a New Way to Treat Children and Young Adults With a Brain Tumor Called NGGCT | Medulloblastoma / embryonal / AT/RT; CNS germ cell tumour; Brain/CNS tumours, multiple or any | Children and adults (3 Years–29 Years) | Ph2 | Listed as recruiting | 6 (6) | NSW,QLD,SA,VIC,WA | 2020-12-24 | 2026-09-23 | Children's Oncology Group |
| [NCT07104032](https://clinicaltrials.gov/study/NCT07104032) | IGNITE: Study of Tirabrutinib vs Rituximab and Temozolomide for Relapsed/Refractory Primary Central Nervous System Lymphoma (PCNSL) | Primary CNS lymphoma | Adults only (18 Years–no max) | Ph3 | Listed as recruiting | 2 (2) | VIC,state not stated | 2025-08-05 | 2026-12-15 | Ono Pharmaceutical Co., Ltd. |
| [NCT06914128](https://clinicaltrials.gov/study/NCT06914128) | A Study of PRMT5 Inhibitor BAY 3713372 in Participants With MTAP-deleted Solid Tumors | Glioblastoma | Adults only (18 Years–no max) | Ph1/Ph2 | Listed as recruiting | 4 (3) | NSW | 2025-04-06 | 2026-11-12 | Bayer |
| [NCT07524140](https://clinicaltrials.gov/study/NCT07524140) | A First-in-Human Study of ZE94-0605 in Patients With Advanced Solid Tumors | Glioblastoma | Adults only (18 Years–no max) | Ph1 | Listed as recruiting | 2 (2) | NSW,SA | 2026-04-13 | 2026-11-09 | Eilean Therapeutics |
| [NCT05417594](https://clinicaltrials.gov/study/NCT05417594) | Study of AZD9574 as Monotherapy and in Combination With Anti-cancer Agents in Participants With Advanced Solid Malignancies | Glioma (unspecified) | Adults only (18 Years–130 Years) | Ph1/Ph2 | Listed as recruiting | 3 (3) | NSW,VIC,state not stated | 2022-06-14 | 2026-12-15 | AstraZeneca |
| [NCT05503797](https://clinicaltrials.gov/study/NCT05503797) | A Study to Assess the Efficacy and Safety of FORE8394 in Participants With Cancer Harboring BRAF Alterations | High-grade glioma (other/paediatric); Low-grade glioma | Children and adults (8 Years–no max) | Ph2 | Listed as recruiting | 5 (5) | NSW,SA,VIC | 2022-08-17 | 2026-12-03 | Fore Biotherapeutics |

## What would change this list

- An ANZCTR export (Recruiting + Not yet recruiting, Australia, condition Cancer > Brain) dropped into `data/raw/`: adds ANZCTR-only trials at the next build.
- Hospital confirmation calls: move studies from "Listed as recruiting" to "Confirmed open" (see `docs/VERIFICATION.md`).
- Registry statuses change daily; the live site re-queries ClinicalTrials.gov on every search.
