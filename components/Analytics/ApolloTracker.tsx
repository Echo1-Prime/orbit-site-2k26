import Script from 'next/script';
import { APOLLO_APP_ID } from '@/lib/site';
import { CONSENT_KEY } from '@/lib/consent';

// Apollo website visitor tracker, on every page.
//
// Loads for every visitor by default (Josh, 2026-12-06). Two opt-outs are
// honored before the loader runs, because both are legal opt-out requests:
//   1. Global Privacy Control (navigator.globalPrivacyControl === true), the
//      opt-out preference signal the CCPA and TDPSA require us to honor.
//   2. A stored Decline from ConsentBanner (marketing: false). ConsentBanner
//      also stores a decline when it sees GPC.
// A decline takes effect from the next full page load.
//
// The body of initApollo is Apollo's official snippet, unchanged, from the
// install-script endpoint (2026-12-06). It must run exactly once per page:
// the Script id dedupes it. beforeInteractive puts it in the document head of
// the server HTML, as Apollo's placement rules ask.

const apolloLoader = `
(function(){
  try {
    if (navigator.globalPrivacyControl === true) return;
    var c = JSON.parse(localStorage.getItem('${CONSENT_KEY}') || 'null');
    if (c && c.marketing === false) return;
  } catch (e) {}
  function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,o.onload=function(){window.trackingFunctions.onLoad({appId:"${APOLLO_APP_ID}"})},document.head.appendChild(o)}initApollo();
})();
`;

export default function ApolloTracker() {
  return (
    <Script id="apollo-tracker" strategy="beforeInteractive">
      {apolloLoader}
    </Script>
  );
}
