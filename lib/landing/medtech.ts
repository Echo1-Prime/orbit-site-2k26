import type { UseCaseCopy } from './types';

/*
  Life sciences and MedTech use case (Brandon, 2026-12-01; clinic added 2026-12-08). The demo is the MedTech 3D page from
  Echo1-Prime/e1-event-booths, deployed to the Vercel project med-tech-demo: a fictional device company, the surgery center
  it supplies and a clinic, with Demo data and fictional patients only. No client, person or result is real. The location
  lines below are copied from medtech/locations.json in that repo; change them there first. Device wording: no off-label
  answers; complaints route to the client's quality team. Readiness wording follows Decision recTWHds99PBoO2kc
  (audit-ready and mapped to controls, never "compliant").
*/
const DEMO_URL = 'https://med-tech-demo.vercel.app/medtech/';

export const medtechCopy: UseCaseCopy = {
  slug: 'medtech',
  seoTitle: 'Medical device and clinic operations with Agent Orbit',
  seoDesc:
    'Physician questions answered from signed documents, reorders drafted, account health and complaint routing for a device company, plus patient check-in, admission, records release and billing for a clinic. Demo data, fictional company and patients.',

  eyebrow: 'Use case · Life sciences and MedTech',
  headline: 'Medical device and clinic operations',
  intro:
    'A device company, the surgery center it supplies and a clinic where patients are seen. Pick a location to see how it runs today and with Agent Orbit.',
  beats: [
    'Answers come from documents your team signed off.',
    'Complaints go straight to Quality.',
    'Records and claims leave only after a person checks them.',
  ],

  embedUrl: DEMO_URL,
  embedTitle: 'Medical device and clinic operations demo in 3D: nine locations, today and with Agent Orbit',
  embedFallback: 'Open the demo in its own tab',
  note: 'Fictional company, patients and numbers. Demo data. Not medical, legal or billing advice. Patient information is handled only after your agreements and controls are in place; the system is audit-ready and mapped to HIPAA controls.',

  locationsHeadline: 'Nine locations, today and with Agent Orbit',
  todayLabel: 'Today',
  orbitLabel: 'With Agent Orbit',
  locations: [
    {
      id: 'cases',
      title: 'Surgery center',
      what: 'Cases are performed here with the company\'s devices.',
      today: 'The rep checks each case by phone and writes down what was used.',
      orbit: 'Each case on the schedule has its kit on the shelf, and what was used is logged once.',
      risk: {
        title: 'Kits tracked by phone',
        text: 'The rep calls ahead for each case, carries the kit over and writes down what was used. The sheet reaches the office days later, and the reorder waits for it.',
      },
      covered: {
        title: 'Ready before the case',
        text: 'Each case on the schedule is matched to a kit on the shelf. After the case, what was used is logged once, and a person reviews the reorder before it goes.',
      },
    },
    {
      id: 'physician-questions',
      title: 'Physician questions',
      what: 'A surgeon texts at night about a kit.',
      today: 'The question waits for the one rep who knows the answer.',
      orbit: 'A draft quotes the instructions for use, and a person signs off before it goes.',
      risk: {
        title: 'Answers from memory',
        text: 'Reps answer from memory, and two reps can give two different answers. Nobody can show later what was said or where it came from.',
      },
      covered: {
        title: 'Answers from the signed library',
        text: 'Agents answer only from documents your team signed off. Questions about other uses go to your clinical team. Every reply is logged with its source.',
      },
    },
    {
      id: 'reorders',
      title: 'Warehouse and reorders',
      what: 'A clinic needs twenty kits by Tuesday.',
      today: 'An email sits in a shared inbox until someone keys the order.',
      orbit: 'The order is drafted at contract price, and a person signs off.',
      risk: {
        title: 'Orders keyed by hand',
        text: 'Someone retypes the order, looks up the contract price and checks stock and lot dates in three places. A wrong price or a short-dated lot reaches the clinic before anyone notices.',
      },
      covered: {
        title: 'Drafted, checked, signed off',
        text: 'The draft carries the contract price, stock on hand and lot dates. A person signs off with one click, and the clinic gets a confirmation.',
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
        text: 'Order patterns are checked every week. Declining and quiet accounts get a check-in drafted, and the rep decides whether to send it.',
      },
    },
    {
      id: 'quality',
      title: 'Complaints and Quality',
      what: 'During a reorder call, a caller mentions a cracked tube.',
      today: 'The comment gets buried in the order, or reaches Quality days later.',
      orbit: 'Selling pauses, details are captured and Quality is told at once.',
      risk: {
        title: 'A comment that never reaches Quality',
        text: 'Device makers have firm reporting clocks once anyone at the company hears about a possible problem. A remark buried in a sales call can start that clock without the quality team knowing.',
      },
      covered: {
        title: 'Routed with the time it was heard',
        text: 'The agent stops the sale, captures the product, lot and contact, and records the moment it heard the report. Quality decides what happens next; the agent never closes a complaint.',
      },
    },
    {
      id: 'checkin',
      title: 'Patient check-in',
      what: 'A patient arrives at the clinic front desk.',
      today: 'ID and insurance card are photocopied, and the same details are written again on a clipboard.',
      orbit: 'ID and insurance card are read once and matched to the chart the clinic already has, and the desk confirms.',
      risk: {
        title: 'The same patient, typed twice',
        text: 'The desk photocopies the card, the patient fills in a clipboard, and someone keys it all in later. A spelling slip opens a second chart for the same person.',
      },
      covered: {
        title: 'Recognized from the chart on file',
        text: 'Name, date of birth and the insurance card are read once and matched to the existing chart. When two charts look alike, the desk decides. No face scans, no guessing.',
      },
    },
    {
      id: 'admission',
      title: 'Admission',
      what: 'The patient is ready to be seen.',
      today: 'The nurse re-keys the clipboard, and coverage is checked after the visit.',
      orbit: 'Intake forms arrive prefilled, coverage is checked before the visit, and consent is signed once.',
      risk: {
        title: 'Forms filled twice, coverage checked late',
        text: 'The nurse copies the clipboard into the chart, and nobody checks the plan until the claim comes back. Consent forms are hunted down on paper.',
      },
      covered: {
        title: 'Prefilled, checked, signed',
        text: 'The intake packet is drafted from the chart. Coverage is checked with the plan before the visit, and billing is told what the plan expects. The nurse reviews it, and consent is signed once.',
      },
    },
    {
      id: 'release',
      title: 'Records release',
      what: 'Another doctor asks for a patient’s records.',
      today: 'The request waits in a tray while a clerk checks the signature by hand.',
      orbit: 'The request is matched to the signed release on file, only the allowed pages are drafted, and a person sends them.',
      risk: {
        title: 'A request in a tray',
        text: 'Requests come by fax and email. A clerk checks for a signed form by hand, copies the chart and sends it, and nobody can say later what went where.',
      },
      covered: {
        title: 'Only what the patient signed for',
        text: 'The request is matched to the patient’s signed authorization and its limits. Only those pages are drafted. A person checks and sends them, and the release is logged with time and person.',
      },
    },
    {
      id: 'billing',
      title: 'Billing',
      what: 'The visit is done, and it has to be paid for.',
      today: 'Codes are keyed by hand, a claim comes back weeks later, and self-pay statements go out late.',
      orbit: 'A claim is drafted from the visit note and checked against the plan, or a self-pay estimate goes to the patient, after billing signs off.',
      risk: {
        title: 'Keyed by hand, found out later',
        text: 'Codes and plan details are typed from the chart. A missing detail sends the claim back weeks later, and self-pay patients get a statement they did not expect.',
      },
      covered: {
        title: 'Checked before it goes',
        text: 'For insured patients, the claim is drafted from the visit note and checked against the plan’s rules. For self-pay patients, a plain estimate and statement are drafted. Billing staff reviews each one before it goes.',
      },
    },
  ],

  closing: 'Supervised by you.',
  signupLabel: 'Contact Sales',
  signupUrl: '/contact?src=use-case-medtech',
  bookLabel: 'Open the full demo',
  bookUrl: DEMO_URL,
};
