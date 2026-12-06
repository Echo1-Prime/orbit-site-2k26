'use client';

import { useEffect, useState } from 'react';
import { readConsent, writeConsent } from '@/lib/consent';
import styles from './ConsentBanner.module.css';

// First-visit cookie banner for Google Consent Mode v2. Renders nothing on the
// server and nothing once a choice is stored, so returning visitors never see
// it. Accept grants analytics + Google Ads; Decline keeps everything denied and
// also stops the Apollo visitor tracker (ApolloTracker reads marketing: false).
// Consent Mode defaults to denied (see GoogleTagManager), so no tag stores data
// before a choice is made either way.

export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (readConsent() !== null) return;
    // Global Privacy Control (navigator.globalPrivacyControl) is an opt-out
    // preference signal under the TDPSA and CCPA. Treat it as a decline,
    // store it, and skip the banner.
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.globalPrivacyControl === true) {
      writeConsent({ analytics: false, marketing: false });
      return;
    }
    setShow(true);
  }, []);

  const choose = (accepted: boolean) => {
    writeConsent({ analytics: accepted, marketing: accepted });
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className={styles.banner} role="dialog" aria-live="polite" aria-label="Cookie consent">
      <p className={styles.text}>
        We use Apollo to see which companies visit this site, and Google Analytics and Google Ads
        cookies to understand traffic and measure our campaigns. Google cookies are set only if you
        accept. Decline turns off Apollo and Google. See our{' '}
        <a href="/privacy" className={styles.link}>privacy policy</a>.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.accept} onClick={() => choose(true)}>
          Accept
        </button>
        <button type="button" className={styles.decline} onClick={() => choose(false)}>
          Decline
        </button>
      </div>
    </div>
  );
}
