# Dealership & Directory CTR Tracking (GSC Experiment Log)

> **Rule:** Do **not** modify titles or meta descriptions on tracked dealership/directory pages again for **28 days** after launch (`2026-12-01` → `2026-12-29`) so impression, click, and CTR data remain clean and statistically comparable.

## Google Search Console (GSC) Filters

- **Query Filter (Regex — Matches):**
  ```regex
  (dealership|franchise|distributor|dealer)
  ```
- **Page Filter (Regex — Matches):**
  ```regex
  ^https://eparvmotors\.com/(become-a-dealer|dealers(/.*)?|electric-cycle-dealership(/.*)?)$
  ```

- **GA4 Events:**
  - `dealership_form_view` (`city`, `state`, `tier`, `page_type`)
  - `dealership_form_submit` (`city`, `state`, `tier`, `page_type`)

## Change Log

| Date | URL | Change Summary | Primary Keyword |
|---|---|---|---|
| 2026-12-01 | `/become-a-dealer` | Split franchise intent onto `/become-a-dealer`, updated title (53 chars) & meta (153 chars) | `electric cycle dealership` |
| 2026-12-01 | `/dealers` | Scoped `/dealers` to showroom directory only, updated title (53 chars) & meta (146 chars) | `Eparv dealer near me` |
| 2026-12-01 | `/electric-cycle-dealership/delhi-ncr` | Launched Delhi NCR state dealership page | `electric cycle dealership in delhi ncr` |
| 2026-12-01 | `/electric-cycle-dealership/uttar-pradesh` | Launched Uttar Pradesh state dealership page | `electric cycle dealership in uttar pradesh` |
| 2026-12-01 | `/electric-cycle-dealership/bihar` | Launched Bihar state dealership page | `electric cycle dealership in bihar` |
| 2026-12-01 | `/electric-cycle-dealership/madhya-pradesh` | Launched Madhya Pradesh state dealership page | `electric cycle dealership in madhya pradesh` |

## 28-Day Before / After Comparison Template

Baseline window: 28 days prior to launch (`2026-11-03` – `2026-11-30`)  
Post-change window: 28 days post-launch (`2026-12-02` – `2026-12-29`)

| Page URL | Period | Impressions | Clicks | CTR (%) | Avg Position | Notes |
|---|---|---|---|---|---|---|
| `/become-a-dealer` | Before (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Baseline before intent split |
| `/become-a-dealer` | After (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Target: `electric cycle dealership` / `franchise` |
| `/dealers` | Before (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Baseline before directory split |
| `/dealers` | After (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Target: `Eparv dealer near me` |
| `/electric-cycle-dealership/delhi-ncr` | After (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | State hub launch (`2026-12-01`) |
| `/electric-cycle-dealership/uttar-pradesh` | After (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | State hub launch (`2026-12-01`) |
| `/electric-cycle-dealership/bihar` | After (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | State hub launch (`2026-12-01`) |
| `/electric-cycle-dealership/madhya-pradesh` | After (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | State hub launch (`2026-12-01`) |
| `/electric-cycle-dealership/{state}/{city}` | After (28d) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | City pages (`noindex,follow` until gate passed) |
