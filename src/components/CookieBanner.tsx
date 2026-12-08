import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const KEY = 'socavalley_cookie_consent';

export const CookieBanner = () => {
  const [show, setShow] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const t = setTimeout(() => setShow(true), 1400);
        return () => clearTimeout(t);
      }
    } catch {
      /* storage blocked: don't nag */
    }
  }, []);

  const save = (prefs: { analytics: boolean; marketing: boolean }) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ necessary: true, ...prefs, timestamp: new Date().toISOString() }));
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 md:bottom-6 left-3 right-3 md:left-6 md:right-auto md:max-w-[400px] z-[120]"
          role="dialog"
          aria-label="Cookie preferences"
        >
          <div className="rounded-[22px] bg-paper text-ink border hairline p-6 shadow-[0_24px_60px_-20px_rgba(28,36,32,.4)]">
            <p className="font-display text-xl tracking-tight">A quick note on cookies</p>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">
              We use essential cookies for bookings and the cart, and, if you allow it, anonymous analytics to improve the site.
            </p>

            {showSettings && (
              <div className="mt-4 grid gap-2 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-linen px-4 py-3">
                  <span>Essential</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-river">Always on</span>
                </div>
                <label className="flex items-center justify-between rounded-xl bg-linen px-4 py-3 cursor-pointer">
                  <span>Anonymous analytics</span>
                  <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="h-4 w-4 accent-[#1f6b60]" />
                </label>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {showSettings ? (
                <button onClick={() => save({ analytics, marketing: false })} className="btn btn-dark !py-3 flex-1">Save choices</button>
              ) : (
                <>
                  <button onClick={() => save({ analytics: true, marketing: true })} className="btn btn-dark !py-3 flex-1">Accept all</button>
                  <button onClick={() => save({ analytics: false, marketing: false })} className="btn btn-ghost !py-3 flex-1">Essential only</button>
                </>
              )}
            </div>
            <button
              onClick={() => setShowSettings((v) => !v)}
              className="mt-3 text-xs text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              {showSettings ? 'Back' : 'Customise'}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
