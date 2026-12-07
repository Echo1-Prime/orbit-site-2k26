// Single source of truth for the Echo 1 Labs Privacy Policy.
// Rendered by app/(marketing)/privacy/page.tsx (web) and
// scripts/export-legal.ts (Markdown export). Edit here only.
//
// Provenance: ported from Echo1Labs_Privacy_Policy_v2.docx (2026-07-29,
// docs/legal-src/) on 2026-10-15, merged with the site's prior plain-language
// privacy summary (Orbit concierge, cookies, messaging consent), and corrected
// where the July draft contradicted how echo1labs.com actually works. Every
// deviation is listed in PRIVACY_CHANGES.
//
// PRODUCTION GATE: same two facts as the Terms (filed entity name, formation
// date). See lib/legal/terms-of-service.ts.

import { LEGAL_EMAIL, LEGAL_ENTITY, POSTAL_ADDRESS, PRIVACY_EMAIL, SITE_URL } from '@/lib/site';
import type { LegalSection, OpenItem } from './types';

/** Set false only after OPEN_ITEMS are closed, counsel has signed off, and the owner approves. */
// Owner approved publication 2026-10-19 (Josh, live session) ahead of counsel sign-off.
export const PRIVACY_IS_DRAFT = false;

/** CONFIRM: formation date or later, ISO format YYYY-MM-DD. */
const EFFECTIVE_DATE: string = '2026-12-06';

export const PRIVACY_META = {
  title: 'Privacy Policy',
  version: '1.2',
  effectiveDate: EFFECTIVE_DATE,
  entity: LEGAL_ENTITY,
  address: POSTAL_ADDRESS,
  privacyEmail: PRIVACY_EMAIL,
  contactEmail: LEGAL_EMAIL,
  termsUrl: `${SITE_URL}/terms-of-service`,
  versionNote:
    'Version 1.2 names the Platform sub-processors in Section 6.1. Version 1.1 added the Apollo website visitor tracker and names every service echo1labs.com uses (Sections 2.7, 6.4, and 13). Version 1.0 was the first edition issued by ' +
    LEGAL_ENTITY +
    '. Prior privacy notices for the Platform were issued by a predecessor entity and are superseded.',
} as const;

export const PRIVACY_OPEN_ITEMS: OpenItem[] = [
  {
    key: 'entity-name',
    status: 'CONFIRM',
    note: 'Filed name on the Texas certificate of formation must match "' + LEGAL_ENTITY + '" character for character. Evidence 2026-10-16: SOS file 0806419373 is of record as TRILOGY 583 LLC; the renaming amendment signed 2026-07-27 is not yet on file.',
  },
  {
    key: 'effective-date',
    status: 'CONFIRM',
    note: 'Effective Date must be the LLC formation date or later.',
  },
  {
    key: 'security-controls',
    status: 'CONFIRM',
    note: 'Section 8 states specific controls (AES-256 at rest, TLS 1.2+, MFA for administrative access, audit logging, security assessments). Each is a representation. Confirm each is implemented or delete it.',
  },
  {
    key: 'retention-schedule',
    status: 'CONFIRM',
    note: 'Section 7 retention periods are carried from the July draft. Confirm they match actual system behavior.',
  },
  {
    key: 'eea-uk',
    status: 'COUNSEL',
    note: 'Whether any EEA or UK individuals use the Platform. If yes, a GDPR Article 27 representative may be required before offering service there.',
  },
  {
    key: 'counsel-signoff',
    status: 'COUNSEL',
    note: 'Texas-licensed attorney review, with attention to Sections 2.7, 6, 10.2, 11, and 13: advertising cookies, the Apollo visitor tracker that loads by default (whether it is a "sale" or "sharing"), opt-out treatment, and whether a "Do Not Sell or Share" link is required.',
  },
];

