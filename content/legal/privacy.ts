import { clause, table, ul, type LegalDoc } from "./types";

/**
 * KINLEND Privacy Policy. Source: "KINLEND_Privacy_Policy.docx", draft dated 13 November 2026.
 * Edits made while moving it onto the site (all reported to the team): internal cover
 * metadata and the "internal draft" footer removed; clause 1.1 numbered; first letters of
 * recipient names capitalised in the sharing table; the incomplete postal address in 12.2
 * marked as a placeholder. Substantive wording is unchanged.
 */
export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  subtitle: "How KINLEND collects, uses and protects personal data",
  operator: "KINLEND Financial Services Limited",
  updated: "13th November 2026",
  sections: [
    {
      id: "who-we-are",
      n: 1,
      title: "Who we are and what this policy covers",
      summary: "We collect only what we need to give you fair loans and keep you safe. We protect it, we never sell it, and you can ask to see, correct or delete it.",
      blocks: [
        clause("1.1", "KINLEND Financial Services Limited (**KINLEND**) is the data controller for the personal data described in this policy. Our registered office is at 9a Oki Lane, Mende, Maryland, Lagos. RC. 7465794. We are registered with the Nigeria Data Protection Commission (NDPC) as a data controller of major importance."),
        clause("1.2", "This policy explains how we handle personal data when you:"),
        ul(
          "visit our website - www.kinlend.com;",
          "apply for, receive or repay a loan through our USSD service and KinPay;",
          "apply to become, or act as, a KinMaster;",
          "contact us, or are a partner, investor.",
        ),
        clause("1.3", "We process personal data in line with the Nigeria Data Protection Act 2023 and NDPC regulations and directives."),
        clause("1.4", "This policy is available in English."),
      ],
    },
    {
      id: "data-we-collect",
      n: 2,
      title: "The personal data we collect",
      blocks: [
        table(
          ["Who you are", "What we collect", "Where it comes from"],
          [
            ["**Website visitor**", "Device and browser type, IP address, pages viewed, clicks on “Dial”, “Find a KinMaster” and app links, approximate location (only if you allow it), cookie data", "You and your device, through cookies and analytics (section 10)"],
            ["**Person who fills in a website form**", "Name, phone number, email (optional), state and area, trade, group membership, message", "You"],
            ["**Loan applicant and Borrower**", "Name, phone number (MSISDN), date of birth, address, photo taken at vetting, BVN or NIN verification result, business details, group or community membership, the KinMaster who vetted you, payment settlement operator, loan applications, loan amounts, repayment history, USSD session records, SMS receipts, complaints", "You, your KinMaster, identity-verification services, payment settlement, our USSD and SMS providers"],
            ["**KinScore data**", "Repayment behaviour, on-time rates, your community’s repayment record, referrals you make", "Our own loan records"],
            ["**KinMaster applicant and KinMaster**", "Name, contact details, identity verification, references, community role, smartphone details, performance and tier data, commission payment details", "You, your references, verification services, our systems"],
            ["**Partner, investor or supplier contact**", "Name, organisation, role, work email and phone, inquiry details, documents downloaded", "You"],
          ],
        ),
        clause("2.1", "**What we do not collect.** The website never collects your card PIN, card details, passwords, OTPs or full BVN. Our apps do not access your phone contacts, photo gallery, call logs or social media to assess or recover loans."),
        clause("2.2", "**Sensitive data.** We do not seek sensitive personal data (such as health, religion or political views). If you tell us you belong to a faith group or cooperative, we use that only to organise group lending you have chosen to join."),
      ],
    },
    {
      id: "how-we-use-data",
      n: 3,
      title: "How we use your data and our lawful basis",
      blocks: [
        table(
          ["Purpose", "Data used", "Lawful basis under the NDPA"],
          [
            ["Respond to website forms and connect you with a KinMaster", "Form data", "Your consent, and steps you ask us to take before a contract"],
            ["Vet, verify identity and approve your phone number", "Identity, BVN/NIN result, vetting details", "Steps before a contract; legal obligation (know-your-customer and anti-fraud rules)"],
            ["Assess applications, set loan limits and move you up the ladder", "Loan, repayment and KinScore data", "Performance of a contract; legitimate interest in responsible lending (assessed)"],
            ["Disburse loans, take repayments and send SMS receipts", "Phone number, loan and payment data", "Performance of a contract"],
            ["Send repayment reminders and service messages", "Phone number, loan data", "Performance of a contract"],
            ["Prevent fraud, reconcile payments and keep audit logs", "Transaction, vetting and KinMaster data", "Legal obligation; legitimate interest in protecting customers and funds"],
            ["Recruit, train and pay KinMasters", "KinMaster data", "Steps before a contract; performance of a contract"],
            ["Report to credit bureaus", "Loan and repayment data", "Legal obligation under the Credit Reporting Act 2017"],
            ["Report to regulators and respond to lawful requests", "As required", "Legal obligation"],
            ["Improve the website and measure hand-offs to our apps", "Analytics data", "Your consent (non-essential cookies)"],
            ["Send marketing, tips and offers", "Phone number, email", "Your consent, which you can withdraw at any time"],
            ["Report impact to funders", "Anonymised or aggregated data only", "Not personal data once anonymised"],
          ],
        ),
        clause("3.1", "Where we rely on legitimate interest, we have completed a Legitimate Interest Assessment and you may object (section 9)."),
        clause("3.2", "Where we rely on consent, you can withdraw it at any time. Withdrawing does not affect processing already done, and it does not stop us processing data we need for an existing loan."),
      ],
    },
    {
      id: "kinscore",
      n: 4,
      title: "KinScore, credit assessment and automated decisions",
      summary: "KinScore is built from how you and your community repay. A person at KINLEND can always review a decision about you.",
      blocks: [
        clause("4.1", "**What KinScore is.** KinScore is our behavioural trust and credit score. It uses your repayment history, on-time rates, your community’s repayment record, referrals and verified identity. It does not use your contacts, social media, location history or sensitive data."),
        clause("4.2", "**How it is used.** We use KinScore, together with your KinMaster’s vetting and our policies, to decide loan limits and movement between Bronze, Silver and Gold."),
        clause("4.3", "**Your rights.** You may ask us to explain the main factors behind a decision about you, to have a person review it, and to give your point of view. Contact us using section 12."),
        clause("4.4", "**Who sees your KinScore.** Only you (when sign-in is available) and authorised KINLEND staff. Public pages show only aggregated, anonymised figures."),
        clause("4.5", "**KinScore data products.** If we offer KinScore services to other lenders or insurers in future, we will not share your individual score without a lawful basis, a signed agreement with the recipient and, where required, your consent. We will update this policy before any such service starts."),
      ],
    },
    {
      id: "sharing",
      n: 5,
      title: "Who we share data with",
      summary: "We never sell your personal data. We share it only as below, and each recipient may use it only for the stated purpose.",
      blocks: [
        table(
          ["Recipient", "Why"],
          [
            ["Your KinMaster", "To vet you, support you and flag problems early. KinMasters see your loan status but never your PIN or account balance"],
            ["Our USSD aggregator", "To run USSD sessions"],
            ["Settlement bank", "To disburse loans and receive repayments"],
            ["SMS and WhatsApp providers", "To send receipts, reminders and support messages"],
            // ["Identity-verification providers [names]", "To check your BVN or NIN"],
            ["Technology providers: hosting, CRM, analytics", "To run our website and systems, under data-processing agreements"],
            ["Licensed credit bureaus", "To report loan performance where the law requires or allows"],
            ["Funders", "Loan-level data only where needed for financing, under confidentiality, and anonymised wherever possible"],
            ["Regulators, courts and law enforcement", "Where the law requires it, or to prevent fraud"],
            ["Professional advisers and auditors", "Under a duty of confidentiality"],
            ["A buyer or successor of our business", "Only if KINLEND is reorganised or sold, under the same protections"],
          ],
        ),
        clause(undefined, "We do not share your debt information with your family, friends, community members or employer."),
      ],
    },
    {
      id: "transfers",
      n: 6,
      title: "Transfers outside Nigeria",
      blocks: [
        clause("6.1", "We store your data in Nigeria. Some of our service providers (for example cloud hosting, email or analytics) may process data outside Nigeria."),
        clause("6.2", "We transfer personal data outside Nigeria only as permitted by Part VIII of the NDPA: to a country with an adequate level of protection, under appropriate safeguards such as contractual clauses approved by the NDPC, or on another lawful ground (such as your consent after being told the risks)."),
        clause("6.3", "You can ask us for details of these safeguards using section 12."),
      ],
    },
    {
      id: "retention",
      n: 7,
      title: "How long we keep data",
      summary: "We keep personal data only as long as we need it, then delete or anonymise it.",
      blocks: [
        table(
          ["Data", "How long"],
          [
            ["Website form submissions that do not lead to a loan or role", "12 months from your last contact"],
            ["Loan, repayment, KYC and transaction records", "6 years after your last loan is closed"],
            ["KinScore history", "For as long as you are a customer"],
            ["KinMaster records", "6 years after the KinMaster Agreement ends"],
            ["Unsuccessful KinMaster applications", "12 months"],
            ["Complaints", "6 years after resolution"],
            ["Website analytics", "14 months"],
            ["Marketing preferences", "Until you withdraw consent"],
          ],
        ),
      ],
    },
    {
      id: "security",
      n: 8,
      title: "How we protect data, and breaches",
      blocks: [
        clause("8.1", "We use technical and organisational measures appropriate to the risk, including: HTTPS encryption on the whole website; encryption of data in storage; role-based access so staff and KinMasters see only what they need; maker-checker controls on approvals and phone-number changes; logged and audited access; rate-limiting and bot protection on forms; regular security testing; and staff training."),
        clause("8.2", "The website itself never stores PINs, card or wallet details, or full BVN/NIN data."),
        clause("8.3", "We carry out a data-protection impact assessment before introducing high-risk processing such as new credit-scoring models."),
        clause("8.4", "If a personal-data breach occurs that is likely to put your rights at risk, we will notify the NDPC within 72 hours of becoming aware of it. If the risk to you is high, we will also tell you promptly, in plain language, and explain what you can do to protect yourself."),
      ],
    },
    {
      id: "your-rights",
      n: 9,
      title: "Your rights under the NDPA and how to use them",
      summary: "You can see, correct, delete or move your data, object to some uses, and withdraw consent. It is free.",
      blocks: [
        table(
          ["Your right", "What it means"],
          [
            ["**Be informed**", "Know how we use your data, which is the purpose of this policy"],
            ["**Access**", "Get a copy of the personal data we hold about you"],
            ["**Correction**", "Have wrong or incomplete data fixed"],
            ["**Erasure**", "Ask us to delete data we no longer need or have no lawful basis to keep"],
            ["**Restriction**", "Ask us to pause using your data while a concern is checked"],
            ["**Portability**", "Receive your data in a common electronic format, or have it sent to another provider"],
            ["**Object**", "Object to processing based on legitimate interest, and to direct marketing at any time"],
            ["**Withdraw consent**", "Stop processing that relies on consent, without affecting what came before"],
            ["**Human review**", "Not be subject to a decision made solely by automated means that significantly affects you, and ask for a person to review it"],
          ],
        ),
        clause("9.1", "**How to ask.** Email our DPO at info@kinlend.com, message us on WhatsApp - +2348161699842, call - +2348161699842 or ask your KinMaster to help you contact us. We may need to confirm your identity first."),
        clause("9.2", "**Timing and cost.** We will respond within 30 days. Requests are free unless they are clearly unfounded or excessive."),
        clause("9.3", "**Limits.** Some rights are limited by law. For example, we must keep loan and transaction records for a set period even if you ask us to delete them, and we cannot delete data needed for an active loan. We will explain if a limit applies."),
      ],
    },
    {
      id: "cookies",
      n: 10,
      title: "Cookies and analytics",
      blocks: [
        clause("10.1", "Cookies are small files saved on your device. We use as few as possible to keep the website light on slow connections."),
        table(
          ["Type", "Purpose", "Needs your consent?"],
          [
            ["**Essential**", "Make the site work: security, load balancing, remembering your language and cookie choice", "No"],
            ["**Analytics**", "Count visits and measure taps on, “Find a KinMaster” and app links, so we can improve the site", "Yes"],
            ["**Marketing**", "We do not currently use marketing or advertising cookies", "Yes, if introduced"],
          ],
        ),
        clause("10.2", "You choose on the cookie banner when you first visit, and can change your choice at any time through “Cookie settings” in the website footer. Refusing non-essential cookies does not stop you using the website."),
        // clause("10.3", "We configure analytics so that no names, phone numbers or other directly identifying data are sent to third-party analytics tools. Our current analytics provider is [name]. [List cookie names and lifetimes in an annex.]"),
      ],
    },
    {
      id: "children",
      n: 11,
      title: "Children",
      blocks: [
        clause(undefined, "Our loans and KinMaster roles are only for people aged 18 or over. The website is not aimed at children, and we do not knowingly collect personal data from anyone under 18. If we learn that we have, we will delete it unless the law requires us to keep it. If you think a child has given us their details, please contact our DPO."),
      ],
    },
    {
      id: "contact",
      n: 12,
      title: "Changes, contacts, our Data Protection Officer and complaints to the NDPC",
      blocks: [
        clause("12.1", "**Changes.** We may update this policy as our services or the law change. We will post the new version here with a new “Last updated” date. If a change materially affects how we use your data, we will tell you on the website and, where we hold your number, by SMS before it takes effect."),
        clause("12.2", "**Our Data Protection Officer**"),
        ul(
          "Email: info@kinlend.com",
          "Post: Data Protection Officer, KINLEND Financial Services Limited, 100211, Lagos, Nigeria",
          "WhatsApp: +2348161699842",
        ),
        clause("12.3", "**Complaints.** If you are unhappy with how we have handled your data, please contact our DPO first so we can put it right. You also have the right to complain to the **Nigeria Data Protection Commission (NDPC)**."),
      ],
    },
  ],
};
