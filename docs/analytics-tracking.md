# Analytics & conversion tracking — the index

Single reference for the tags on echo1labs.com. The site loads **one** Google Tag
Manager container, consent-gated, and the Apollo website visitor tracker
(on unless the visitor opts out); everything else is configured inside GTM or
deferred. Every outside service the site uses is named in the Privacy Policy,
Section 6.4 (`lib/legal/privacy-policy.ts`): add a row there when you add one. IDs were salvaged from the prior `echo-1-com` site.

## Codes

| Tag | ID | Status on this site |
|---|---|---|
| Google Tag Manager | `GTM-5BDZ45QD` | **Installed** (Echo 1 Labs dedicated). Loaded in `components/Analytics/GoogleTagManager.tsx` via `GTM_ID` in `lib/site.ts`. Manages GA4 + Google Ads inside the GTM UI. |
| Google Ads | `AW-3601628174` | Configured **inside GTM** (Conversion Linker + conversion tags). No repo code. |
| GA4 Measurement ID | `G-XXXXXXXXXX` | **Placeholder** — paste the real ID from GA4 Admin → Data Streams → Web into the GA4 Configuration tag inside GTM. Not stored in the repo. |
| GTM (Mingma, retired) | `GTM-TKHF2XW6` | **Do not use.** Shared Mingma container, retired on the switch to the dedicated container. |
| Meta Pixel | `4022898854649294` | **Deferred.** Still a Mingma-shared pixel — not wired here to keep the brands unblended. Add only after a dedicated Echo 1 pixel exists. |
| Meta domain verification | `4i151jjoe2ruin028igumdwk0qbovd` | Deferred (Mingma-shared). |
| Apollo website tracker | `685da1797405550015b1c58c` | **Installed** (Echo 1 Labs Apollo account; app ID read from Apollo's install-script endpoint 2026-12-06). Loaded on every page by `components/Analytics/ApolloTracker.tsx` via `APOLLO_APP_ID` in `lib/site.ts`, in the document head. Loads for everyone by default; does **not** load after a banner Decline or when the browser sends Global Privacy Control. Intent paths live in Apollo (Settings, Website Visitors), not in the repo. Not in GTM: do not add an Apollo tag there or it loads twice. |
| RevMethods | `cmieqkmr3000213xanyxpliqc` | Deferred (Mingma-shared). |
| LinkedIn Insight | — | **None.** No partner ID has ever been provisioned. Nothing to wire. |

## Consent

Google Consent Mode v2 defaults **all storage denied** (`components/Analytics/GoogleTagManager.tsx`).
The first-visit banner (`components/ConsentBanner/ConsentBanner.tsx`) writes
`{ analytics, marketing }` to `localStorage['echo1labs_cookie_consent']` and calls
`gtag('consent','update', …)` (see `lib/consent.ts`). GA4/Ads store nothing until
the visitor accepts. This is disclosed in the Privacy summary (`/privacy`).

## Conversion events (dataLayer)

Pushed from the site and wired to GTM triggers:

- `/thank-you` (booking confirmation) → `generate_lead` + legacy `conversion`
  (`components/Analytics/LeadConversion.tsx`, `lead_source: 'strategy_session_booking'`).

- Any click on a link to `/contact` → `contact_cta_click` with `cta_source` (the link's `src`, or `untagged`),
  `cta_position` (`cta`, for example `hero` or `closing`) and `from_path` (`components/Analytics/Attribution.tsx`).
- A sent contact form → `generate_lead` only, with `lead_source: contact_form:<src>` (GA4's recommended lead event). The legacy
  `conversion` event is reserved for booked sessions, so contact leads and bookings stay separate conversion actions in Google Ads.

### Where a lead came from

Key buttons link to `/contact?src=<where>&cta=<position>`: `nav`, `home-hero`, `home-final`, `home-case-previews`,
`case-studies`, `landing-header`, `landing-footer` and `use-case-<slug>` (hero and closing buttons on each use case
page). The contact form sends these with the message as hidden fields (`a_src`, `a_cta`, `a_from`, `a_landing`,
`a_ref`, `a_utm`) and the Slack message and the n8n payload (`attribution`) carry them: campaign tag and button,
the previous page, the first page of the visit, the outside referrer (host and path only) and any `utm_*` tags.
Nothing is stored: `lib/attribution.ts` keeps the values in memory for the life of the tab, so no consent is
needed. A visitor who opens `/contact` directly shows `none (opened the contact page directly)`.

Outbound links on `/thank-you` also carry first-party UTM params
(`utm_source=thank-you`), independent of the tags above.

## To finish inside GTM (tagmanager.google.com, container GTM-5BDZ45QD)

1. GA4 Configuration tag with the real Measurement ID, on All Pages.
2. Google Ads Conversion Linker on All Pages.
3. Google Ads conversion tags wired to the dataLayer events: `form_submission`,
   `generate_lead`, `booking_click`, `quiz_complete`.

## Deferred

Meta and LinkedIn conversion tracking are intentionally out until Echo 1 Labs has
its own (non-Mingma-shared) pixels. When that happens, add them as tags inside the
GTM container and extend the consent `marketing` category to gate them — no new
site code needed beyond the GTM container already installed.
