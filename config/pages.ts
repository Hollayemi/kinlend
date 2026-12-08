import type { Tone } from "@/lib/tone";

/**
 * Copy for the inner pages. Plain words, short sentences. Anything that states
 * a policy, fee or timeline we have not been given is left out on purpose:
 * add it here once the business confirms it.
 */

export type Actor = "You" | "KinMaster" | "KINLEND";
export const actorTone: Record<Actor, Tone> = { You: "pri", KinMaster: "sec", KINLEND: "ter" };

/* ───────────── How it works ───────────── */

export type JourneyVisual = "apply" | "vouch" | "enrol" | "ussd" | "release" | "bank" | "repay" | "help" | "review";

export const journey: { n: string; title: string; body: string; actors: { who: Actor; what: string }[]; visual: JourneyVisual }[] = [
  {
    n: "01",
    title: "Apply to become a KinMaster",
    body: "The applicant chooses Become a KinMaster and gives personal details, NIN, BVN, phone number, home and work addresses, bank details, a community name, their own guarantor and a passport photograph. A membership fee of NGN 3,000 applies, and it is non-refundable if the application is declined. Operations checks the application, with feedback within 24 hours.",
    actors: [
      { who: "KinMaster", what: "Completes the application and names a guarantor." },
      { who: "KINLEND", what: "Operations checks the application." },
    ],
    visual: "apply",
  },
  {
    n: "02",
    title: "Vet and approve the KinMaster",
    body: "The KinMaster is captured, vetted and approved, with two different people involved. This makes them the registered agent who vouches for borrowers in the community. An application still awaiting checks or approval has not completed this stage. Questions go to Operations on 0700 546 6729.",
    actors: [
      { who: "KINLEND", what: "Compliance vets, and a second person approves." },
      { who: "KinMaster", what: "Becomes the registered agent for the community." },
    ],
    visual: "vouch",
  },
  {
    n: "03",
    title: "Enrol the borrower in person",
    body: "The registered KinMaster meets the borrower (the kinsman) and captures bank details and identity documents. KinLend approves the borrower and puts their phone number on the whitelist, the list of numbers allowed to use the short code. Until then there is no short-code access. If a borrower cannot get in, first check they are using the number the KinMaster enrolled.",
    actors: [
      { who: "You", what: "Meet your KinMaster and share your bank details and ID." },
      { who: "KinMaster", what: "Enrols you face to face and vouches for you." },
      { who: "KINLEND", what: "Approves you and registers your phone number." },
    ],
    visual: "enrol",
  },
  {
    n: "04",
    title: "Request a loan on the short code",
    body: "Dial *347*206# from your registered phone and choose Request Loan. Enter the amount, then confirm with your four-digit KinPin. The request goes straight to KinLend, not through the agent. Three wrong KinPin attempts lock the account temporarily. The site sets out no KinPin recovery process, so unresolved access problems go to Support.",
    actors: [
      { who: "You", what: "Dial from your registered phone and confirm with your KinPin." },
      { who: "KinMaster", what: "Does not approve the loan. An introduction is not an approval." },
    ],
    visual: "ussd",
  },
  {
    n: "05",
    title: "Review and prepare the payout",
    body: "Operations reviews the request. Then the Account team prepares the payout for release. These are separate steps. A request that has not completed both is not ready for Management to release.",
    actors: [
      { who: "KINLEND", what: "Operations reviews. Account prepares the payout (the payment maker)." },
    ],
    visual: "review",
  },
  {
    n: "06",
    title: "Management releases the payment",
    body: "Management authorises release after the payout is prepared. A second signature is required, and the person who prepared the payment cannot be the one who releases it. Money never moves on one person's signature.",
    actors: [
      { who: "KINLEND", what: "Management gives the release authorisation." },
    ],
    visual: "release",
  },
  {
    n: "07",
    title: "Funds reach the borrower's bank account",
    body: "The payment goes directly from KinLend into the borrower's own validated bank account. The borrower and the KinMaster both receive SMS notifications. If a payout fails, Operations gives the first response and Credit handles failed payouts and refunds. The agent must never replace a bank payment with cash.",
    actors: [
      { who: "KINLEND", what: "Pays the borrower's own bank account directly." },
      { who: "You", what: "Receive an SMS confirmation." },
      { who: "KinMaster", what: "Receives an SMS too. Never handles the money." },
    ],
    visual: "bank",
  },
  {
    n: "08",
    title: "The borrower repays",
    body: "Repayment runs through a direct debit mandate. A dedicated virtual account is the fallback if direct debit fails. If the borrower's bank does not support direct debit, they are put on the virtual-account path with extra reminders before and on the due date. Use Repay Loan and Check Balance on the short code. Credit handles recovery and unmatched money.",
    actors: [
      { who: "You", what: "Repay by direct debit or your virtual account." },
      { who: "KINLEND", what: "Credit follows up on recovery and unmatched money." },
    ],
    visual: "repay",
  },
  {
    n: "09",
    title: "Get help when progress stops",
    body: "Borrowers choose Support on *347*206#. KinMasters call 0700 546 6729 for agent support and application enquiries. Operations is the first contact, and Credit handles payment exceptions and recovery. Questions about personal data go to dpo@kinlend.ng.",
    actors: [
      { who: "You", what: "Choose Support on the short code." },
      { who: "KinMaster", what: "Calls 0700 546 6729." },
      { who: "KINLEND", what: "Operations responds first. Credit handles exceptions." },
    ],
    visual: "help",
  },
];

