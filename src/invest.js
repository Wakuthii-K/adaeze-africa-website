// Content for the Invest in us page (/invest).
// Values marked TODO need the client's real figures. Empty values render as a labelled
// placeholder (metrics) or are hidden (amounts, brief, FAQ), so nothing invented goes live.

// Investor brief / pitch deck. Put the PDF in public/docs/ and set the path,
// e.g. '/docs/adaeze-investor-brief.pdf'. While empty, the download button is hidden.
export const INVESTOR_BRIEF = '';

// Impact and traction figures. TODO: client to supply `value` for each (e.g. '1,200+').
// `label` explains the figure; keep it short.
export const METRICS = [
  { value: '', label: 'Pastoralist households reached' },
  { value: '', label: 'Litres of camel milk traded per month' },
  { value: '', label: 'Animals treated by mobile vet clinics' },
  { value: '', label: 'Share of women and youth in our supply chain' },
  { value: '3', label: 'Counties served: Marsabit, Samburu, Isiolo' },
  { value: '7', label: 'Camel milk products trialled' },
];

// What capital is used for. Drafted from the home page value chains (Lifi Coco left out on purpose). TODO: client to confirm.
export const USE_OF_FUNDS = [
  { title: 'Camel milk collection and processing', body: 'Cooling, collection and processing capacity so camel owners can sell milk year round, and the products from our trials can reach market.' },
  { title: 'Livestock meats aggregation', body: 'Linking herders to feedlots and off-takers for beef, goat and sheep, with fair and predictable prices.' },
  { title: 'Mobile veterinary services', body: 'Scaling the mobile clinics run with VetinWild across Marsabit, Samburu and Isiolo, keeping herds healthy and productive.' },
];

// Ways to invest. TODO: client to confirm names, minimums and how each route works.
// `minimum` is hidden while empty.
export const TIERS = [
  {
    name: 'Impact investor',
    tagline: 'For individuals and smaller funds',
    body: 'Back the growth of our value chains alongside other mission-aligned investors. We will share the current terms, structure and reporting schedule on request.',
    minimum: '',
    cta: 'Register interest',
    type: 'Impact investor',
  },
  {
    name: 'Strategic investor',
    tagline: 'For funds, family offices and corporates',
    body: 'Take a larger position in Adaeze Africa Group and work closely with the leadership team as we scale across Northern Kenya.',
    minimum: '',
    cta: 'Start a conversation',
    type: 'Strategic investor',
  },
  {
    name: 'Development partner',
    tagline: 'For development agencies, foundations and NGOs',
    body: 'Co-fund programmes, blended finance and technical assistance that de-risk new value chains before they become commercial.',
    minimum: '',
    cta: 'Partner with us',
    type: 'Development partner',
  },
];

// Milestones. Add `date` (e.g. '2025') when known; it is hidden while empty.
export const MILESTONES = [
  { date: '', title: 'Seven camel milk products trialled', body: 'Cottage cheese, fermented milk, halloumi, sweetened condensed camel milk, condensed whey, soap and lotion.' },
  { date: '', title: 'Mobile vet clinics with VetinWild', body: 'Veterinary services for pastoralists across Marsabit, Samburu and Isiolo.' },
];

// Frequently asked questions. TODO: client to write answers. Each entry: { q, a }.
// The FAQ section is hidden while this list is empty.
export const FAQ = [];
