import { photos } from "@/config/site";

/**
 * Blog content. Lives in code until a CMS is chosen (PRD section 14); the shape
 * is deliberately CMS-like so posts can move over without touching components.
 *
 * Only publish what is true. Borrower stories and KinMaster spotlights need a
 * real, consenting person, so none are included here. Add them with the
 * "Community" category once you have them.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; title: string; text: string };

export const categories = ["How it works", "Money guides", "Stay safe", "Community"] as const;
export type Category = (typeof categories)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  /** ISO date. */
  date: string;
  author: string;
  cover: keyof typeof photos;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "how-a-loan-without-collateral-works",
    title: "How a loan without collateral works",
    excerpt: "A bank asks what you own. KINLEND asks who vouches for you. Here is the whole idea, step by step.",
    category: "How it works",
    date: "2026-11-05",
    author: "KINLEND team",
    cover: "marketOgun",
    body: [
      { type: "p", text: "When you ask a bank for a loan, the first question is usually about collateral. What do you own that the bank can take if you cannot pay? If the answer is “not much”, the conversation often ends there." },
      { type: "p", text: "KINLEND starts from a different question: who vouches for you?" },
      { type: "h2", text: "Trust takes the place of property" },
      { type: "p", text: "In your market, your town or your savings group, people know who keeps their word. That knowledge is real. It has just never been counted by the formal system. KINLEND counts it." },
      { type: "p", text: "A KinMaster is a trusted person from your own community. They meet you where you work, check that you and your business are real, and decide whether to put their name behind you." },
      { type: "h2", text: "What happens next" },
      { type: "ul", items: [
        "A KinMaster meets you in person and vouches for you.",
        "KINLEND reviews and approves you.",
        "You apply from any phone by dialling the KINLEND code. No data and no app are needed.",
        "Your loan is sent to your own wallet.",
        "You repay straight to KINLEND, and an SMS receipt arrives each time.",
      ] },
      { type: "h2", text: "A ladder, not a trap" },
      { type: "p", text: "You start with a small trust loan. When you repay on time, you can move up to larger loans on better terms. Your record of repaying is what grows." },
      { type: "callout", title: "Remember", text: "Your repayment goes directly to KINLEND. A KinMaster never collects or holds your repayment money." },
    ],
  },
  {
    slug: "five-questions-to-ask-before-you-accept-a-loan",
    title: "Five questions to ask before you accept any loan",
    excerpt: "A good loan is one you understand. Ask these five questions first, from any lender.",
    category: "Money guides",
    date: "2026-11-04",
    author: "KINLEND team",
    cover: "marketPortHarcourt",
    body: [
      { type: "p", text: "A loan can help your business grow. It can also cause trouble if you do not understand it. Before you say yes to any lender, ask these five questions. Do not accept until you have a clear answer to each." },
      { type: "h2", text: "1. How much will I receive?" },
      { type: "p", text: "Ask for the exact amount that will reach you. Some loans take charges out before you get the money." },
      { type: "h2", text: "2. What is the fee?" },
      { type: "p", text: "Every loan has a cost. Ask what it is, in naira, not only as a percentage." },
      { type: "h2", text: "3. How much will I repay in total?" },
      { type: "p", text: "This is the most important number. It is the amount you receive plus every fee. Write it down." },
      { type: "h2", text: "4. When is each payment due?" },
      { type: "p", text: "Ask for the dates and the amounts. Check that you can pay on those days, not only on a good week." },
      { type: "h2", text: "5. Who do I pay, and how will I know it arrived?" },
      { type: "p", text: "You should pay the lender directly and get proof every time. Be careful if anyone asks you to hand cash to a person instead." },
      { type: "callout", title: "At KINLEND", text: "Before you confirm a loan, you see the fee and the full amount you will repay. If you cannot see the cost clearly, do not accept." },
    ],
  },
  {
    slug: "what-no-lender-should-ever-ask-you-for",
    title: "What no lender should ever ask you for",
    excerpt: "Loan fraud is common. Know the few things an honest lender will never ask, and what to do if someone does.",
    category: "Stay safe",
    date: "2026-11-03",
    author: "KINLEND team",
    cover: "elderWorking",
    body: [
      { type: "p", text: "Fraudsters pretend to be lenders because people need money. A few simple rules can keep you safe." },
      { type: "h2", text: "Never share your PIN" },
      { type: "p", text: "Your PIN is yours alone. No lender, agent, bank worker or helper should ever ask for it, whether in person, by SMS, on WhatsApp or by phone call." },
      { type: "h2", text: "Be careful with up-front payments" },
      { type: "p", text: "If someone says you must pay a fee first before you can collect a loan, stop. This is a very common trick." },
      { type: "h2", text: "Do not hand repayment cash to an agent" },
      { type: "p", text: "Your repayment should go straight to the lender, through the lender's own channels, and you should get a receipt each time. If cash is passing through a person's hands, there is no safe record." },
      { type: "h2", text: "Keep your receipts" },
      { type: "p", text: "Every receipt is proof that you paid. Keep each SMS until the loan is fully repaid." },
      { type: "h2", text: "What KINLEND does differently" },
      { type: "ul", items: [
        "Repayments go directly to KINLEND, never through a KinMaster.",
        "Every payment returns an SMS receipt.",
        "This website never asks for your PIN, your loan reference or your BVN/NIN.",
      ] },
      { type: "callout", title: "If something feels wrong", text: "Do not share anything. Message us on WhatsApp or use the contact page, and tell us what happened." },
    ],
  },
  {
    slug: "ajo-and-esusu-why-saving-together-works",
    title: "Ajo and esusu: why saving together works",
    excerpt: "Rotating savings groups have helped people for generations. The reason they work is the same reason community lending can.",
    category: "Community",
    date: "2026-11-02",
    author: "KINLEND team",
    cover: "ruralWoman",
    body: [
      { type: "p", text: "Many people across Nigeria save through an ajo or an esusu. A group of people each pay in a set amount at set times. Each round, one member takes the whole pot. By the end, everyone has had a turn." },
      { type: "h2", text: "No collateral needed" },
      { type: "p", text: "Nobody asks you to put up property to join. The group trusts you because they know you. Your good name is the guarantee." },
      { type: "h2", text: "Why it works" },
      { type: "ul", items: [
        "Everyone knows everyone, so people take their promises seriously.",
        "The rules are simple and the same for all.",
        "Payments are regular, so saving becomes a habit.",
        "People look out for one another.",
      ] },
      { type: "h2", text: "What KINLEND takes from it" },
      { type: "p", text: "KINLEND is built on the same idea. A KinMaster who knows you stands in for the group. You repay on a schedule, and every payment is recorded. The more reliably you and your community repay, the more you can borrow." },
      { type: "p", text: "Savings groups and cooperatives can also talk to us about bringing their members on board." },
    ],
  },
  {
    slug: "how-to-read-your-sms-receipt",
    title: "How to read your SMS receipt",
    excerpt: "Every KINLEND payment returns an SMS. Here is what each part means and why you should keep it.",
    category: "How it works",
    date: "2026-11-01",
    author: "KINLEND team",
    cover: "marketPakuro",
    body: [
      { type: "p", text: "After you repay, you get an SMS straight away. It is your proof of payment. It looks something like this (the numbers here are only an example):" },
      { type: "callout", title: "Example", text: "Payment received. ₦12,500 for loan 20481. Balance ₦37,500. Paid direct to KINLEND. Ref KP-48213." },
      { type: "h2", text: "What each part means" },
      { type: "ul", items: [
        "The amount received: what KINLEND got from you.",
        "The loan number: which loan the payment was for.",
        "The balance: how much you still owe.",
        "“Paid direct to KINLEND”: your money went to the lender, not through anyone else.",
        "The reference: a code you can quote if there is ever a question.",
      ] },
      { type: "h2", text: "Why keep it" },
      { type: "p", text: "If a payment is ever in doubt, the receipt settles it. Keep each SMS until the loan is fully repaid." },
      { type: "h2", text: "No receipt?" },
      { type: "p", text: "If you paid and did not get an SMS, do not pay again. Message us on WhatsApp with the time and the amount, and we will check." },
    ],
  },
  {
    slug: "what-is-a-credit-score-and-why-it-matters",
    title: "What is a credit score, and why does it matter?",
    excerpt: "A credit score tells lenders how reliably you repay. If you have never had a bank loan, you may not have one. Here is what that means.",
    category: "Money guides",
    date: "2026-10-31",
    author: "KINLEND team",
    cover: "tailorMachine",
    body: [
      { type: "p", text: "A credit score is a way for lenders to see how well you have repaid in the past. People who repay on time tend to get larger loans on better terms." },
      { type: "h2", text: "The problem for many people" },
      { type: "p", text: "A traditional credit record is built from bank loans and cards. If you have always worked in cash, borrowed from family, or saved in a group, you may have no record at all. A lender sees an empty page, even if you are one of the most reliable people in your market." },
      { type: "h2", text: "How KinScore is different" },
      { type: "p", text: "KinScore is KINLEND's own measure of trust. It looks at how you repay, how your community repays, and the people who vouch for you and refer you." },
      { type: "ul", items: [
        "Repay on time and your KinScore grows.",
        "A stronger KinScore unlocks larger loans.",
        "You can climb from Bronze to Silver to Gold.",
      ] },
      { type: "h2", text: "What you can do" },
      { type: "p", text: "Repay on time, keep your receipts, and refer people you trust. A thin credit file is a starting point, not the end of the road." },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const readingMinutes = (p: Post) => {
  const words = p.body.map((b) => (b.type === "ul" ? b.items.join(" ") : b.type === "callout" ? `${b.title} ${b.text}` : b.text)).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
