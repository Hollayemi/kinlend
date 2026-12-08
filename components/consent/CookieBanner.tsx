"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { siteConfig } from "@/config/site";
import { readConsent, writeConsent } from "@/lib/consent";
import { easeOut } from "@/lib/motion";
import { buttonClasses } from "@/components/ui/button-styles";

/**
 * Asks once, with "Accept" and "Reject" given equal weight. Refusing never
 * limits the site. Reopens from the footer's "Cookie settings" link.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<boolean | null>(null);

  useEffect(() => {
    const initialize = window.setTimeout(() => {
      const c = readConsent();
      setCurrent(c ? c.analytics : null);
      if (!c) setOpen(true);
    }, 0);
    const reopen = () => {
      setCurrent(readConsent()?.analytics ?? null);
      setOpen(true);
    };
    window.addEventListener("kinlend:open-cookie-settings", reopen);
    return () => {
      window.clearTimeout(initialize);
      window.removeEventListener("kinlend:open-cookie-settings", reopen);
    };
  }, []);

  const choose = (analytics: boolean) => {
    writeConsent(analytics);
    setCurrent(analytics);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <m.section
          role="dialog"
          aria-label="Cookie settings"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.3, ease: easeOut }}
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-md rounded-2xl border border-neu-200 bg-white p-5 shadow-pop sm:inset-x-auto sm:bottom-5 sm:left-5 sm:mx-0"
        >
          <h2 className="text-base font-bold text-neu-900">Cookies on this site</h2>
          <p className="mt-2 text-sm leading-relaxed text-neu-700">
            We use essential cookies to make the site work. With your agreement we also count visits and taps on links like &ldquo;Find a KinMaster&rdquo;, so we can improve it. We use no advertising cookies.{" "}
            <Link href={`${siteConfig.routes.privacy}#cookies`} className="font-semibold text-ter-700 underline underline-offset-2">
              Read how
            </Link>
            .
          </p>
          {current !== null && (
            <p className="mt-2 text-xs text-neu-600">Right now analytics is {current ? "on" : "off"}.</p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => choose(false)} className={buttonClasses({ variant: "secondary", size: "md" })}>
              Reject
            </button>
            <button type="button" onClick={() => choose(true)} className={buttonClasses({ variant: "primary", size: "md" })}>
              Accept
            </button>
          </div>
        </m.section>
      )}
    </AnimatePresence>
  );
}
