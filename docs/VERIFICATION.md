# How Trialwise Brain shows how current a listing is

Registry listings are often out of date. A registry update can be an administrative change and does not guarantee recruitment is still open. Every study card therefore shows four separate timestamps and one verification status.

## Four timestamps (on every card)

| Timestamp | Source | What it tells the patient |
|---|---|---|
| First listed | ClinicalTrials.gov `StudyFirstPostDate`; ANZCTR approval/registration date; ICTRP `Date_registration` | When the trial became publicly registered |
| Last registry update | ClinicalTrials.gov `LastUpdatePostDate` (ANZCTR copy has none) | When the published record changed |
| Last checked by Trialwise | Time of the live ClinicalTrials.gov query, or the ANZCTR export date | When our system checked the sources |
| Last hospital confirmation | `HOSPITAL_CONFIRMATIONS` in `site/index.html` | Whether the hospital has confirmed availability. Shows "Awaiting confirmation" until one is recorded |

## Verification status

| Status | Rule in code (`verifyStatus`) |
|---|---|
| 🟢 Confirmed open | A hospital confirmation dated within the last 30 days |
| 🔵 Listed as recruiting | Overall status Recruiting, at least one Australian site Recruiting, record updated within 12 months |
| 🟠 Needs verification | Record not updated for over 12 months, statuses conflict or are missing, or the study comes only from our ANZCTR copy (no site status) |
| 🟣 Opening soon | No Australian site recruiting, and the study or a site is Not yet recruiting |
| ⚪ Closed or paused | Overall status closed/suspended, or every Australian site closed |

## Recording a hospital confirmation

Add an entry to `HOSPITAL_CONFIRMATIONS` in `site/index.html`:

```js
const HOSPITAL_CONFIRMATIONS = {
  "NCT07100730": { date: "2026-12-16", site: "Gold Coast University Hospital", by: "phone" }
};
```

It shows as "Confirmed open" for 30 days, then falls back to the registry-based status. Open decision: who calls sites, how often, and whether this moves to a data file or database.