export const roles: { who: string; tag: string; items: string[]; tone: Actor }[] = [
  { who: "KinMaster", tag: "Field agent", tone: "KinMaster", items: ["Vouches for borrowers and enrols them in person.", "Handles no cash. Handling cash breaches the agreement."] },
  { who: "Compliance", tag: "KinLend staff", tone: "KINLEND", items: ["Vets people.", "Gives the second signature described in the role guide."] },
  { who: "Operations", tag: "KinLend staff", tone: "KINLEND", items: ["First review of loan requests.", "First response to support enquiries.", "Checks KinMaster applications."] },
  { who: "Credit", tag: "KinLend staff", tone: "KINLEND", items: ["Failed payouts and unmatched money.", "Refunds and recovery."] },
  { who: "Account", tag: "Payment maker", tone: "KINLEND", items: ["Prepares payouts. Preparing does not authorise payment."] },
  { who: "Management", tag: "Release authority", tone: "KINLEND", items: ["Authorises the release of payments.", "Must be a different person from the preparer."] },
  { who: "Super", tag: "Krestkore platform support", tone: "You", items: ["Platform support role.", "Makes no lending decisions."] },
];

/* ───────────── For borrowers ───────────── */

export const lendTo = [
  { title: "Market traders", body: "Restock before the busy days instead of turning customers away.", photo: "marketOgun" },
  { title: "Artisans", body: "Buy materials and equipment, and take on bigger orders.", photo: "tailorWorkshop" },
  { title: "Smallholder farmers", body: "Cover seed, tools and labour before the harvest pays.", photo: "farmerJos" },
] as const;

export const beforeYouConfirm = [
  "The amount you will receive",
  "The fee for the loan",
  "The full amount you will repay",
  "How many weeks the loan runs",
  "When each repayment is due",
];

export const eligibility = [
  "You run or work in a small business, a farm or a cooperative.",
  "A KinMaster in your community knows you and is willing to vouch for you.",
  "A KinMaster has met you in person and vetted you.",
  "KINLEND has reviewed and approved you.",
  "You have a phone. Any phone. A smartphone is not needed.",
];

export const scoreActions = [
  { title: "Repay on time", body: "Every on-time payment strengthens your KinScore." },
  { title: "Refer people you trust", body: "Bring in good borrowers. A strong community lifts everyone." },
  { title: "Keep a clean history", body: "Steady, honest repayment is what unlocks the next rung." },
];

/* ───────────── Find a KinMaster ───────────── */

export const getSteps = [
  { n: "1", title: "Ask in your community", body: "KinMasters are trusted people who live and work where you do: in your market, town union or savings group. Ask your group leader, or message us and we will help you reach one." },
  { n: "2", title: "Meet in person", body: "Your KinMaster meets you at your shop, stall or farm. Be ready to talk about your business and the people who know you." },
  { n: "3", title: "Get vetted and vouched", body: "They check you in person, then vouch for you to KINLEND. Their name is on it, so they take it seriously." },
  { n: "4", title: "Get approved and start", body: "KINLEND reviews and approves you. After that you can apply and repay with the USSD code on any phone." },
];

