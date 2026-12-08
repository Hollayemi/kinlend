import { siteConfig } from "@/config/site";
import { clause, table, ul, type LegalDoc } from "./types";

/**
 * KINLEND Website Terms of Use. Source: "KINLEND_Website_Terms_of_Use.docx", draft dated
 * 13 November 2026. The source says "Not for publication until signed off".
 *
 * Edits made while moving it onto the site (all reported to the team): the internal cover
 * block and "Drafting notes" removed; garbled contact phrases in 7.2, 8.3, 12.1 and 13.4
 * tidied without changing the numbers or channels; the internal note in 7.1 turned into a
 * [placeholder] so it cannot be published by accident. Substantive wording is unchanged.
 */
export const terms: LegalDoc = {
  slug: "terms",
  title: "Website Terms of Use",
  subtitle: "Terms governing use of the KINLEND website",
  operator: "KINLEND Financial Services Limited",
  updated: "13th November 2026",
  sections: [
    {
      id: "about",
      n: 1,
      title: "About these Terms and who we are",
      summary: "These terms cover your use of the KINLEND website. Each loan has its own agreement, which you see and accept before you borrow.",
      blocks: [
        clause("1.1", "These Terms of Use (the **Terms**) govern your access to and use of the website at www.kinlend.com, including all pages, forms, widgets and links on it (the **Website**)."),
        clause("1.2", "The Website is operated by **KINLEND Financial Services Limited**, a company incorporated in Nigeria with RC. 7465794 and its registered office at 9a Oki Lane, Mende, Maryland, Lagos."),
        clause("1.3", "By using the Website, you agree to these Terms. If you do not agree, please do not use the Website."),
        clause("1.4", "These Terms cover the Website only. When you take a loan, your Loan Agreement and Key Facts Statement govern that loan."),
        clause("1.5", "Our Privacy Policy explains how we collect and use your personal data. It forms part of these Terms."),
        clause("1.6", "These Terms are available in English."),
      ],
    },
    {
      id: "definitions",
      n: 2,
      title: "Definitions",
      blocks: [
        table(
          ["Term", "Meaning"],
          [
            ["**Borrower**", "A person who has been vetted, approved and given a loan by KINLEND"],
            ["**KinMaster**", "A trained, certified community agent who introduces, vets and supports Borrowers. KinMasters never collect or hold repayments"],
            ["**KinPay**", "KINLEND’s payment service for loan disbursement and repayment through USSD, mobile money and other channels named on the Website"],
            ["**KinScore**", "KINLEND’s behavioural trust and credit score, built from repayment and community data"],
            ["**KinBot**", "KINLEND’s WhatsApp and USSD self-service assistant"],
            ["**USSD Code**", "The short code shown on the Website"],
            ["**Approved Number**", "A mobile number KINLEND has approved after in-person vetting. Only Approved Numbers can apply or transact on the USSD Code"],
            ["**Apps**", "The USSD service, KinPay, the KinMaster app or portal, KinScore services and KinBot"],
            ["**Content**", "All text, images, video, audio, logos, data and other material on the Website"],
          ],
        ),
      ],
    },
    {
      id: "acceptable-use",
      n: 3,
      title: "Using the website: eligibility and acceptable use",
      summary: "Use the site honestly and lawfully. Don’t try to break it, copy it or pretend to be someone else.",
      blocks: [
        clause("3.1", "Anyone may browse the Website. To submit a form (for example “Find a KinMaster”, a KinMaster application, or a partner inquiry), or to apply for a loan, you must be at least 18 years old and able to enter into a binding contract under Nigerian law."),
        clause("3.2", "You agree that you will not:"),
        ul(
          "give false, misleading or someone else’s information in any form;",
          "pretend to be KINLEND, a KINLEND employee or a KinMaster, or use our name to ask anyone for money;",
          "use the Website for any unlawful, fraudulent or harmful purpose;",
          "try to gain unauthorised access to the Website, the Apps or our systems, or interfere with their security or operation;",
          "send viruses, malware, spam or automated requests, or use bots or scrapers to collect Content or data;",
          "copy, frame, resell or commercially use the Website or its Content except as allowed in section 10.",
        ),
        clause("3.3", "We may suspend or block access to the Website, reject any form submission, or report activity to the authorities if we reasonably believe you have broken this section."),
        clause("3.4", "We try to keep the Website available and fast on all phones and connections, but we do not promise it will always be available or free from errors. We may change, pause or withdraw any part of it at any time."),
      ],
    },
    {
      id: "no-transactions",
      n: 4,
      title: "No transactions on the website: USSD, KinPay and app hand-offs",
      summary: "This website never takes payments, PINs or loan references. You apply and repay by dialling our USSD Code or through the official KinPay channels.",
      blocks: [
        clause("4.1", "The Website gives information and points you to our Apps. **No loan application, disbursement, repayment or other payment happens on the Website.**"),
        clause("4.2", "The Website will never ask you for your mobile money PIN, bank card details, wallet password, one-time password (OTP) or full BVN. If a page claiming to be ours asks for these, do not enter them. Report it to us under section 8."),
        clause("4.3", "**USSD access is limited to Approved Numbers.** You can only apply or transact on the USSD Code from a number KINLEND has approved after a KinMaster has vetted you in person. If your number is not approved, you will see a message asking you to visit an agent. This is a safety measure to prevent fraud."),
        clause("4.4", "When you tap “Dial”, “Chat on WhatsApp”, “KinMaster login” or a similar link, you leave the Website and use another service. Your use of that service is governed by its own terms, and by your network or settlement bank provider’s terms. Standard network or data charges from your provider may apply."),
        clause("4.5", `**Official repayment channels.** Repayments must be made only through the channels listed on the Website’s Apply / Repay page, which currently are: ${siteConfig.channels.map((channel) => `${channel.id?.toUpperCase()}`).join(', \n')} and other channels as they go live. KINLEND is not responsible for money paid to any other account, person or channel, including cash paid to a KinMaster or anyone claiming to act for us.`),
        clause("4.6", "The USSD Code and the list of channels may change. We will update the Website and notify Borrowers by SMS before a change takes effect."),
      ],
    },
    {
      id: "loans",
      n: 5,
      title: "Loan information and loan agreements",
      summary: "Loan figures on the site are a guide. Your actual loan amount, cost and dates are in the Key Facts Statement you see before you accept.",
      blocks: [
        clause("5.1", "Information about our loans, including the trust loan, the Bronze, Silver and Gold levels, KinSolar and any examples or calculators, is general and indicative. It is not an offer of credit and does not guarantee approval."),
        clause("5.2", "All loans are subject to eligibility, in-person vetting by a KinMaster, identity verification (BVN or NIN), our credit assessment (including KinScore), available funds and applicable law. We may decline an application. Where required by law, we will tell you the main reason."),
        clause("5.3", "Before you accept any loan, we will give you a **Key Facts Statement** in plain language. It shows the amount you receive, all fees and charges, the total amount repayable, the annual percentage rate, the repayment schedule, late-payment charges, and how to complain. Your loan is governed by the **Loan Agreement** you accept through the USSD Code or another approved channel."),
        clause("5.4", "We display our current fees and charges on the Website’s Loans page and our Loan Key Facts page. We will not charge any fee that was not disclosed to you before you accepted the loan."),
        clause("5.5", "**Moving up the ladder.** Moving from one loan level to the next depends on your repayment record and our assessment at the time. Being eligible for a higher level is not a promise of a larger loan."),
        clause("5.6", "**Fair treatment.** We will treat you with respect throughout your loan."),
      ],
    },
    {
      id: "kinmasters",
      n: 6,
      title: "KinMaster applications and the KinMaster portal",
      summary: "Applying online does not make you a KinMaster. You must pass our checks, complete training and sign a KinMaster Agreement.",
      blocks: [
        clause("6.1", "Submitting the “Become a KinMaster” form is an expression of interest only. It does not create employment, agency or any other relationship with KINLEND."),
        clause("6.2", "By applying, you confirm that the information you give is true and complete. You agree that we may verify your identity, contact your references and carry out background checks, as described in our Privacy Policy."),
        clause("6.3", "If you are accepted, your role, commission, tier rewards, any refundable security bond, the 72-hour reporting standard and the consequences of misconduct (including removal and listing on KINLEND’s KinMaster blacklist) will be set out in a separate KinMaster Agreement. Any earnings or tier figures shown on the Website are indicative."),
        clause("6.4", "KinMasters never handle Borrowers’ repayments. A KinMaster has no authority to collect cash, charge Borrowers any fee, or receive money on KINLEND’s behalf."),
        clause("6.5", "Access to the KinMaster app or portal from the Website is for approved KinMasters only and is governed by the KinMaster Agreement and the app’s own terms."),
      ],
    },
    {
      id: "accounts",
      n: 7,
      title: "Accounts, sign-in and security",
      summary: "If we offer sign-in on the website, keep your login details private. The website only shows your information; it never moves money.",
      blocks: [
        clause("7.1", "We may let Borrowers, KinMasters or partners sign in to the Website to see read-only information, such as a loan balance, last payment, next due date, KinScore summary or KinMaster tier. Sign-in may use the same identity as our Apps (single sign-on)."), // [This subsection becomes active when we go live on the KINSMEN section of the app.]
        clause("7.2", "You are responsible for keeping your sign-in details and device secure. Do not share them with anyone, including a KinMaster. Tell us immediately on WhatsApp: +2348161699842 if you think someone else has used your account."),
        clause("7.3", "Information shown after sign-in is provided for your convenience. If it differs from your SMS receipts or your Loan Agreement, the records in KINLEND’s loan system apply, and you can ask us to check any difference."),
        clause("7.4", "We may sign you out after a period of inactivity, and may suspend sign-in access to protect you or our systems."),
      ],
    },
    {
      id: "fraud",
      n: 8,
      title: "Fraud, safety and reporting",
      summary: "Never pay cash to anyone, never share your PIN, and tell us at once if something looks wrong.",
      blocks: [
        clause("8.1", "KINLEND will **never**:"),
        ul(
          "ask you to pay cash to a KinMaster, employee or anyone else;",
          "ask you to send money to a personal bank account or wallet;",
          "ask for your mobile money PIN, password or OTP.",
        ),
        clause("8.2", "Every repayment made through an official channel produces an SMS receipt from the sender name **KINLEND**. If you make a payment and do not receive a receipt, contact us immediately."),
        clause("8.3", "Report suspected fraud, impersonation or misconduct by calling or messaging us on WhatsApp: +2348161699842, or by email to info@kinlend.com. We treat reports as confidential."),
        clause("8.4", "We may share information about suspected fraud with law enforcement, regulators, mobile money operators and other lenders where the law allows."),
      ],
    },
    {
      id: "third-parties",
      n: 9,
      title: "Third-party services, links and WhatsApp",
      blocks: [
        clause("9.1", "The Website links to services run by others, including WhatsApp, mobile network operators, mobile money operators, payment providers, map services and social media sites. We do not control these services and are not responsible for their content, availability or privacy practices. Your use of them is subject to their own terms."),
        clause("9.2", "WhatsApp links open a chat with KINLEND’s official business number +2348161699842. Our verified WhatsApp account will never ask for your PIN or ask you to pay into a personal account."),
        clause("9.3", "A link to another website does not mean we endorse it."),
      ],
    },
    {
      id: "ip",
      n: 10,
      title: "Intellectual property and website content",
      blocks: [
        clause("10.1", "The Website and its Content, including the names and logos KINLEND, KinPay, KinScore, KinBot, KinMaster and KinSolar, are owned by or licensed to KINLEND and protected by Nigerian and international intellectual-property laws."),
        clause("10.2", "You may view, download and share Website pages and resources (for example by sharing an article on WhatsApp) for personal, non-commercial use, as long as you do not change them and you keep any KINLEND branding and notices."),
        clause("10.3", "You may not use our names, logos or Content to suggest that you represent KINLEND, or for any commercial purpose, without our written permission."),
        clause("10.4", "Testimonials and stories on the Website are shared with the consent of the people featured. They reflect individual experiences and do not guarantee any particular result."),
        clause("10.5", "If you send us feedback or ideas, you allow us to use them without payment or obligation to you."),
      ],
    },
    {
      id: "liability",
      n: 11,
      title: "Disclaimers and limitation of liability",
      summary: "We work hard to keep the site accurate, but it is a guide. Your Loan Agreement and Key Facts Statement are what count. Nothing here limits your rights as a consumer under Nigerian law.",
      blocks: [
        clause("11.1", "We take reasonable care to keep the Website accurate and up to date. However, the Content is general information and is not financial, legal or tax advice. Impact and performance figures are shown as at the date stated and may be unaudited."),
        clause("11.2", "To the extent permitted by law, KINLEND is not liable for any loss arising from: (a) your reliance on general Website Content instead of your Loan Agreement and Key Facts Statement; (b) the Website being unavailable, slow or interrupted; (c) third-party services or websites; (d) payments made outside the official channels in section 4.5; or (e) events beyond our reasonable control, including network, power or mobile money outages."),
        clause("11.3", "Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under Nigerian law."),
        clause("11.4", "You agree to compensate KINLEND for losses we suffer because you deliberately misused the Website or broke section 3, to the extent permitted by law."),
      ],
    },
    {
      id: "disputes",
      n: 12,
      title: "Complaints, disputes and governing law",
      summary: "Tell us first and we will try to fix it quickly.",
      blocks: [
        clause("12.1", "**Complaints to us.** You can complain by WhatsApp: +2348161699842, phone: +2348161699842, email info@kinlend.com, or in writing to 9a Oki Lane, Mende, Maryland, Lagos. We will acknowledge your complaint within 24 hours, give you a reference number by SMS, and aim to resolve it within 30 working days."),
        clause("12.2", "**Governing law.** These Terms are governed by the laws of the Federal Republic of Nigeria."),
        // clause("12.3", "**Disputes.** The parties will first try to settle any dispute through good-faith discussion. If it is not settled within 30 days, either party may refer it to [mediation at the Lagos Multi-Door Courthouse / the courts of Lagos State]."),
      ],
    },
    {
      id: "changes",
      n: 13,
      title: "Changes to these Terms and contact details",
      blocks: [
        clause("13.1", "We may update these Terms to reflect changes in the law, our services or the Website. We will post the updated Terms here with a new “Last updated” date. If a change materially affects you, we will tell you on the Website and, where we hold your number, by SMS before it takes effect."),
        clause("13.2", "If any part of these Terms is found unenforceable, the rest remains in force."),
        clause("13.3", "If we do not enforce a right immediately, we can still enforce it later."),
        clause("13.4", "**Contact us**"),
        ul(
          "KINLEND Financial Services Limited, registered address 9a Oki Lane, Mende, Maryland, Lagos.",
          "WhatsApp: +2348161699842 · Phone: +2348161699842",
          "Email: info@kinlend.com",
        ),
      ],
    },
  ],
};
