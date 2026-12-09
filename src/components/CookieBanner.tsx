import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { applyConsent, hasOptionalTools, OPEN_EVENT, readConsent, saveConsent } from '../lib/consent';

/**
 * Cookie banner. Shows by itself only when the site uses something that needs consent
 * (see lib/consent.ts); "Cookie settings" in the footer always opens it.
 * "Reject" and "Accept" are equal: same size, colour and position.
 */
export const CookieBanner = () => {
  const [show, setShow] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const current = readConsent();
    applyConsent(current);
    let t = 0;
    if (!current && hasOptionalTools) t = window.setTimeout(() => setShow(true), 1400);
    const open = () => {
      setAnalytics(Boolean(readConsent()?.analytics));
      setShowSettings(true);
      setShow(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_EVENT, open);
    };
  }, []);

  const decide = (a: boolean) => {
    saveConsent({ analytics: a });
    setShow(false);
    setShowSettings(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 md:bottom-6 left-3 right-3 md:left-6 md:right-auto md:max-w-[420px] z-[120]"
          role="dialog"
          aria-label="Cookie settings"
        >
          <div className="rounded-[22px] bg-paper text-ink border hairline p-6 shadow-[0_24px_60px_-20px_rgba(28,36,32,.4)]">
            <p className="font-display text-xl tracking-tight">Cookies on this site</p>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">
              {hasOptionalTools
                ? 'We use necessary storage so the site works and, only if you allow it, analytics to see how the site is used.'
                : 'We use only necessary storage so the site works (your cookie choice and the shop cart). No analytics, no advertising.'}{' '}
              <Link to="/cookies" onClick={() => setShow(false)} className="underline underline-offset-4 hover:text-ink">
                Cookie policy
              </Link>
            </p>

            {showSettings && (
              <div className="mt-4 grid gap-2 text-sm">
                <div className="flex items-center justify-between gap-4 rounded-xl bg-linen px-4 py-3">
                  <span>Necessary</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-river">Always on</span>
                </div>
                {hasOptionalTools && (
                  <label className="flex items-center justify-between gap-4 rounded-xl bg-linen px-4 py-3 cursor-pointer">
                    <span>Analytics (Google Analytics)</span>
                    <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="h-5 w-5 accent-[#1f6b60]" />
                  </label>
                )}
              </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-2">
              {hasOptionalTools ? (
                showSettings ? (
                  <button onClick={() => decide(analytics)} className="btn btn-dark !py-3 col-span-2">Save choices</button>
                ) : (
                  <>
                    <button onClick={() => decide(false)} className="btn btn-dark !py-3">Reject</button>
                    <button onClick={() => decide(true)} className="btn btn-dark !py-3">Accept</button>
                  </>
                )
              ) : (
                <button onClick={() => decide(false)} className="btn btn-dark !py-3 col-span-2">OK</button>
              )}
            </div>
            {hasOptionalTools && !showSettings && (
              <button onClick={() => setShowSettings(true)} className="mt-3 text-xs text-ink-soft underline underline-offset-4 hover:text-ink">
                Settings
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