export const kinMasterWill = [
  "Meet you in person, where you work.",
  "Ask about your business and who knows you.",
  "Explain how the loan, the fee and repayment work.",
  "Vouch for you to KINLEND if they are satisfied.",
];

export const kinMasterWontEver = [
  "Take or hold your repayment money. You pay KINLEND directly.",
  "Ask for your PIN.",
  "Promise you a loan. Approval is KINLEND's decision.",
];

/* ───────────── Impact ───────────── */

export const communityTrust = {
  eyebrow: "Why it works",
  title: "Ajo and esusu already prove it.",
  body: [
    "Rotating savings groups work because everyone knows everyone. Nobody needs collateral to join an ajo. Your standing in the group is the guarantee.",
    "KINLEND turns that same discipline into credit. A KinMaster stands in for the group, borrowers repay on a schedule, and every payment is recorded.",
  ],
  points: ["Women's cooperatives and savings groups at the centre", "Trust you can see: receipts, records, and a KinScore that grows", "A ladder that rewards the people who repay"],
};

/** Reported figures. Leave empty until each number is verified and sourced. */
export type Metric = { label: string; value: string; note?: string; source: string; asOf: string };
export const impactMetrics: Metric[] = [
  { label: "Borrowers reached", value: "1.2k", note: "Since KINLEND began", source: "KINLEND programme records", asOf: "since inception" },
  { label: "On-time repayment rate", value: "85.1%", note: "Cumulative, across all loans", source: "KINLEND programme records", asOf: "since inception" },
  { label: "Women borrowers", value: "870", note: "Female borrowers reached", source: "KINLEND programme records", asOf: "since inception" },
  { label: "KinMasters", value: "75", note: "Active and inactive", source: "KINLEND programme records", asOf: "since inception" },
  { label: "Communities served", value: "57", note: "Across KINLEND's network", source: "KINLEND programme records", asOf: "since inception" },
  // HELD BACK: the growth summary gives "930" borrowers who moved up the ladder, but its own
  // note says "93". Confirm the right figure with the KINLEND team, then add:
  // { label: "Borrowers who moved up the ladder", value: "<930 or 93>", note: "Progressed to a higher loan level after repaying", source: "KINLEND programme records", asOf: "since inception" },
];

export const metricsPlanned = [
  "Borrowers reached",
  "Share of borrowers who are women",
  "On-time repayment rate",
  "Active KinMasters",
  "Communities served",
  "Loans graduated up the ladder",
];

export const safeguards = [
  { n: "01", title: "Repayment goes direct", body: "Borrowers pay KINLEND, not an agent. Cash never passes through a KinMaster's hands." },
  { n: "02", title: "Only vetted borrowers transact", body: "A KinMaster meets every borrower in person and KINLEND approves them before anything can move. Access is gated on purpose." },
  { n: "03", title: "A receipt for every payment", body: "Each payment and each loan payout is logged with a time stamp and confirmed to the borrower by SMS." },
  { n: "04", title: "Every community reconciled", body: "KINLEND compares what each community should have paid with what actually arrived, and flags any gap." },
  { n: "05", title: "Early warnings, clear escalation", body: "Risk signals show up early. A problem moves along a set path: reminder, then notice, then suspension." },
  { n: "06", title: "A full audit trail", body: "Actions are time-stamped and recorded, so any question can be traced to what happened and when." },
  { n: "07", title: "Accountable KinMasters", body: "KinMasters sign an agreement, keep a 72-hour accountability standard, and face blacklisting for misconduct. That protects the honest majority." },
];

/* ───────────── KinMasters ───────────── */

export const kmDuties = [
  { title: "Know your people", body: "You already know who in your market keeps their word. Your standing is the asset." },
  { title: "Vet in person", body: "You meet each borrower where they work, check their business is real, and decide whether to vouch." },
  { title: "Stay close", body: "You stay in touch with the borrowers you vouched for and raise problems early." },
];