/** Every deviation from Echo1Labs_Privacy_Policy_v2.docx (2026-07-29), for counsel. */
export const PRIVACY_CHANGES: string[] = [
  'Controller: "Mingma Inc, doing business as Echo 1 Labs" replaced with "' + LEGAL_ENTITY + '" throughout. Address set to ' + POSTAL_ADDRESS + '.',
  'Named individual removed. The July draft listed a named EEA/UK contact with a personal mailbox; privacy requests route to ' + PRIVACY_EMAIL + ' and legal notices to Legal Counsel at ' + LEGAL_EMAIL + ' (owner decision 2026-10-16).',
  'Version reset from 2.0 to 1.0 with a predecessor note. Effective Date gated on formation date.',
  'Product names aligned to the live product set (Section 1).',
  'Vendor names replaced with service categories in Sections 2, 6.1, and 15. Google Tag Manager, Google Analytics, and Google Ads remain named in Section 13 because a visitor cannot act on a cookie disclosure that hides the vendor.',
  'CORRECTED a false statement. The July draft said Echo 1 Labs runs first-party analytics only, conducts no targeted advertising, and that Global Privacy Control has no effect. echo1labs.com loads Google Analytics and Google Ads through Google Tag Manager behind a consent banner. Sections 6, 10.2, 11, and 13 now disclose this, and the site now treats a Global Privacy Control signal as a decline.',
  'Section 2.5 added: website and Orbit concierge (text and voice), carried from the prior site privacy summary.',
  'Section 13.2 added: messaging consent (SMS and calls), carried from the prior site privacy summary.',
  'Section 13.2 (2026-10-15): restated to the current federal standard: prior express written consent, opt-out by any reasonable method, honored within 10 business days.',
  'Section 5.3 and 10.3: TRAIGA described to statutory scope; the self-imposed "we maintain AI governance documentation available on request" commitment removed, consistent with the Terms.',
  'Section 1 and 6.1: DPA made conditional (incorporated if executed), consistent with Terms Section 17.4.',
  'Punctuation only: em dashes replaced. No wording changed by that pass.',
  'v1.1 (2026-12-06): Apollo website visitor tracker added. It loads on every echo1labs.com page by default and does not load when the visitor declines in the consent banner or the browser sends Global Privacy Control. Disclosed in Sections 2.7, 6, 6.4, 10.1, 10.2, 11, and 13.',
  'v1.1 (2026-12-06): owner decision (Josh): name every service echo1labs.com uses, not only Google. Section 6.4 lists them by name. Platform sub-processors stay as categories in Section 6.1.',
  'v1.1 (2026-12-06): "We do not sell your personal information" narrowed to "for money", and the Section 13.1 sentence "We do not use social-media or other third-party advertising trackers on this site" replaced, because Apollo is a third-party tracker that may count as a sale or sharing under state law.',
  'v1.2 (2026-12-06): owner decision (Josh): Section 6.1 now names each Platform sub-processor in a Named service column, sourced from the live Platform code and configuration. Added rows: AI media generation, Voice services, Document storage. Payment processor reads "None connected to the Platform today". Communications narrowed to team notifications (Slack); no email provider is named because none was found in the Platform code. Services a Customer connects (Section 2.4) are pointed to Sections 2.4 and 15.',
  'Not changed in substance: Sections 3, 4, 5.1, 5.2, 5.4, 6.2, 6.3, 7, 8, 9, 11 (rights list), 12 (rights list), 14, 16.',
];

