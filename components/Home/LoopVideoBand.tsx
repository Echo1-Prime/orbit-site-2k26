'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './LoopVideoBand.module.css';

/* Home page video band: the Nov 5 15 second cut (silent, 9:16) looping on one side, the call to
   action on the other. Reduced motion shows the poster only. Copy is Josh-approved wording from the
   site's own CTA ("Start the conversation") and links to the existing /contact route. */
const VIDEO = '/videos/home/nov5-pitch-15.mp4';
const POSTER = '/videos/home/nov5-pitch-15-poster.jpg';
const ALT =
  'A 15 second film. A clock runs fast while the text asks where your time goes, then points to echo1labs.com.';

export default function LoopVideoBand() {
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  /* Auto-playing motion needs a way to stop it (WCAG 2.2.2). */
  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section data-band="dark" aria-labelledby="loop-video-heading" className={styles.band}>
      <div className={styles.inner}>
        <div className={`${styles.media} ${styles.mediaWrap}`}>
          {reduced ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.frame} src={POSTER} alt={ALT} loading="lazy" width={720} height={1280} />
          ) : (
            <video
              ref={videoRef}
              className={styles.frame}
              src={VIDEO}
              poster={POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              width={720}
              height={1280}
              aria-label={ALT}
            />
          )}
          {!reduced && (
            <button
              type="button"
              className={styles.pause}
              onClick={toggle}
              aria-label={paused ? 'Play the film' : 'Pause the film'}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
        <div className={styles.copy}>
          <h2 id="loop-video-heading" className={styles.heading}>
            Where is your time going?
          </h2>
          <p className={styles.sub}>
            Tell us what slows your team down. We will show you how Echo 1 Labs takes the repeatable work off
            your plate.
          </p>
          <Link href="/contact" className={styles.cta}>
            Start the conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
