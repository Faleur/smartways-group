export interface SupplyCategory {
  id: string;
  code: string;
  title: string;
  scope: string;
  ctaLabel: string;
  image: string;
  highlights: string[];
  typicalApplications: string;
}

export interface ExecutionStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface IndustrySector {
  id: string;
  title: string;
  homeSummary: string;
  valueProposition: string;
  ctaLabel: string;
  ctaPath: string;
  focusAreas: string[];
  operationalNeeds: string[];
}

export interface CapabilityUnit {
  id: string;
  name: string;
  role: string;
  tagline: string;
  homeSummary: string;
  fullDescription: string;
  deliverables: string[];
  governanceNote?: string;
  image: string;
}

export interface MiningPlatform {
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export interface MiningEntrySolution {
  title: string;
  firstEngagement: string;
  pathToScale: string;
}

export interface SourcingHub {
  id: string;
  name: string;
  region: string;
  role: string;
  type: 'execution' | 'desk' | 'hub';
  coordinates: { x: number; y: number };
}

export interface SupplyModel {
  title: string;
  bestUsedWhen: string;
  contribution: string;
}

export const SUPPLY_CATEGORIES: SupplyCategory[] = [
  {
    id: 'pumps-water',
    code: 'CAT-01',
    title: 'Pumps & Water',
    scope: 'Dewatering, transfer, slurry and process pumps; controls and spares.',
    ctaLabel: 'Explore',
    image: '/images/cat-pumps-valves.jpg',
    highlights: ['Submersible & surface dewatering', 'Slurry & chemical transfer pumps', 'Pump controls, seals & wet-end spares'],
    typicalApplications: 'Pit dewatering, process water transfer, booster stations, camp water supply.',
  },
  {
    id: 'valves-pipes-hoses',
    code: 'CAT-02',
    title: 'Valves, Pipes & Hoses',
    scope: 'Valves, HDPE, fittings, couplings, discharge and hydraulic hose.',
    ctaLabel: 'Explore',
    image: '/images/cat-pumps-valves.jpg',
    highlights: ['Knife-gate, butterfly, ball & check valves', 'HDPE pipework, flanges & mechanical couplings', 'Lay-flat discharge & high-pressure hydraulic hose'],
    typicalApplications: 'Slurry lines, dewatering headers, plant piping tie-ins, mobile equipment hydraulics.',
  },
  {
    id: 'mro-rotating',
    code: 'CAT-03',
    title: 'MRO & Rotating Equipment',
    scope: 'Bearings, seals, couplings, belts, chains, gearboxes and spares.',
    ctaLabel: 'Explore',
    image: '/images/hero-industrial.jpg',
    highlights: ['Industrial bearings & housings', 'V-belts, drive chains & shaft couplings', 'Mechanical seals, gearboxes & drive spares'],
    typicalApplications: 'Conveyors, crushers, mills, fans, processing lines and planned shutdown MRO.',
  },
  {
    id: 'electrical-power',
    code: 'CAT-04',
    title: 'Electrical & Power',
    scope: 'Motors, drives, cables, distribution, UPS, industrial lighting and controls.',
    ctaLabel: 'Explore',
    image: '/images/cat-electrical-energy.jpg',
    highlights: ['LV/MV motors, VFDs & soft starters', 'Armoured power & instrumentation cables', 'Switchgear, UPS, high-bay & flood lighting'],
    typicalApplications: 'Plant motor control, substation continuity, camp & perimeter illumination.',
  },
  {
    id: 'ppe-hse',
    code: 'CAT-05',
    title: 'PPE, HSE & Environmental',
    scope: 'Head-to-toe protection, LOTO, fire, gas, spill and environmental control.',
    ctaLabel: 'Explore',
    image: '/images/cat-ppe-lifting.jpg',
    highlights: ['Head-to-toe compliant PPE & workwear', 'Lockout/Tagout (LOTO) stations & padlocks', 'Fire suppression, gas detection & spill kits'],
    typicalApplications: 'Site mobilization, hazardous area compliance, environmental containment.',
  },
  {
    id: 'workshop-tools',
    code: 'CAT-06',
    title: 'Workshop & Tools',
    scope: 'Hand, torque and power tools, welding, abrasives and workshop consumables.',
    ctaLabel: 'Explore',
    image: '/images/cat-ppe-lifting.jpg',
    highlights: ['Calibrated torque & heavy-duty hand tools', 'Industrial welding machines & consumables', 'Cutting discs, abrasives & workshop benches'],
    typicalApplications: 'Mobile maintenance bays, fabrication shops, shutdown tool cribs.',
  },
  {
    id: 'lifting-handling',
    code: 'CAT-07',
    title: 'Lifting & Material Handling',
    scope: 'Slings, shackles, hoists, jacks, platforms and handling equipment.',
    ctaLabel: 'Explore',
    image: '/images/cat-ppe-lifting.jpg',
    highlights: ['Certified wire-rope & webbing slings', 'Chain blocks, lever hoists & shackles', 'Hydraulic jacks, pallet trucks & work platforms'],
    typicalApplications: 'Rigging operations, heavy component change-outs, warehouse handling.',
  },
  {
    id: 'fleet-tyres',
    code: 'CAT-08',
    title: 'Fleet, Tyres & Mobile Equipment',
    scope: 'Service kits, tyres, batteries and selected vehicle or equipment support items.',
    ctaLabel: 'Explore',
    image: '/images/logistics-execution.jpg',
    highlights: ['Light & heavy fleet service kits', 'Commercial, industrial & OTR tyres', 'Heavy-duty starting batteries & accessories'],
    typicalApplications: 'Site transport fleets, utility vehicles, support machinery uptime.',
  },
  {
    id: 'filtration-lubrication',
    code: 'CAT-09',
    title: 'Filtration & Lubrication',
    scope: 'Filters, breathers, oils, greases and fluid-transfer equipment.',
    ctaLabel: 'Explore',
    image: '/images/cat-pumps-valves.jpg',
    highlights: ['Air, fuel, oil & hydraulic filtration', 'Desiccant breathers & contamination control', 'Grease pumps, meters & fluid transfer reels'],
    typicalApplications: 'Preventive maintenance intervals, lube bays, hydraulic circuit protection.',
  },
  {
    id: 'industrial-site-supplies',
    code: 'CAT-10',
    title: 'Industrial & Site Supplies',
    scope: 'Fasteners, chemicals, storage, identification, janitorial and site essentials.',
    ctaLabel: 'Explore',
    image: '/images/logistics-execution.jpg',
    highlights: ['High-tensile fasteners & structural hardware', 'Storage racking, bins & site signage', 'Industrial cleaning, chemicals & camp essentials'],
    typicalApplications: 'Day-to-day warehouse replenishment, remote site operations, facility upkeep.',
  },
  {
    id: 'energy-solutions',
    code: 'CAT-11',
    title: 'Energy Solutions',
    scope: 'Solar, backup power, batteries, inverters and selected electrical infrastructure.',
    ctaLabel: 'Explore',
    image: '/images/cat-electrical-energy.jpg',
    highlights: ['Solar PV & hybrid inverter packages', 'Industrial battery storage & backup racks', 'Selected electrical balance-of-plant equipment'],
    typicalApplications: 'Off-grid telecom/site power, office & camp hybridisation, critical load backup.',
  },
  {
    id: 'specialist-sourcing',
    code: 'CAT-12',
    title: 'Specialist Sourcing',
    scope: 'Hard-to-source and multi-brand requirements coordinated through qualified sources.',
    ctaLabel: 'Send RFQ',
    image: '/images/hero-industrial.jpg',
    highlights: ['Multi-brand OEM & aftermarket consolidation', 'Obsolete or hard-to-find part verification', 'Cross-border documentation & export readiness'],
    typicalApplications: 'Urgent breakdowns, multi-line BOMs, custom technical procurement.',
  },
];

export const EXECUTION_MODEL: ExecutionStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    summary: 'Clarify the operational need, installed base, urgency and acceptance criteria.',
    detail: 'Structured intake of site context, operating conditions, duty requirements and required delivery window.',
  },
  {
    number: '02',
    title: 'QUALIFY',
    summary: 'Identify suitable manufacturers, distributors, workshops and technical partners.',
    detail: 'Supplier vetting via DRC execution team, Johannesburg desk and international sourcing channels.',
  },
  {
    number: '03',
    title: 'SPECIFY',
    summary: 'Align datasheets, quantities, standards, certificates and deviation rules.',
    detail: 'No unapproved substitutions: technical specifications and compliance documents verified prior to order.',
  },
  {
    number: '04',
    title: 'SOURCE',
    summary: 'Coordinate RFQs, lead times, commercial comparison and export readiness.',
    detail: 'Multi-route commercial evaluation across South Africa, Dubai, Turkiye, Europe and qualified Asian sources.',
  },
  {
    number: '05',
    title: 'DELIVER',
    summary: 'Coordinate consolidation, freight, import workflow, last mile and proof of delivery.',
    detail: 'End-to-end milestone visibility from supplier dispatch to site receiving and POD confirmation.',
  },
  {
    number: '06',
    title: 'SUPPORT',
    summary: 'Coordinate warranty follow-up, repair loops, replenishment and performance review.',
    detail: 'Transitioning spot orders into call-off contracts, critical spares and structured replenishment.',
  },
];