export const kmTiers = [
  { name: "Bronze", dot: "bg-tier-bronze", body: "Where every KinMaster starts. Vouch for your first borrowers and earn a commission on the loans you stand behind." },
  { name: "Silver", dot: "bg-tier-silver", body: "Reached through reliable results. A higher commission, performance bonuses and a larger portfolio limit." },
  { name: "Gold", dot: "bg-acc-500", body: "For consistently trusted KinMasters. The top commission tier and the largest portfolio limits." },
];

export const kmFranchise = [
  "Structured training before you start",
  "A signed agreement with clear liability terms",
  "A refundable security bond",
];

export const kmStandards = [
  { title: "Vet in person", body: "Every borrower is met in person before you vouch for them. No exceptions." },
  { title: "Never touch repayment money", body: "Borrowers pay KINLEND directly. You never collect, hold or pass on repayments." },
  { title: "Keep the 72-hour accountability standard", body: "Set out in full in your agreement. It is how we keep every community accountable." },
  { title: "Accept the blacklist consequence", body: "Misconduct leads to blacklisting. It protects every honest KinMaster." },
];

export const kmProcess = [
  { n: "1", title: "Apply online", body: "Four short steps. Save and come back any time on the same device." },
  { n: "2", title: "We confirm", body: "You get a message on WhatsApp or SMS confirming we have your application, with next steps." },
  { n: "3", title: "KINLEND vets you", body: "We review your application and speak to your references." },
  { n: "4", title: "Sign and start", body: "If you are approved, you sign the KinMaster agreement and begin vouching for borrowers." },
];

export const kmFaqs = [
  { q: "Do I ever handle repayment money?", a: "No. Borrowers pay KINLEND directly and get an SMS receipt. A KinMaster vets and vouches, and never collects, holds or passes on repayments." },
  { q: "Who can apply?", a: "People with real standing in their community: a market union leader, a savings group chair, a respected elder or trader. You need two references who are not family." },
  { q: "How do I earn?", a: "Through tiered commissions on the loans you vouch for, plus bonuses and larger portfolio limits as you move from Bronze to Silver to Gold. Exact rates are set out in your agreement." },
  { q: "What is expected of me?", a: "You vet borrowers in person, keep the 72-hour accountability standard set out in your agreement, and never touch repayment money. Misconduct can lead to blacklisting." },
  { q: "Is there a fee to become a KinMaster?", a: "Applying is free. The certified franchise track, when it opens, involves a refundable security bond. It is explained in full before you commit." },
  { q: "How long does approval take?", a: "We confirm your application by message first. Timelines depend on vetting, and we will tell you what to expect at each step." },
];

/* ───────────── Partners & investors ───────────── */

export const thesis = [
  { tone: "pri" as Tone, title: "Community trust, used as collateral", body: "Social capital is the security. KinMasters vet and vouch, and group guarantees stand behind members. It is the ajo and esusu discipline, formalised." },
  { tone: "ter" as Tone, title: "Repayment rails that cannot leak", body: "USSD-first and built for any phone. Money moves directly to KINLEND and every movement is time-stamped, receipted and reconciled." },
  { tone: "sec" as Tone, title: "A data asset that compounds", body: "Every repayment builds a behavioural credit profile for borrowers and KinMasters: KinScore, a trust signal where credit files are thin." },
];

export const modelAtAGlance = [
  { k: "Who vouches", v: "A locally embedded KinMaster, vetting in person" },
  { k: "Who is repaid", v: "KINLEND, directly. Never an agent" },
  { k: "What is recorded", v: "Every payment, with a time stamp and an SMS receipt" },
  { k: "What compounds", v: "KinScore, and a ladder from Bronze to Silver to Gold" },
];

export const socialReturn = [
  { title: "Access without collateral", body: "Credit for people the formal system has left out, on terms they can see." },
  { title: "Dignity and standing", body: "A loan that treats the borrower's reputation as an asset, not a risk." },
  { title: "A way up", body: "A ladder that rewards on-time repayment with larger loans and better terms." },
  { title: "Local livelihoods", body: "KinMasters earn from the trust they already hold in their communities." },
];

export const direction = [
  { when: "Now", title: "Direct repayment rails", body: "USSD and KinPay: the repayment and payout rails that carry the core trust promise." },
  { when: "Next", title: "The KinMaster network", body: "A KinMaster app, operations controls for reconciliation and risk, and a conversational assistant on WhatsApp." },
  { when: "Then", title: "Intelligence and scale", body: "KinScore as a licensable data product, a certified franchise track, an open API and development-finance partnerships." },
];

