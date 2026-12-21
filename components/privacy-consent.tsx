'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { privacyRoute } from '@/lib/shared';

const consentKey = 'pigeon.analytics-consent.v1';
const preferencesEvent = 'pigeon:privacy-preferences';
const declinedParam = 'privacy-choice';
type Consent = 'allowed' | 'declined';

function resolveConsent(value: string | null): Consent | null {
  if (new URLSearchParams(window.location.search).get(declinedParam) === 'declined') {
    return 'declined';
  }
  return value === 'allowed' || value === 'declined' ? value : null;
}

function reloadAfterDecline(saved: boolean) {
  // Removing script elements cannot stop their running listeners or timers.
  if (saved) {
    window.location.reload();
    return;
  }
  const url = new URL(window.location.href);
  url.searchParams.set(declinedParam, 'declined');
  window.location.replace(url.href);
}

export function PrivacySettingsButton() {
  return (
    <Button
      variant="link"
      className="privacy-settings-button"
      onClick={() => window.dispatchEvent(new Event(preferencesEvent))}
    >
      隐私设置
    </Button>
  );
}

export function PrivacyConsent() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(consentKey);
    } catch {
      // An unavailable preference store must never enable analytics.
    }
    const choice = resolveConsent(saved);
    setConsent(choice);
    setOpen(choice === null);

    function openPreferences() {
      triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    }
    window.addEventListener(preferencesEvent, openPreferences);
    return () => window.removeEventListener(preferencesEvent, openPreferences);
  }, []);

  useEffect(() => {
    if (open && triggerRef.current) headingRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    function syncConsent(event: StorageEvent) {
      if (event.key !== consentKey && event.key !== null) return;
      try {
        if (event.storageArea !== localStorage) return;
      } catch {
        reloadAfterDecline(false);
        return;
      }
      const choice = resolveConsent(event.newValue);
      if (consent === 'allowed' && choice !== 'allowed') {
        reloadAfterDecline(true);
        return;
      }
      setConsent(choice);
      setOpen(choice === null);
    }
    window.addEventListener('storage', syncConsent);
    return () => window.removeEventListener('storage', syncConsent);
  }, [consent]);

  function choose(choice: Consent) {
    let saved = false;
    try {
      localStorage.setItem(consentKey, choice);
      saved = true;
    } catch {
      // The choice still applies to this visit when it cannot be saved.
    }
    if (saved && new URLSearchParams(window.location.search).has(declinedParam)) {
      const url = new URL(window.location.href);
      url.searchParams.delete(declinedParam);
      window.history.replaceState(window.history.state, '', url);
    }
    if (consent === 'allowed' && choice === 'declined') {
      reloadAfterDecline(saved);
      return;
    }
    setConsent(choice);
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
    triggerRef.current = null;
  }

  return (
    <>
      {consent === 'allowed' && (
        <>
          <Script
            src="https://analytics.nexaorion.tech/script.js"
            data-website-id="1c8cfc40-adaa-4ca6-aa5c-ec54bba30870"
          />
          <Script
            src="https://analytics.nexaorion.tech/recorder.js"
            data-website-id="1c8cfc40-adaa-4ca6-aa5c-ec54bba30870"
            data-sample-rate="0.15"
            data-mask-level="moderate"
            data-max-duration="300000"
          />
        </>
      )}
      {open && (
        <section
          className={`privacy-banner${pathname === '/' ? ' dark' : ''}`}
          aria-labelledby="privacy-banner-title"
          aria-describedby="privacy-banner-description"
        >
          <div className="privacy-banner__inner">
            <div className="privacy-banner__copy">
              <h2 ref={headingRef} id="privacy-banner-title" tabIndex={-1}>帮助我们做得更好</h2>
              <p id="privacy-banner-description">
                允许我们了解您的访问情况来帮助发现问题、改进体验吗？
                暂不允许也不影响浏览和下载软件，您随时可以在页脚的 “隐私设置” 中更改选项。
                <Link href={privacyRoute}>查看我们的隐私政策</Link>
              </p>
            </div>
            <div className="privacy-banner__actions">
              <Button variant="outline" size="lg" onClick={() => choose('declined')}>
                暂不允许
              </Button>
              <Button variant="outline" size="lg" onClick={() => choose('allowed')}>
                允许
              </Button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