export const SUPPLY_MODELS: SupplyModel[] = [
  {
    title: 'Back-to-back supply',
    bestUsedWhen: 'Non-recurring or specification-heavy requirements.',
    contribution: 'Qualified source, controlled documentation and logistics coordination.',
  },
  {
    title: 'Framework / call-off',
    bestUsedWhen: 'Repeat demand with agreed pricing and lead times.',
    contribution: 'Catalogue governance and release-order tracking.',
  },
  {
    title: 'Critical-spares programme',
    bestUsedWhen: 'Low-volume items with high downtime consequence.',
    contribution: 'Criticality review, min/max logic and replenishment.',
  },
  {
    title: 'Kitting',
    bestUsedWhen: 'Maintenance intervals, shutdowns or mobilisation packs.',
    contribution: 'BOM clean-up, assembly, labelling and completeness checks.',
  },
  {
    title: 'Managed inventory',
    bestUsedWhen: 'Stable consumption with reliable data.',
    contribution: 'Replenishment model subject to financing and agreed controls.',
  },
  {
    title: 'Repair loop',
    bestUsedWhen: 'Repairable components with an economic overhaul case.',
    contribution: 'Removal-to-return traceability through qualified workshops.',
  },
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: 'mining',
    title: 'Mining',
    homeSummary: 'Integrated mining supply, MRO, dewatering, plant support, workshop, HSE, power and critical spares.',
    valueProposition: 'Keep production moving through qualified supply, MRO, water management, power, HSE, workshop and site-support solutions.',
    ctaLabel: 'Mining Solutions',
    ctaPath: '/mining-solutions',
    focusAreas: ['Water Management & Dewatering', 'Plant & Process MRO', 'Mobile Equipment & Workshop', 'HSE, Power & Lab Support'],
    operationalNeeds: ['Duty-point pump & valve matching', 'Consolidated multi-brand MRO baskets', 'Strict HSE & export documentation'],
  },
  {
    id: 'energy-oil-gas',
    title: 'Energy & Oil and Gas',
    homeSummary: 'PPE/HSE, industrial supply, electrical, power, logistics and selected technical support.',
    valueProposition: 'Support safe and reliable operations with compliant PPE/HSE, industrial supply, electrical, logistics and site support.',
    ctaLabel: 'Explore Energy & Oil and Gas',
    ctaPath: '/request-a-quote?industry=Energy+%26+Oil+and+Gas',
    focusAreas: ['Compliant PPE, Gas & Fire Safety', 'Hazardous-Area Electrical & Lighting', 'Valves, Piping & Fluid Transfer', 'Coordinated Corridor Logistics'],
    operationalNeeds: ['Traceable safety & material certificates', 'Reliable last-mile delivery to remote sites', 'Backup power & electrical continuity'],
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industry',
    homeSummary: 'MRO, maintenance inputs, tools, material handling, electrical and operational consumables.',
    valueProposition: 'Improve maintenance continuity through MRO, tools, electrical, material handling, consumables and selected technical support.',
    ctaLabel: 'Explore Industrial Solutions',
    ctaPath: '/request-a-quote?industry=Manufacturing+%26+Industry',
    focusAreas: ['Bearings, Belts, Seals & Drives', 'Filtration, Lubrication & Maintenance', 'Workshop Tools & Lifting Gear', 'Planned Shutdown Kitting'],
    operationalNeeds: ['Consolidating fragmented tail-end spend', 'Reducing wrong-part downtime', 'Predictable call-off replenishment'],
  },
  {
    id: 'fmcg-distribution',
    title: 'FMCG & Distribution',
    homeSummary: 'Procurement, distribution, logistics, field execution and commercial activation.',
    valueProposition: 'Combine procurement, logistics, distribution, field teams and commercial execution across multi-site networks.',
    ctaLabel: 'Explore FMCG Solutions',
    ctaPath: '/request-a-quote?industry=FMCG+%26+Distribution',
    focusAreas: ['Multi-Site Distribution & Last Mile', 'Material Handling & Warehouse Equipment', 'Retail Fit-Out & Branding Integration', 'Field Activation & Digital Reporting'],
    operationalNeeds: ['Coordinated nationwide execution in DRC', 'Visibility across multi-point deliveries', 'Integrated supply plus field activation'],
  },
  {
    id: 'telecommunications',
    title: 'Telecommunications',
    homeSummary: 'Site materials, power, fit-out, logistics, maintenance and field support.',
    valueProposition: 'Support site deployment and continuity through power, technical supplies, logistics, fit-out and field execution.',
    ctaLabel: 'Explore Telecom Solutions',
    ctaPath: '/request-a-quote?industry=Telecommunications',
    focusAreas: ['Solar, Hybrid, Inverter & Battery Backup', 'Tower & Technical Site Materials', 'Point-of-Sale & Office Fit-Out', 'Field Maintenance & Asset Visibility'],
    operationalNeeds: ['Rapid multi-site rollouts', 'Energy continuity for off-grid nodes', 'Documented field execution'],
  },
  {
    id: 'construction-infrastructure',
    title: 'Construction & Infrastructure',
    homeSummary: 'Equipment, materials, fit-out, technical works, site supply and project logistics.',
    valueProposition: 'Coordinate project supply, equipment, fit-out, technical works, logistics and local site execution.',
    ctaLabel: 'Explore Project Solutions',
    ctaPath: '/request-a-quote?industry=Construction+%26+Infrastructure',
    focusAreas: ['Project Materials & Site Equipment', 'Fit-Out, Civil & Technical Works', 'Dewatering, Lifting & PPE Compliance', 'Project Freight & Consolidation'],
    operationalNeeds: ['BOM-based mobilisation packs', 'Coordinated import & site delivery', 'Partner-led technical works control'],
  },
];