export const investorInterests = ["Equity or impact investment", "Debt or a lending facility", "Grant or foundation funding", "Development finance partnership", "Something else"];

export const partnerTypes = [
  { title: "Savings groups and cooperatives", body: "Women's groups, ajo and esusu circles, farmers' cooperatives." },
  { title: "Churches, unions and associations", body: "Town unions, market associations and faith communities that already hold trust." },
  { title: "Microfinance institutions", body: "MFIs that need reliable signals on underserved borrowers." },
  { title: "Fintechs and insurers", body: "Teams building for people with thin or no credit files." },
];

export const partnerOffer = [
  { tone: "pri" as Tone, who: "For communities", title: "Bring your whole group on", points: ["Members are vetted in person by a KinMaster", "Everyone starts on a trust loan and climbs the ladder", "Repay on any phone, with a receipt every time"] },
  { tone: "ter" as Tone, who: "For MFIs and fintechs", title: "KinScore, as a data product", points: ["A behavioural trust score for thin-file borrowers", "Built from repayment history, referrals and community repayment", "Sandbox access on request. No live scores are shared without a contract"] },
  { tone: "sec" as Tone, who: "For platforms", title: "An open API, over time", points: ["Embed KINLEND's trust and repayment layer", "Controlled, contract-based access", "Built so the apps plug in without rework"] },
];

export const onboarding = [
  { n: "1", title: "Talk to us", body: "Tell us about your group or product. We will explain how KINLEND fits." },
  { n: "2", title: "Choose a pilot", body: "We agree a first group or use case, with clear expectations on both sides." },
  { n: "3", title: "Vet and enrol", body: "KinMasters meet and vet members in person. KINLEND approves them." },
  { n: "4", title: "Lend, repay, grow", body: "Members borrow, repay directly with receipts, and move up the ladder." },
];

export const partnerInterests = ["Onboard our community or group", "KinScore data product (sandbox)", "Open API and integration", "Distribution or other partnership"];

/* ───────────── About ───────────── */

export const aboutPrinciples = [
  { title: "No collateral. Community trust instead.", body: "KINLEND lends against social capital: the same ajo and esusu discipline communities already practise, formalised through KinMasters who vet and vouch, and through group guarantees." },
  { title: "Your money, your proof.", body: "Every repayment goes digitally and directly to KINLEND and returns an instant SMS receipt. No cash changes hands with an agent, so no one can hold your money hostage." },
  { title: "A ladder, not a trap.", body: "Borrowers start small and move up from Bronze to Silver to Gold as they repay, unlocking larger loans and better terms. KINLEND grows with the customer." },
  { title: "Built for any phone.", body: "USSD first, smartphone optional, working offline. If it works on a feature phone in a village with one bar of signal, it works for everyone." },
];

export const aboutPromises = [
  { title: "We will not hide the cost.", body: "You see the fee and the full amount you will repay before you confirm." },
  { title: "We will not shame anyone.", body: "We speak to every borrower as a capable adult, in plain words." },
  { title: "We will not let anyone hold your money hostage.", body: "You repay KINLEND directly, and every payment comes with a receipt." },
];

export const platformPieces: { name: string; body: string; href: string; tone: Tone }[] = [
  { name: "USSD", body: "Apply and repay from any phone. No data, no app.", href: "/how-it-works", tone: "ter" },
  { name: "KinMasters", body: "Trusted local people who vet and vouch. They never handle money.", href: "/kinmasters", tone: "sec" },
  { name: "KinScore", body: "Our trust and credit engine. It turns repayment history into a record that unlocks bigger loans.", href: "/borrowers", tone: "ter" },
  { name: "KinPay", body: "The direct repayment and payout rail. Every movement is logged and confirmed by SMS.", href: "/how-it-works", tone: "ter" },
];

/** People behind KINLEND. Add real, consenting team members; the section stays hidden while this is empty. */
export const team: { name: string; role: string; bio?: string }[] = [];

/* ───────────── Contact ───────────── */

export const contactTopics = [
  "A question about borrowing",
  "A question about becoming a KinMaster",
  "Report a problem or suspected fraud",
  "Investor or partner enquiry",
  "Media enquiry",
  "Something else",
];
