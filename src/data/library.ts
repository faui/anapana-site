// The /x document library: groups, order and one-line descriptions.
// To add a document: export it (scripts/export-docs.mjs, see CLAUDE.md "Shared documents"),
// then add one line to `library` below with its export key. Sizes, files and dates come from
// the generated shared-docs.json; the search index (scripts/search-index.mjs) picks it up on build.
// An item with `href` instead of an exported copy links straight to that address.

export const groups = [
  { id: 'start', name: 'Start here' },
  { id: 'strategy', name: 'Strategy and plan' },
  { id: 'money', name: 'Money' },
  { id: 'brand', name: 'Brand and website' },
  { id: 'product', name: 'Product and app' },
  { id: 'legal', name: 'Legal and operations' },
  { id: 'research', name: 'Research' },
] as const;

export type GroupId = (typeof groups)[number]['id'];
export type Item = { key: string; group: GroupId; title: string; desc: string; href?: string; claude?: string };

export const library: Item[] = [
  { key: 'business-idea', group: 'start', title: 'Business idea page', desc: 'The idea in one visual page, to share with family.' },
  { key: 'investor-deck', group: 'start', title: 'Investor deck', desc: 'The pitch in 21 slides, with the elevator version up front.' },
  { key: 'business-plan', group: 'strategy', title: 'Business plan', desc: 'The full case: market, segments, operations, risks and the roadmap.' },
  { key: 'roadmap', group: 'strategy', title: 'Launch roadmap and checklist', desc: 'Dated tasks, owners and gates from now to launch on 6 October 2028.' },
  { key: 'financial-model', group: 'money', title: 'Financial model', desc: 'Volumes, prices, costs, tax and cash flow, with an Excel file that keeps every formula.' },
  { key: 'model-walkthrough', group: 'money', title: 'Financial model walkthrough', desc: 'How the model fits together, in plain words, with a calculator.' },
  { key: 'brand-kit', group: 'brand', title: 'Brand kit', desc: 'Name, type, colour, voice and the rules for using them.' },
  { key: 'website-spec', group: 'brand', title: 'Website specification', desc: 'What the site must do, page by page.' },
  { key: 'website', group: 'brand', title: 'The website', desc: 'The latest build of this site.', href: '/', claude: 'https://claude.ai/artifact/CWtrgL273bWwTiZ62Ans6L' },
  { key: 'catalogue', group: 'product', title: 'Product catalogue', desc: 'Seven base lines, à la carte menus, passes and prices.' },
  { key: 'app-spec', group: 'product', title: 'App specification', desc: 'Accounts, trips, sharing, giving circles and the build plan.' },
  { key: 'counsel-questions', group: 'legal', title: 'Questions for the lawyer and accountant', desc: 'What we need answered before the company is formed: answers due 31 March 2027.' },
  { key: 'friction-permissions', group: 'research', title: 'Friction dossier 1: permission to operate, monsoon rules, safety and insurance', desc: 'What could stop or slow the launch: OCI rules, registration, monsoon closures, forts, insurance, rescue.' },
  { key: 'friction-market', group: 'research', title: 'Friction dossier 2: demand, competition, partner supply and the name', desc: 'Prices against real competitors, the two luxury incumbents, partner-lodge gaps, demand signals and the name.' },
  { key: 'name-memo', group: 'research', title: 'Decision memo on the name', desc: 'An independent view on keeping or changing the old working name, with the cheap tests and fallback names. Kept as written; the founder chose Bhuma on 14 Dec 2026.' },
  { key: 'sahyadri-revaluation', group: 'research', title: 'Sahyadri re-evaluation after research round 1', desc: 'Round 1 findings applied: the region re-scored and held, the catalogue re-cut, a season plan, climbing as one add-on.' },
  { key: 'positioning-review', group: 'research', title: 'Positioning review: practice at the centre', desc: 'Practice at the centre, quiet comfort, the halo of the free centres, and ten verdicts on the founder note of 14 December.' },
  { key: 'catalogue-scoring', group: 'research', title: 'Catalogue scoring and the expansion ladder', desc: 'All 81 catalogue elements scored, a staged ladder with unlock thresholds, and the v3.5 model it produces.' },
  { key: 'name-shortlist', group: 'research', title: 'Name shortlist: Sanskrit candidates', desc: 'Thirty-five Sanskrit candidates cut to eight, checked, with the top three. The first, Bhuma, became the name on 14 Dec 2026.' },
  { key: 'venture-review', group: 'research', title: 'Independent venture review', desc: 'Is it a good venture? A candid verdict with the numbers, the kill criteria and nine recommendations.' },
  { key: 'geography-scorecard', group: 'research', title: 'Geography scorecard', desc: 'How fourteen regions were weighed, and why the Sahyadris won.' },
];