export const CAPABILITIES: CapabilityUnit[] = [
  {
    id: 'smartserve',
    image: '/images/cat-ppe-lifting.jpg',
    name: 'SmartServe',
    role: 'Capability',
    tagline: 'Industrial Supply, MRO, PPE/HSE & Site Support',
    homeSummary: 'Industrial supply, MRO, PPE/HSE, operational consumables and selected site services.',
    fullDescription:
      'SmartServe is the primary industrial supply capability of SmartWays Group, supporting clients with compliant PPE/HSE, MRO, tools, consumables, equipment and selected site-support requirements. Sourcing is coordinated regionally and internationally according to specification, cost, lead time and delivery risk.',
    deliverables: [
      'Multi-brand MRO, rotating spares and workshop supplies',
      'Compliant PPE, LOTO, spill control and HSE equipment',
      'Kitting, BOM clean-up and scheduled site replenishment',
    ],
  },
  {
    id: 'smartlogistics',
    image: '/images/logistics-execution.jpg',
    name: 'SmartLogistics',
    role: 'Capability',
    tagline: 'Procurement Coordination, Logistics & Distribution',
    homeSummary: 'Sourcing coordination, freight, consolidation, import support, distribution and last-mile execution.',
    fullDescription:
      'SmartLogistics coordinates the movement behind the supply chain: supplier follow-up, consolidation, freight, import workflow, multi-site distribution, last-mile delivery and proof of delivery. The objective is simple: keep the order visible from source to point of use.',
    deliverables: [
      'Origin expediting, export readiness and freight consolidation',
      'Import documentation coordination and corridor tracking',
      'Multi-site DRC distribution, last-mile and POD verification',
    ],
  },
  {
    id: 'smartconstruct',
    image: '/images/hero-industrial.jpg',
    name: 'SmartConstruct',
    role: 'Capability',
    tagline: 'Fit-out, Technical Works, Construction & Maintenance',
    homeSummary: 'Office and retail fit-out, technical works, construction, rehabilitation and maintenance.',
    fullDescription:
      'SmartConstruct supports office, retail, industrial and project environments with fit-out, branding integration, selected civil and technical works, rehabilitation and planned or corrective maintenance. Execution combines internal project control with qualified subcontractors and documented quality follow-up.',
    deliverables: [
      'Commercial, office and retail fit-out & branding integration',
      'Selected civil, structural and technical works',
      'Planned and corrective facility maintenance programmes',
    ],
    governanceNote: 'Executed through internal project control and qualified specialist subcontractors.',
  },
  {
    id: 'smartenergy',
    image: '/images/cat-electrical-energy.jpg',
    name: 'SmartEnergy',
    role: 'Capability',
    tagline: 'Power, Electrical & Renewable Energy Solutions',
    homeSummary: 'Power, electrical and renewable-energy equipment, deployment and partner-led technical solutions.',
    fullDescription:
      'SmartEnergy supports power continuity and energy-transition requirements through electrical equipment, industrial lighting, batteries, UPS and inverter solutions, solar and hybrid equipment, and partner-led deployment for defined technical scopes. Technical design and regulated works remain subject to qualified specialist validation.',
    deliverables: [
      'Industrial motors, drives, switchgear, cables and lighting',
      'UPS, industrial battery banks, inverters and solar/hybrid kits',
      'Partner-led installation and technical commissioning support',
    ],
    governanceNote: 'Technical design and regulated electrical works remain subject to qualified specialist validation.',
  },
  {
    id: 'digitalway',
    image: '/images/digitalway.svg',
    name: 'DigitalWay',
    role: 'Capability',
    tagline: 'Digital, Field Activation & Operational Enablement',
    homeSummary: 'Digital platforms, field activation, reporting, asset and workflow enablement.',
    fullDescription:
      'DigitalWay helps organizations improve visibility and execution through digital platforms, content, field activation, reporting, data and workflow enablement. Within SmartWays Group, DigitalWay also strengthens operational transparency through dashboards, asset tracking and process digitalisation.',
    deliverables: [
      'Operational reporting dashboards and delivery tracking',
      'Field activation, retail audits and mobile data capture',
      'Asset visibility and procurement workflow enablement',
    ],
  },
];

