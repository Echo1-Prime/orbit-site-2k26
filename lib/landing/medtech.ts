import type { UseCaseCopy } from './types';

/*
  Life sciences and MedTech use case (Brandon, 2026-12-01). The demo is a static page served from this site at
  public/demos/medtech/index.html: a fictional device maker (Larkspur Medical) with sample data only. No client,
  person or result is real. Every line here was written for this page, for Josh's review. Device wording follows the
  medtech-device-communications-guardrails skill: cleared, never approved; no off-label answers; complaints route to
  the client's quality team. Compliance wording follows Decision recTWHds99PBoO2kc (audit-ready, never compliant).
*/
export const medtechCopy: UseCaseCopy = {
  slug: 'medtech',
  seoTitle: 'Medical device operations with Agent Orbit',
  seoDesc:
    'Physician questions answered from approved documents, reorders drafted for approval, account health and complaint routing for a medical device company. Demo data, fictional company.',

  eyebrow: 'Use case · Life sciences and MedTech',
  headline: 'Medical device operations',
  intro:
    'A device maker with a large physician network and a small team. Approve a draft, send a message down the support route, or draft a check-in for an account that went quiet.',
  beats: [
    'Answers come from your approved documents.',
    'Complaints go straight to Quality.',
    'Nothing reaches a physician unapproved.',
  ],

  embedUrl: '/demos/medtech/index.html',
  embedTitle: 'Medical device operations demo: approval queue, support route and account health',
  embedFallback: 'Open the demo in its own tab',
  note: 'Fictional company, people and numbers. Demo data. Not medical, legal or regulatory advice.',

  locationsHeadline: 'Four desks, today and with Agent Orbit',
  todayLabel: 'Today',
  orbitLabel: 'With Agent Orbit',
  locations: [
    {
      id: 'physician-questions',
      title: 'Physician questions',
      what: 'A surgeon texts at 7 pm about a kit.',
      today: 'The question waits for the one rep who knows the answer.',
      orbit: 'A draft quotes the IFU page; the rep approves it.',
      risk: {
        title: 'Answers from memory',
        text: 'Reps answer from memory, and two reps can give two different answers. One stray sentence about an unapproved use is a regulatory problem, and nobody can show later what was said or where it came from.',
      },
      covered: {
        title: 'Answers from the approved library',
        text: 'Agents answer only from documents your regulatory lead signed. Questions about other uses get a fixed handoff to your clinical team. Every reply is logged with its source.',
      },
    },
    {
      id: 'reorders',
      title: 'Reorders',
      what: 'A clinic needs twenty kits by Tuesday.',
      today: 'An email sits in a shared inbox until someone keys the order.',
      orbit: 'The order is drafted at contract price; customer service approves.',
      risk: {
        title: 'Orders keyed by hand',
        text: 'Someone retypes the order, looks up the contract price and checks stock and lot dates in three places. A wrong price or a short-dated lot reaches the clinic before anyone notices.',
      },
      covered: {
        title: 'Drafted, checked, approved',
        text: 'The draft carries the contract price, stock on hand and lot dates. A person approves it with one click, and the clinic gets a confirmation.',
      },
    },
    {
      id: 'accounts',
      title: 'Account health',
      what: 'A clinic that ordered fourteen kits a month now orders six.',
      today: 'Nobody notices until the quarterly review.',
      orbit: 'The drop is flagged and a friendly check-in is drafted for the rep.',
      risk: {
        title: 'Slow declines go unseen',
        text: 'Physicians who bought the equipment but stopped ordering kits rarely say why. By the time a report shows it, the account has gone quiet for months.',
      },
      covered: {
        title: 'Every account watched',
        text: 'Order patterns are checked every week. Declining and dormant accounts get a check-in drafted, and the rep decides whether to send it.',
      },
    },
    {
      id: 'quality',
      title: 'Complaints and quality',
      what: 'During a reorder call, a caller mentions a cracked tube.',
      today: 'The comment gets lost in the order, or reaches Quality days later.',
      orbit: 'Selling pauses, details are captured and Quality is alerted at once.',
      risk: {
        title: 'A comment that never reaches Quality',
        text: 'Device makers have firm reporting deadlines once anyone at the company hears about a possible problem. A remark buried in a sales call can start that clock without the quality team knowing.',
      },
      covered: {
        title: 'Routed with the time it was heard',
        text: 'The agent stops the sale, captures the product, lot and contact, and records the moment it heard the report. Quality decides what happens next; the agent never closes a complaint.',
      },
    },
  ],

  closing: 'Supervised by you.',
  signupLabel: 'Contact Sales',
  signupUrl: '/contact?src=use-case-medtech',
  bookLabel: 'Open the full demo',
  bookUrl: '/demos/medtech/index.html',
};
