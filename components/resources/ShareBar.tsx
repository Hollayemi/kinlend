"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";
import { track } from "@/lib/analytics";
import { buttonClasses } from "@/components/ui/button-styles";

/** Share to WhatsApp (the highest-reach channel for this audience) or copy the link. */
export function ShareBar({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      track("share_click", { channel: "copy" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard can be blocked; the WhatsApp button still works. */
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-sm font-semibold text-neu-900">Share this</p>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("share_click", { channel: "whatsapp" })}
        className={buttonClasses({ variant: "secondary", size: "sm" })}
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
      <button type="button" onClick={copy} className={buttonClasses({ variant: "secondary", size: "sm" })}>
        {copied ? <Check className="h-4 w-4 text-pri-700" /> : <Link2 className="h-4 w-4" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