export const MINING_PLATFORMS: MiningPlatform[] = [
  {
    number: '01',
    title: 'Water Management',
    summary: 'Dewatering, pumps, piping, valves, fluid transfer, monitoring and critical pump spares.',
    items: ['Dewatering & slurry pumps', 'HDPE piping, couplings & valves', 'Controls, seals & wet-end spares'],
  },
  {
    number: '02',
    title: 'Plant & Process',
    summary: 'Conveyors, rotating MRO, filtration, lubrication, wear components, instrumentation and process support.',
    items: ['Bearings, belts, chains & gearboxes', 'Process filtration & lubrication', 'Wear liners & process instrumentation'],
  },
  {
    number: '03',
    title: 'Mobile Equipment & Workshop',
    summary: 'Fleet service kits, hydraulics, tooling, lifting accessories and workshop consumables.',
    items: ['Service kits, filters & batteries', 'Hydraulic hose, fittings & torque tools', 'Rigging shackles, hoists & jacks'],
  },
  {
    number: '04',
    title: 'Power & Electrical',
    summary: 'Motors, drives, cables, distribution, controls, UPS, lighting and power-continuity items.',
    items: ['Motors, VFDs & switchgear', 'Armoured cable & distribution', 'UPS, solar/hybrid & high-mast lighting'],
  },
  {
    number: '05',
    title: 'HSE & Environmental',
    summary: 'PPE, LOTO, fire and gas safety, spill control, dust suppression and water protection.',
    items: ['Head-to-toe PPE & LOTO systems', 'Gas detection & fire suppression', 'Spill containment & dust control'],
  },
  {
    number: '06',
    title: 'Laboratory & Site Support',
    summary: 'Sampling, assay consumables, instruments, calibration support, gases and essential site supplies.',
    items: ['Sampling & assay consumables', 'Partner-led calibration coordination', 'Fasteners, storage & camp essentials'],
  },
];