const E = 'Echo 1 Labs';

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    number: '01',
    title: 'Introduction and Scope',
    id: 'scope',
    blocks: [
      {
        type: 'p',
        text: `This Privacy Policy ("Policy") describes how ${LEGAL_ENTITY} ("${E}," "we," "us," or "our"), collects, uses, discloses, retains, and protects information in connection with the ${E} AI-driven business lifecycle management platform, including Prime, Engine, RevOps, Broadcast, Signal, Ledger, Titan, all APIs, and related websites and services, including echo1labs.com (collectively, the "Platform").`,
      },
      {
        type: 'p',
        text: `This Policy applies to Customers (businesses and their Authorized Users), prospective customers and website visitors, and third parties whose personal data is included in Client Data submitted by a Customer. ${E} acts as a data processor for Client Data and as a data controller for information it collects directly from Customers and website visitors. Capitalized terms not defined here have the meaning given in our Terms of Service at ${PRIVACY_META.termsUrl}.`,
      },
      {
        type: 'p',
        text: `Requests about Client Data. Where an individual's personal data is contained in Client Data that a Customer submitted, ${E} is a processor acting on that Customer's instructions. We will forward such rights requests to the relevant Customer (the controller), who is responsible for responding. Our processing of Client Data is governed by Section 17 of the Terms of Service and, if the parties have executed one, a Data Processing Addendum ("DPA").`,
      },
      {
        type: 'p',
        text: 'This Policy does not apply to information governed by a separately executed master agreement to the extent that agreement states otherwise, or to information collected by third-party services that Customers independently access.',
      },
    ],
  },
  {
    number: '02',
    title: 'Information We Collect',
    id: 'collection',
    blocks: [
      { type: 'h3', text: '2.1 Information You Provide Directly' },
      {
        type: 'ul',
        items: [
          'Identity: name, job title, company name, and professional role.',
          'Contact: business email, phone number, and mailing address.',
          'Account credentials: username and hashed password.',
          `Billing: company billing address and payment method. Full card numbers are processed by our third-party payment processor and are not stored by ${E}.`,
          `Communications: support tickets, emails, chat, and call records with ${E}.`,
          'Intake data: business information submitted through intake forms and the website contact form.',
        ],
      },
      { type: 'h3', text: '2.2 Client Data Submitted to the Platform' },
      {
        type: 'p',
        text: `Customers submit Client Data for AI Agent processing. This may include financial data (accounting records, profit and loss statements, balance sheets), business data (customer lists, pricing, strategies), personnel and organizational data, and data from third-party integrations the Customer connects (accounting, messaging, CRM, and data platforms). ${E} processes Client Data as a data processor on the Customer's documented instructions.`,
      },
      { type: 'h3', text: '2.3 Automatically Collected Information' },
      {
        type: 'ul',
        items: [
          'Device and technical: IP address, browser type, operating system, device identifiers, referral URLs.',
          'Usage data: pages visited, features accessed, time spent, API request metadata.',
          'Performance: error logs, diagnostics, and system telemetry.',
          'Cookies and similar technologies: as described in Section 13.',
        ],
      },
      { type: 'h3', text: '2.4 From Third-Party Integrations' },
      {
        type: 'p',
        text: 'When you connect a third-party service to the Platform, we receive the data authorized by your integration configuration. We process this data solely to provide the integrated functionality.',
      },
      { type: 'h3', text: '2.5 Website and the Orbit Concierge' },
      {
        type: 'p',
        text: `Orbit is an AI concierge on echo1labs.com. If you type, your messages are sent to our AI model provider to generate a response. If you choose voice, your browser's speech service converts your speech to text so Orbit can respond; ${E} does not store your microphone audio. You can browse the site without using Orbit at all, and switch to text at any time. If you submit the contact form or ask Orbit to have someone follow up, we collect the details you provide (such as name, email, company, and message) to respond to you. We also record the page you came from, the button you used and any campaign tags in the link, so we know which page led you to us. That information stays in your browser's memory until you send the form and is not stored on your device.`,
      },
      { type: 'h3', text: '2.6 Event Sign-Ups and Business Research' },
      {
        type: 'p',
        text: `If you sign up with us at an event, for example through the QR code at our booth, we collect the details you give us (such as name, phone, work email, company, and LinkedIn profile link). Before we follow up, we may use your work email to look up public business information about you and your company, such as your LinkedIn profile, job title, and company details, through third-party business data providers. We use this only to make our follow-up relevant to your business, and we do not sell it. To see what we hold or have it deleted, email us at ${PRIVACY_EMAIL}.`,
      },
      { type: 'h3', text: '2.7 Website Visitor Identification (Apollo)' },
      {
        type: 'p',
        text: `echo1labs.com runs Apollo's website visitor tracker on every page. It records the pages you view and when, your IP address, and your browser and device details, and it may store an identifier in your browser. Apollo uses this to tell us which company you likely work for and, where Apollo can match you to a business contact in its own data (sometimes with its identity partners), who you are. We use this only to understand which businesses are interested in ${E} and to follow up with relevant information. The tracker runs from your first page unless you opt out: it does not load if you decline in the consent banner or if your browser sends a Global Privacy Control signal. A decline takes effect from the next page you load.`,
      },
    ],
  },
  {
    number: '03',
    title: 'Lawful Bases for Processing',
    id: 'lawful-bases',
    blocks: [
      { type: 'p', text: 'Where the GDPR or UK GDPR applies, we rely on the following lawful bases:' },
      {
        type: 'table',
        head: ['Processing Activity', 'Lawful Basis'],
        rows: [
          ['Providing the Platform and fulfilling our contract', 'Performance of contract'],
          ['Billing and payment processing', 'Performance of contract; legal obligation'],
          ['Platform security and fraud prevention', 'Legitimate interests; legal obligation'],
          ['Product improvement (aggregated, de-identified only)', 'Legitimate interests'],
          ['Marketing to prospects', 'Legitimate interests or consent (with opt-out)'],
          ['Website analytics and advertising measurement', 'Consent'],
          ['Legal compliance', 'Legal obligation (GDPR Art. 6(1)(c))'],
          ['Processing Client Data on Customer instructions', `Data processor: the Customer's lawful basis applies`],
        ],
      },
    ],
  },
  {
    number: '04',
    title: 'How We Use Your Information',
    id: 'use',
    blocks: [
      {
        type: 'ul',
        items: [
          'Delivering the Platform: operating, maintaining, and improving all products and AI Agent capabilities.',
          'Account administration: managing subscriptions, user accounts, payments, and transactional notices.',
          'AI Agent operations: transmitting Client Data to AI model providers as necessary to generate AI Outputs.',
          'Customer support: responding to inquiries, troubleshooting, and Platform communications.',
          'Security: detecting and preventing unauthorized access, fraud, and security incidents.',
          'Product development: improving Platform features using aggregated, de-identified usage data only (no identifiable Client Data without consent).',
          'Legal compliance: fulfilling legal obligations, responding to lawful government requests, and enforcing our Terms of Service.',
          'Marketing: promotional communications to prospects and, where permitted, existing Customers (opt-out always available), and measuring the performance of our advertising where you have consented to advertising cookies.',
        ],
      },
    ],
  },
  {
    number: '05',
    title: 'AI Processing Disclosure and Automated Decision-Making',
    id: 'ai-processing',
    blocks: [
      { type: 'h3', text: '5.1 AI-Assisted Processing' },
      {
        type: 'p',
        text: 'The Platform uses AI, including large language models (LLMs) from third parties, to process Client Data and generate AI Outputs for analysis and synthesis of financial and business data, research, drafting for human review, workflow orchestration, and generation of recommendations and insights.',
      },
      { type: 'h3', text: '5.2 Human-in-the-Loop Requirement' },
      {
        type: 'p',
        text: 'All AI Outputs that could constitute a Consequential Decision are subject to mandatory human review and sign-off before taking effect. No AI Agent makes final, legally significant decisions about individuals solely by automated means without a human checkpoint. Accuracy disclaimers are also surfaced in-product at the point an AI Output is generated, not only in this Policy.',
      },
      { type: 'h3', text: '5.3 Texas TRAIGA' },
      {
        type: 'p',
        text: `The Texas Responsible Artificial Intelligence Governance Act (HB 149, effective January 1, 2026) restricts certain uses of AI, such as intentional manipulation and unlawful discrimination. ${E} does not use AI for those prohibited purposes and provides the disclosures the Act requires.`,
      },
      { type: 'h3', text: '5.4 GDPR Art. 22 and CCPA ADMT' },
      {
        type: 'p',
        text: `The Platform does not make decisions producing legal or similarly significant effects on individuals solely through automated processing without a human checkpoint, consistent with GDPR Article 22. California's CCPA automated decision-making technology (ADMT) regulations phase in from January 1, 2027; we will comply with those obligations as they take effect to the extent they apply to us.`,
      },
      {
        type: 'p',
        strong: true,
        text: 'AI OUTPUTS MAY BE INACCURATE, INCOMPLETE, OR CONTAIN ERRORS ("HALLUCINATIONS"). AI OUTPUTS ARE NOT PROFESSIONAL FINANCIAL, LEGAL, ACCOUNTING, OR OTHER LICENSED PROFESSIONAL ADVICE. CUSTOMERS ARE SOLELY RESPONSIBLE FOR INDEPENDENTLY VERIFYING AI OUTPUTS BEFORE RELYING ON THEM FOR ANY DECISION.',
      },
    ],
  },
  {
    number: '06',
    title: 'How We Share Information',
    id: 'sharing',
    blocks: [
      {
        type: 'p',
        strong: true,
        text: 'We do not sell your personal information for money. We do not share Client Data for advertising of any kind.',
      },
      {
        type: 'p',
        text: `On echo1labs.com, and only after you accept advertising cookies, we use Google Ads to measure and personalize our advertising. Under some state privacy laws that use of advertising cookies may be treated as "sharing" or "targeted advertising." You can decline or withdraw that consent at any time as described in Sections 10.2 and 13.`,
      },
      {
        type: 'p',
        text: `On echo1labs.com we also run Apollo's website visitor tracker for every visitor who has not opted out (Section 2.7). Apollo is a business data provider and may combine what it observes with its own business contact data. Under some state privacy laws that may be treated as a "sale" or "sharing" of personal information. You can opt out at any time by declining in the consent banner or by sending a Global Privacy Control signal. We disclose information only as described below.`,
      },
      { type: 'h3', text: '6.1 Sub-Processors and Service Providers' },
      // Named services sourced 2026-12-06 from agent-orbit-app main fd8d230 (package.json, api/**),
      // Vercel project agent-orbit production env var NAMES, and Supabase ukolntqrqzdiojfdfedw.
      // UNVERIFIED(model behind Amazon Bedrock agents: AWS read failed this session) so the row names the service, not the model.
      // UNVERIFIED(email provider for Platform mail: no email-sending code found in agent-orbit-app) so no email provider is named.
      // UNVERIFIED(how Customers pay today: no payment processor is wired in the Platform; Stripe checkout is stubbed in api/marketplace/activate.ts).
      {
        type: 'table',
        head: ['Category', 'Purpose', 'Named service'],
        rows: [
          ['AI model providers', 'Generating AI Outputs from Client Data and powering the Orbit concierge', 'Anthropic (Claude); Amazon Bedrock'],
          ['AI media generation', 'Generating images and video when a Customer asks for them', 'fal'],
          ['Voice services', 'Converting speech to text and text to speech in voice conversations with AI Agents', 'Deepgram; ElevenLabs; Inworld'],
          ['Cloud infrastructure', 'Hosting, compute, storage, encryption keys, security, and first-party usage analytics', 'Amazon Web Services'],
          ['Database services', 'Data persistence and multi-tenant isolation', 'Supabase'],
          ['Application deployment platform', 'Application hosting and edge delivery', 'Vercel'],
          ['Workflow automation', 'Automated workflow orchestration', 'n8n'],
          ['Document storage', 'Storing research reports about prospects (Section 2.6)', 'GitHub'],
          ['Payment processor', 'Processing fees and payments', 'None connected to the Platform today'],
          ['Communications providers', 'Notifying our team, including Ledger alerts', 'Slack'],
          ['Website analytics and advertising (consent-gated)', 'Traffic measurement and advertising performance on echo1labs.com', 'Google Analytics; Google Ads (Section 6.4)'],
          ['Business data providers', 'Looking up public business information about event sign-ups and prospects (Section 2.6)', 'Apollo'],
        ],
      },
      {
        type: 'p',
        text: `These are the sub-processors we use for the Platform today. Processing locations are available on request at ${PRIVACY_EMAIL} and in any executed DPA. Services you connect to the Platform yourself, such as accounting, CRM, and social media accounts, are described in Sections 2.4 and 15. We review the security of each sub-processor before onboarding and bind each to obligations no less protective than those in this Policy.`,
      },
      { type: 'h3', text: '6.2 Legal and Safety Requirements' },
      {
        type: 'p',
        text: `We disclose information when required by law, court order, or lawful government request; to protect the rights and safety of ${E}, our customers, or the public; or to investigate fraud and security incidents.`,
      },
      { type: 'h3', text: '6.3 Business Transfers' },
      {
        type: 'p',
        text: 'In connection with a merger, acquisition, or sale of assets, information may transfer to a successor entity with appropriate confidentiality protections and required customer notification.',
      },
      { type: 'h3', text: '6.4 Services Used on echo1labs.com' },
      {
        type: 'p',
        text: 'These are the outside services echo1labs.com uses, by name, what each does, and when it runs.',
      },
      {
        type: 'table',
        head: ['Service', 'What it does', 'When it runs'],
        rows: [
          ['Vercel', 'Hosts the site, stores site files, and routes Orbit concierge requests to our AI model provider', 'Every visit'],
          ['Apollo', 'Website visitor identification: which companies, and where possible which people, visit and which pages they view (Section 2.7)', 'Every visit, unless you decline in the consent banner or your browser sends Global Privacy Control'],
          ['Google Tag Manager', 'Loads the Google Analytics and Google Ads tags; sets no analytics or advertising storage before you accept', 'Every visit'],
          ['Google Analytics', 'Measures how the site is used', 'Only after you accept cookies'],
          ['Google Ads', 'Measures and personalizes our advertising', 'Only after you accept cookies'],
          ['Anthropic (Claude)', 'Generates the Orbit concierge replies', 'When you type to Orbit'],
          ['ElevenLabs', 'Turns Orbit replies into speech', 'When you use Orbit with sound on'],
          ['n8n', 'Routes contact form messages and unsubscribe requests', 'When you send the contact form or unsubscribe'],
          ['Slack', 'Notifies our team of new contact form messages', 'When you send the contact form'],
          ['Airtable', 'Stores contact form leads in our sales pipeline', 'When you send the contact form'],
          ['Zoom', 'Zoom Scheduler books meetings with our team', 'When you book a meeting'],
          ['Soro', 'Shows our blog feed on the blog page', 'When you open the blog page'],
          ['Resend', 'Sends sign-in email for the Echo 1 Labs Sales Academy', 'Academy members only'],
        ],
      },
    ],
  },
  {
    number: '07',
    title: 'Data Retention',
    id: 'retention',
    blocks: [
      {
        type: 'table',
        head: ['Data Category', 'Retention Period'],
        rows: [
          ['Account and subscription data', 'Duration of subscription plus 24 months, unless a longer period is legally required'],
          ['Financial and billing records', '7 years from transaction date (tax and audit basis)'],
          ['Client Data (active subscription)', 'Duration of subscription plus 30-day export window after termination'],
          ['Client Data (after export window)', 'Deleted or de-identified in the ordinary course'],
          ['Usage logs and telemetry', '12 months (rolling)'],
          ['Security and audit logs', '12 months, or as required by applicable security frameworks'],
          ['Marketing communications', 'Until opt-out plus 90 days'],
          ['Legal hold data', 'Duration of the hold per applicable legal process'],
        ],
      },
      {
        type: 'p',
        text: 'Retention periods are set per category under data-minimization and storage-limitation principles. We retain only what each purpose requires.',
      },
    ],
  },
  {
    number: '08',
    title: 'Data Security and Breach Notification',
    id: 'security',
    blocks: [
      {
        type: 'ul',
        items: [
          'Encryption at rest (AES-256) and in transit (TLS 1.2+) for Client Data.',
          `Multi-tenant isolation: each Customer's Tenant is logically isolated in the Platform's infrastructure.`,
          'Access controls: role-based, least-privilege, with mandatory MFA for administrative access.',
          'Audit logging: audit trails of AI Agent actions and user activities.',
          'Vulnerability management: regular security assessments and patch management.',
          'Vendor security review: sub-processors evaluated before onboarding.',
        ],
      },
      {
        type: 'p',
        text: `Breach notification. If we confirm a security incident affecting personal data, we will notify affected Customers without undue delay and no later than 72 hours after confirmation. Where ${E} is a processor, we notify the affected Customer (the controller) so it can meet its own obligations. Statutory timelines differ by law: the GDPR requires a controller to notify its supervisory authority within 72 hours, while Texas law (Bus. & Com. Code sec. 521.053) requires notice to affected individuals without unreasonable delay and no later than 60 days, and to the Texas Attorney General within 30 days if 250 or more Texas residents are affected.`,
      },
    ],
  },
  {
    number: '09',
    title: 'Your Privacy Rights and Choices',
    id: 'rights',
    blocks: [
      {
        type: 'table',
        head: ['Right', 'What it means'],
        rows: [
          ['Access', 'Confirm whether we process your data and obtain a copy.'],
          ['Correction', 'Request correction of inaccurate or incomplete personal data.'],
          ['Deletion', 'Request deletion of your personal data, subject to legal retention obligations.'],
          ['Portability', 'Receive your data in a portable, machine-readable format.'],
          ['Opt-out (marketing)', 'Unsubscribe from promotional email at any time via the unsubscribe link.'],
          ['Opt-out (advertising cookies)', 'Decline or withdraw consent for analytics and advertising cookies on echo1labs.com (Section 13).'],
          ['Opt-out (visitor identification)', 'Decline in the consent banner or send a Global Privacy Control signal to stop the Apollo tracker on echo1labs.com (Section 2.7).'],
          ['Restriction / objection', 'Request restriction of, or object to, certain processing.'],
        ],
      },
      {
        type: 'p',
        text: `To exercise these rights, contact ${PRIVACY_EMAIL}. We respond within the timeframe required by applicable law and will not discriminate against you for exercising any privacy right. If your data is contained in Client Data submitted by a Customer, we will refer your request to that Customer, who is the controller responsible for responding.`,
      },
    ],
  },
  {
    number: '10',
    title: 'Texas-Specific Rights (TDPSA / TRAIGA)',
    id: 'texas',
    blocks: [
      { type: 'h3', text: '10.1 Rights Under the TDPSA' },
      {
        type: 'ul',
        items: [
          'Right to access: confirm whether we process your personal data and obtain a copy.',
          'Right to correction: request correction of inaccurate personal data.',
          'Right to deletion: request deletion of personal data we hold about you.',
          'Right to data portability: receive your data in a portable, machine-readable format.',
          'Right to opt out of targeted advertising, sale, and certain profiling.',
          'Right to non-discrimination for exercising your rights.',
        ],
      },
      {
        type: 'p',
        text: `We will respond to TDPSA consumer requests within 45 days (extendable by 45 days with notice). If you are dissatisfied with our response, you may appeal within a reasonable time; we will respond to appeals within 60 days. Contact: ${PRIVACY_EMAIL}.`,
      },
      { type: 'h3', text: '10.2 Sale, Targeted Advertising, and Opt-Out Signals' },
      {
        type: 'p',
        text: `${E} does not sell personal data for money. On echo1labs.com we use consent-gated advertising cookies as described in Section 13, which may constitute targeted advertising under the TDPSA, and Apollo's website visitor tracker (Section 2.7), which may be treated as a sale of personal data. You can opt out of both by declining in the consent banner or by sending an opt-out preference signal such as Global Privacy Control from your browser; we treat a Global Privacy Control signal as a decline of analytics and advertising cookies and do not load the Apollo tracker. Clearing this site's cookies also removes advertising cookies, but it removes a stored decline too, so the Apollo tracker runs again until you decline again. The Platform itself (your Tenant and Client Data) is never used for advertising.`,
      },
      { type: 'h3', text: '10.3 TRAIGA' },
      {
        type: 'p',
        text: `Under the Texas Responsible Artificial Intelligence Governance Act (HB 149), ${E} does not use AI for the uses the Act prohibits and provides the disclosures the Act requires. See Section 5.`,
      },
    ],
  },
  {
    number: '11',
    title: 'California Rights (CCPA / CPRA)',
    id: 'california',
    blocks: [
      { type: 'p', text: 'If you are a California resident, the CCPA/CPRA provides the following rights:' },
      {
        type: 'ul',
        items: [
          'Right to know the categories and specific pieces of personal information we collect.',
          'Right to delete personal information we have collected, subject to exceptions.',
          'Right to correct inaccurate personal information we maintain.',
          'Right to opt out of sale or sharing: we do not sell personal information for money. Advertising cookies on echo1labs.com may be "sharing" for cross-context behavioral advertising, and the Apollo website visitor tracker may be a "sale" or "sharing"; opt out of both by declining in the consent banner or by sending a Global Privacy Control signal, which we honor.',
          'Right to limit use of sensitive personal information.',
          'Right to non-discrimination.',
        ],
      },
      {
        type: 'p',
        text: `Sensitive personal information (SPI). We may collect account credentials (log-in and password) and financial-account information contained in Client Data, which are "sensitive personal information" under the CPRA. We use SPI only to provide the Platform and for purposes permitted without a right to limit; we do not use or disclose SPI to infer characteristics about you. You may nonetheless request that we limit our use of SPI at ${PRIVACY_EMAIL}.`,
      },
      {
        type: 'p',
        text: `Because ${E} operates exclusively online with a direct relationship with its consumers, you may submit California requests by email to ${PRIVACY_EMAIL}. We respond within 45 days (extendable with notice).`,
      },
    ],
  },
  {
    number: '12',
    title: 'EEA and UK Rights (GDPR / UK GDPR)',
    id: 'eea-uk',
    blocks: [
      {
        type: 'ul',
        items: [
          'Right to object to processing based on legitimate interests.',
          'Right to erasure ("right to be forgotten") in specified circumstances.',
          'Right to restriction of processing.',
          'Right to withdraw consent at any time where processing is based on consent.',
          'Right to lodge a complaint with your local data protection authority.',
        ],
      },
      {
        type: 'p',
        text: `We respond to data-subject requests within one month, extendable by two further months for complex requests with notice. For transfers of EEA or UK personal data to the United States, we rely on the EU Standard Contractual Clauses and the UK International Data Transfer Agreement; contact ${PRIVACY_EMAIL} to obtain copies.`,
      },
      {
        type: 'p',
        text: `EEA and UK contact and representative. EEA and UK data-subject inquiries may be directed to ${PRIVACY_EMAIL}. Where ${E} is required under GDPR Article 27 to designate a representative established in the EEA or the UK, we will appoint a qualifying in-region representative before offering the Platform to individuals in those territories, and will publish its contact details here.`,
      },
    ],
  },
  {
    number: '13',
    title: 'Cookies, Tracking Technologies, and Messaging',
    id: 'cookies',
    blocks: [
      { type: 'h3', text: '13.1 Cookies on echo1labs.com and the Platform' },
      {
        type: 'table',
        head: ['Cookie Type', 'Purpose'],
        rows: [
          ['Strictly necessary', 'Authentication, session management, security, and remembering your cookie choice. Cannot be disabled without breaking the service.'],
          ['Functional / preference', 'Remembering user preferences, language, and interface settings.'],
          ['Analytics (consent-gated)', 'Google Analytics, loaded through Google Tag Manager, to understand how echo1labs.com is used. Set only after you accept.'],
          ['Advertising (consent-gated)', 'Google Ads, loaded through Google Tag Manager, to measure and personalize our advertising. Set only after you accept.'],
          ['Visitor identification (on unless you opt out)', 'Apollo website visitor tracker, on every page of echo1labs.com, to identify the companies and, where possible, the people who visit (Section 2.7). Does not load after you decline or when your browser sends Global Privacy Control.'],
        ],
      },
      {
        type: 'p',
        text: `When you first visit echo1labs.com, a banner lets you accept or decline analytics and advertising cookies; until you choose, analytics and advertising storage stay off. The Apollo visitor tracker runs from your first page unless you decline, and a decline stops it from the next page you load. You can change your choice at any time by clearing this site's cookies in your browser, which brings the banner back; until you decline again, the Apollo tracker runs. If your browser sends a Global Privacy Control signal, we treat it as a decline, do not load the Apollo tracker, and do not show the banner. Apart from Google and Apollo, we do not add tracking or social-media advertising trackers to this site. The blog page loads Soro's blog feed script, which is covered by Soro's own privacy policy. The Platform itself uses only strictly necessary and functional cookies.`,
      },
      { type: 'h3', text: '13.2 Messaging Consent' },
      {
        type: 'p',
        text: 'We only send marketing SMS messages or place marketing calls where you have given prior express written consent, and standard message and data rates may apply. Every marketing message includes opt-out instructions. You can opt out at any time by any reasonable method, including replying STOP to any message, emailing us, or asking us directly, and we honor opt-out requests across all channels within 10 business days.',
      },
    ],
  },
  {
    number: '14',
    title: `Children's Privacy`,
    id: 'children',
    blocks: [
      {
        type: 'p',
        text: `The Platform is designed for business use by adults and is not directed to individuals under 18. We do not knowingly collect personal information from children. If you believe a child has provided us information, contact ${PRIVACY_EMAIL} and we will delete it promptly.`,
      },
    ],
  },
  {
    number: '15',
    title: 'Third-Party Websites and Services',
    id: 'third-party',
    blocks: [
      {
        type: 'p',
        text: `The Platform may link to or integrate with third-party services, including accounting, messaging, CRM, and data platforms. This Policy does not apply to third-party services. We encourage you to review their privacy policies independently. ${E} is not responsible for the privacy practices of third-party services.`,
      },
    ],
  },
  {
    number: '16',
    title: 'Changes to This Policy',
    id: 'changes',
    blocks: [
      {
        type: 'p',
        text: 'We may update this Policy to reflect changes in our practices, Platform features, or applicable law. When we make material changes, we will update the Effective Date, provide in-Platform notification to Customers, and, where required, seek affirmative consent. Continued use of the Platform after the Effective Date constitutes acceptance.',
      },
    ],
  },
  {
    number: '17',
    title: 'Contact and Data Rights Requests',
    id: 'contact',
    blocks: [
      {
        type: 'table',
        head: ['Channel', 'Detail'],
        rows: [
          ['Privacy inquiries and data-rights requests', PRIVACY_EMAIL],
          ['Legal Counsel (legal notices)', LEGAL_EMAIL],
          ['EEA / UK inquiries', PRIVACY_EMAIL],
          ['Mailing address', `${LEGAL_ENTITY}, ${POSTAL_ADDRESS}`],
        ],
      },
    ],
  },
];

// Production gate: refuse to build a non-draft page while the date is unset.
if (!PRIVACY_IS_DRAFT && EFFECTIVE_DATE === 'CONFIRM') {
  throw new Error('privacy-policy: PRIVACY_IS_DRAFT is false but EFFECTIVE_DATE is unset.');
}
