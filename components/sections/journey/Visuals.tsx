import { Check } from "lucide-react";
import { demo } from "@/config/content";
import { photos } from "@/config/site";
import { cn } from "@/lib/cn";
import { Media } from "@/components/ui/Media";
import { UssdCodeLoader } from "@/components/ussd/UssdCodeLoader";

/** Small illustrations for each step of the journey. All figures are examples. */

const panel = "relative flex min-h-[18rem] items-center justify-center overflow-hidden rounded-2xl p-6 sm:p-8";
const caption = "absolute bottom-3 left-4 text-xs text-neu-600";

export function VouchVisual() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sec-900">
      <Media slot={photos.marketPakuro} tone="sec" sizes="(min-width: 1024px) 40vw, 100vw" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neu-900/75 to-transparent" />
      <p className="absolute bottom-4 left-5 rounded-md bg-white px-3 py-1.5 text-sm font-semibold text-neu-900">Vetted and approved by two people</p>
    </div>
  );
}

/** A simple stacked card list used for the staff and process steps. */
function Stack({ title, rows, tone = "bg-ter-50" }: { title: string; rows: { label: string; note?: string; done?: boolean }[]; tone?: string }) {
  return (
    <div className={cn(panel, tone)}>
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-card ring-1 ring-neu-200">
        <p className="eyebrow text-ter-700">{title}</p>
        <ul className="mt-3 divide-y divide-neu-200">
          {rows.map((r) => (
            <li key={r.label} className="flex items-center gap-3 py-2.5 text-sm">
              <span aria-hidden className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full", r.done ? "bg-ter-600 text-white" : "border border-neu-300")}>
                {r.done && <Check className="h-3 w-3" />}
              </span>
              <span className="font-semibold text-neu-900">{r.label}</span>
              {r.note && <span className="ml-auto text-xs text-neu-600">{r.note}</span>}
            </li>
          ))}
        </ul>
      </div>
      <p className={caption}>Illustration</p>
    </div>
  );
}

export function ApplyVisual() {
  return <Stack title="KinMaster application" rows={[{ label: "Personal details, NIN, BVN", done: true }, { label: "Addresses and bank details", done: true }, { label: "Guarantor and passport photo", done: true }, { label: "Operations check", note: "Within 24 hours" }]} />;
}

export function EnrolVisual() {
  return <Stack title="Borrower enrolment" rows={[{ label: "Met in person", done: true }, { label: "Bank details and ID captured", done: true }, { label: "KinLend approval", done: true }, { label: "Phone number whitelisted", note: "Short code on" }]} />;
}

export function UssdVisual() {
  const lines = ["1. Request Loan", "2. Repay Loan", "3. Check Balance", "4. Support"];
  return (
    <div className={cn(panel, "bg-ter-50")}>
      <div className="w-full max-w-xs rounded-[1.4rem] bg-white p-5 shadow-card ring-1 ring-neu-200">
        <p className="text-sm font-medium text-neu-900">Welcome {demo.name}</p>
        <ul className="mt-2 space-y-1 text-sm">
          {lines.map((l, i) => (
            <li key={l} className={cn("rounded-md px-2 py-1", i === 0 ? "bg-ter-100 font-semibold text-ter-800" : "text-neu-700")}>{l}</li>
          ))}
        </ul>
        <p className="mt-3 border-t border-neu-200 pt-3 text-xs text-neu-600">Confirm with your 4-digit KinPin</p>
      </div>
      <p className={caption}>Illustration</p>
    </div>
  );
}

export function ReviewVisual() {
  return <Stack title="Before release" rows={[{ label: "Operations review", note: "First check", done: true }, { label: "Account prepares payout", note: "Payment maker", done: true }, { label: "Ready for Management", note: "Awaiting release" }]} />;
}

export function ReleaseVisual() {
  return <Stack title="Two people before money moves" rows={[{ label: "Prepared by Account", done: true }, { label: "Released by Management", note: "A different person", done: true }]} tone="bg-neu-100" />;
}

export function BankVisual() {
  return (
    <div className={cn(panel, "bg-ter-50")}>
      <div className="w-full max-w-xs rounded-2xl bg-ter-600 p-6 text-white shadow-pop">
        <p className="eyebrow text-ter-300">KinPay</p>
        <p className="mt-6 text-sm text-white/70">Paid to your validated bank account</p>
        <p className="mt-1 text-2xl font-extrabold">KinLend to you, directly</p>
        <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/70">
          <span>No agent in between</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-white"><Check className="h-3.5 w-3.5" /> SMS to you and your KinMaster</span>
        </div>
      </div>
      <p className={caption}>Illustration</p>
    </div>
  );
}

export function RepayVisual() {
  return (
    <div className={cn(panel, "bg-ter-600 text-white")}>
      <div className="flex flex-col items-start gap-5">
        <p className="text-sm font-medium text-white/70">Repay Loan, from your registered phone</p>
        <UssdCodeLoader size="xl" tone="light" />
        <ul className="flex flex-wrap gap-2 text-xs font-semibold">
          {["Direct debit", "Virtual account fallback", "Extra reminders"].map((s) => (
            <li key={s} className="rounded-md border border-white/25 px-2.5 py-1">{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HelpVisual() {
  return <Stack title="Who to contact" rows={[{ label: "Borrowers", note: "Support on the short code" }, { label: "KinMasters", note: "0700 546 6729" }, { label: "Personal data", note: "dpo@kinlend.ng" }]} tone="bg-neu-100" />;
}