export const MINING_ENTRY_SOLUTIONS: MiningEntrySolution[] = [
  {
    title: 'Mine Water Continuity',
    firstEngagement: 'One pump system, duty point or urgent water application.',
    pathToScale: 'Equipment + controls + spares, then replenishment framework.',
  },
  {
    title: 'Critical MRO Availability',
    firstEngagement: 'A first basket of 20-50 critical or hard-to-source SKUs.',
    pathToScale: 'Recurring multi-brand basket, call-off or critical-stock model.',
  },
  {
    title: 'HSE Site Readiness',
    firstEngagement: 'One department, work area, project team or risk category.',
    pathToScale: 'Standardised kits with scheduled replenishment.',
  },
];

export const SOURCING_HUBS: SourcingHub[] = [
  {
    id: 'drc',
    name: 'DRC Client Interface',
    region: 'Kinshasa HQ, Lubumbashi & Lualaba',
    role: 'Requirement capture, client coordination, compliance workflow, documentation, delivery follow-up and local execution.',
    type: 'execution',
    coordinates: { x: 52, y: 58 },
  },
  {
    id: 'jhb',
    name: 'Southern Africa Desk, Johannesburg',
    region: 'Johannesburg, South Africa',
    role: 'Supplier engagement, market verification, site visits, technical follow-up and logistics expediting.',
    type: 'desk',
    coordinates: { x: 56, y: 76 },
  },
  {
    id: 'sa',
    name: 'South Africa',
    region: 'Regional Industrial Base',
    role: 'Industrial products, OEM channels, engineering suppliers, PPE/HSE, MRO and regional logistics.',
    type: 'hub',
    coordinates: { x: 53, y: 80 },
  },
  {
    id: 'dubai',
    name: 'Dubai / Middle East',
    region: 'GCC Procurement Hub',
    role: 'Procurement hub, international consolidation and selected global-trade routes.',
    type: 'hub',
    coordinates: { x: 64, y: 42 },
  },
  {
    id: 'turkiye-europe',
    name: 'Turkiye & Europe',
    region: 'Mediterranean & European Supply',
    role: 'Selected manufacturers, specialist equipment and industrial sourcing.',
    type: 'hub',
    coordinates: { x: 51, y: 27 },
  },
  {
    id: 'asia',
    name: 'Asia',
    region: 'Qualified Asian Routes',
    role: 'Qualified sourcing for defined products subject to technical, quality and commercial validation.',
    type: 'hub',
    coordinates: { x: 79, y: 39 },
  },
];

