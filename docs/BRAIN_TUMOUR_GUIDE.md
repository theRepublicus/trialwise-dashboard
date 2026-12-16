# Brain tumour grades, treatment stages and common medicines: sources

The patient-facing text is in `site/index.html` (`CANCER_TYPES`, `pageGrades`, glossary). This file records where it comes from.

## Grades, not stages
Primary brain tumours use the WHO CNS grade (1 to 4) plus molecular markers (IDH, 1p/19q, MGMT, H3 K27M, BRAF), not TNM stage 1 to 4. Source: Louis et al., WHO CNS5 classification, Neuro-Oncology 2021, https://doi.org/10.1093/neuonc/noab106. Medulloblastoma and germ cell tumours are also assessed for spread through the spinal fluid (M stage).

## Treatment stage (main navigation)
The quiz asks where the person is in treatment, using eight steps: MRI found a tumour; awaiting surgery; recently diagnosed (has pathology); during radiotherapy/chemotherapy; maintenance; monitoring (stable scans); first recurrence; treatment stopped working. Results are sorted by whether a study's title/conditions fit that step (for example "newly diagnosed" against "recurrent"), and the card says what to check. It never decides eligibility.

## Common medicines (as stated on the guide pages)
| Medicine | Used for | Evidence |
|---|---|---|
| Temozolomide with and after radiotherapy | Glioblastoma, standard first treatment | Stupp et al., NEJM 2005, https://doi.org/10.1056/NEJMoa043330 |
| PCV (procarbazine, lomustine, vincristine) after radiotherapy | Oligodendroglioma (1p/19q codeleted) | Cairncross et al., JCO 2013, https://doi.org/10.1200/JCO.2012.43.2674; van den Bent et al., JCO 2013, https://doi.org/10.1200/JCO.2012.43.2229 |
| Vorasidenib | Grade 2 IDH-mutant glioma after surgery | Mellinghoff et al. (INDIGO), NEJM 2023, https://doi.org/10.1056/NEJMoa2304194 |
| Dabrafenib + trametinib | Paediatric low-grade glioma with BRAF V600E | Bouffet et al., NEJM 2023, https://doi.org/10.1056/NEJMoa2303815 |
| Tumour treating fields (device) | Glioblastoma, with temozolomide | Stupp et al. (EF-14), JAMA 2017, https://doi.org/10.1001/jama.2017.18718 |
| Lomustine, bevacizumab | Recurrent glioblastoma | eviQ protocols, https://www.eviq.org.au |
| Carboplatin + vincristine, vinblastine | Paediatric low-grade glioma | eviQ / COG standard regimens |
| Cisplatin, vincristine, cyclophosphamide, lomustine after craniospinal radiotherapy | Medulloblastoma | eviQ / COG standard regimens |
| High-dose methotrexate-based chemotherapy with rituximab (e.g. MATRix) | Primary CNS lymphoma | eviQ |
| Carboplatin + etoposide (± ifosfamide), then radiotherapy | CNS germ cell tumours | eviQ / COG |
| Dexamethasone; levetiracetam | Swelling; seizures (supportive, all types) | Cancer Council Australia, https://www.cancer.org.au/cancer-information/types-of-cancer/brain-cancer |

**Verification status of these sources:** all DOIs above were checked to resolve on 16 Dec 2026; article text was not re-read in this session (publisher sites blocked automated access). Australian availability and PBS listing of vorasidenib, tovorafenib, ONC201 (dordaviprone) and tumour treating fields were **not** verified, so the site tells patients to ask about access rather than stating it. A clinician should review the guide pages before public launch.