export const CONTACT_ROUTES = [
  {
    label: 'General enquiries',
    email: 'contact@smartwayscongo.com',
    purpose: 'Corporate enquiries, introductions and general correspondence.',
  },
  {
    label: 'Procurement enquiries',
    email: 'procurement@smartwayscongo.com',
    purpose: 'RFQs, BOMs, technical datasheets, supplier qualifications and urgent spares.',
  },
  {
    label: 'Sales enquiries',
    email: 'sales@smartwayscongo.com',
    purpose: 'Quotations, orders, product availability and account follow-up.',
  },
  {
    label: 'Direct contact: Nathalie Kalakonga',
    email: 'nathalie.kalakonga@smartwayscongo.com',
    purpose: 'Direct line for clients and partners.',
  },
  {
    label: 'Commercial enquiries',
    email: 'commercial@smartwayscongo.com',
    purpose: 'Framework agreements, multi-site supply programmes and industry partnerships.',
  },
  {
    label: 'Career enquiries',
    email: 'career@smartwayscongo.com',
    purpose: 'Procurement, logistics, engineering coordination and field execution roles.',
  },
  {
    label: 'Finance enquiries',
    email: 'finance@smartwayscongo.com',
    purpose: 'Invoicing, commercial compliance and vendor settlement queries.',
  },
];

/* Contact details and footprint as supplied by SmartWays (contact card, 2026). */
export const CONTACT_DETAILS = {
  emails: ['procurement@smartwayscongo.com', 'sales@smartwayscongo.com', 'nathalie.kalakonga@smartwayscongo.com'],
  phonesDrc: ['+243 858 728 940', '+243 962 969 204'],
  phonesZa: ['+27 69 207 0262', '+27 73 457 8787'],
  website: 'www.smartwayscongo.com',
};

export type Office = { title: string; place: string; role: string; lines?: string[]; phones?: string[] };

export const OFFICES: Office[] = [
  {
    title: 'Kinshasa, head office',
    place: 'Kinshasa',
    role: 'Head office',
    lines: ['Concession COTEX, 63 Avenue Colonel Mondjiba', 'Kinshasa, DR Congo'],
    phones: CONTACT_DETAILS.phonesDrc,
  },
  { title: 'Katanga, Lubumbashi', place: 'Lubumbashi', role: 'Regional operating office' },
  { title: 'Lualaba', place: 'Lualaba', role: 'Regional operating office' },
  {
    title: 'Southern Africa desk, Johannesburg',
    place: 'Johannesburg',
    role: 'Supplier engagement, verification, site visits and expediting',
    phones: CONTACT_DETAILS.phonesZa,
  },
];

/* docx section 3 "Brand architecture" */
export const BRAND_ARCHITECTURE: { name: string; role: string; positioning: string }[] = [
  { name: 'SmartWays Group', role: 'Master brand', positioning: 'Industrial Procurement & Integrated Operations Partner' },
  { name: 'SmartServe', role: 'Capability', positioning: 'Industrial supply, MRO, PPE/HSE and site support' },
  {
    name: 'SmartLogistics',
    role: 'Capability',
    positioning: 'Procurement coordination, freight, consolidation, distribution and last mile',
  },
  { name: 'SmartConstruct', role: 'Capability', positioning: 'Fit-out, construction, technical works and maintenance' },
  { name: 'SmartEnergy', role: 'Capability', positioning: 'Power, electrical and renewable-energy solutions' },
  {
    name: 'DigitalWay',
    role: 'Capability',
    positioning: 'Digital, field activation, data, reporting and workflow enablement',
  },
  {
    name: 'SmartWays Mining Solutions',
    role: 'Sector vertical',
    positioning: 'Integrated supply, MRO and site support for mining operations',
  },
];

/* docx section 10 "What Clients Gain" */
export const CLIENT_GAINS: { title: string; text: string }[] = [
  { title: 'Less friction', text: 'One accountable interface across procurement, logistics and local execution.' },
  { title: 'More control', text: 'Technical clarification, documentation, milestones, proof of delivery and reporting.' },
  { title: 'Faster response', text: 'Local coordination supported by regional supplier access and international sourcing routes.' },
  { title: 'Lower execution risk', text: 'Qualified sources, controlled deviations, HSE gates and partner validation where required.' },
  {
    title: 'Scalable relationships',
    text: 'Spot orders can evolve into recurring baskets, frameworks, call-off, kitting or managed supply.',
  },
];
