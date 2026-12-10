/* Form profiles: each Request-a-Quote item and each contact topic gets its own heading, intro,
   picture and specific questions. The generic fields (company, contact, email...) stay common. */

export type FieldType = 'text' | 'number' | 'select' | 'textarea' | 'date' | 'email' | 'tel';

export interface FormField {
  id: string;
  label: string;
  type?: FieldType;
  options?: string[];
  placeholder?: string;
  required?: boolean;
  full?: boolean;
}

export interface RfqProfile {
  key: string;
  group: 'Products & Supply' | 'Mining Solutions' | 'Capabilities' | 'General';
  title: string;
  intro: string;
  image: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  fields: FormField[];
  uploadHint: string;
}

const SUPPLY_MODEL: FormField = {
  id: 'supplyModel',
  label: 'Type of need',
  type: 'select',
  options: ['One-off order', 'Recurring supply', 'Framework / call-off', 'Urgent / breakdown', 'Project supply'],
};

const UPLOAD_DEFAULT = 'RFQ, datasheet, BOM, drawing, photographs or asset register';

export const RFQ_PROFILES: RfqProfile[] = [
  /* ---------- Products & Supply ---------- */
  {
    key: 'Pumps & Water',
    group: 'Products & Supply',
    title: 'Pumps & Water',
    intro: 'Dewatering, transfer, slurry and process pumps, controls and spares. Share the duty point and the fluid so we can match the right pump.',
    image: '/images/cat-pumps-valves.jpg',
    descriptionLabel: 'Pump or spare required (make, model, part number)',
    descriptionPlaceholder: 'e.g. Submersible dewatering pump, or impeller for Warman 6/4 AH',
    fields: [
      { id: 'application', label: 'Application', type: 'select', options: ['Dewatering', 'Water transfer', 'Slurry', 'Process', 'Booster / pressure', 'Fire water', 'Other'], required: true },
      { id: 'fluid', label: 'Fluid pumped', placeholder: 'Clean water, slurry, chemicals... (solids %, pH)' },
      { id: 'flowRate', label: 'Flow rate (m³/h)', type: 'number' },
      { id: 'head', label: 'Total head (m)', type: 'number' },
      { id: 'power', label: 'Power supply', type: 'select', options: ['380-415 V / 50 Hz', '525 V', '1000 V', 'Diesel', 'Solar', 'Not sure'] },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Pump curve, datasheet, nameplate photo or P&ID',
  },
  {
    key: 'Valves, Pipes & Hoses',
    group: 'Products & Supply',
    title: 'Valves, Pipes & Hoses',
    intro: 'Valves, HDPE, fittings, couplings, discharge and hydraulic hose. Sizes, pressure class and material are the key details.',
    image: '/images/cat-pumps-valves.jpg',
    descriptionLabel: 'Items required (type, size, quantity per line)',
    descriptionPlaceholder: 'e.g. 20 x DN150 PN16 knife gate valves; 300 m HDPE PE100 SDR11 250 mm',
    fields: [
      { id: 'productType', label: 'Product type', type: 'select', options: ['Valves', 'HDPE / steel pipe', 'Fittings & couplings', 'Discharge hose', 'Hydraulic hose & fittings', 'Mixed'], required: true },
      { id: 'size', label: 'Size / diameter (DN or inch)' },
      { id: 'pressure', label: 'Pressure class (PN / bar)' },
      { id: 'material', label: 'Material', placeholder: 'Cast iron, stainless, HDPE PE100, rubber...' },
      { id: 'connection', label: 'Connection', type: 'select', options: ['Flanged', 'Threaded', 'Victaulic / grooved', 'Butt fusion', 'Camlock', 'Other'] },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Line list, drawing or photo of the existing part',
  },
  {
    key: 'MRO & Rotating Equipment',
    group: 'Products & Supply',
    title: 'MRO & Rotating Equipment',
    intro: 'Bearings, seals, gearboxes, couplings and rotating spares. The OEM reference or the nameplate is the fastest way to the right part.',
    image: '/images/hero-industrial.jpg',
    descriptionLabel: 'Parts required (OEM, part number, quantity)',
    descriptionPlaceholder: 'e.g. SKF 22220 E x 12; mechanical seal for KSB Etanorm 100-250',
    fields: [
      { id: 'asset', label: 'Equipment / asset', placeholder: 'Conveyor drive, crusher, pump, fan...' },
      { id: 'oem', label: 'OEM / brand' },
      { id: 'criticality', label: 'Criticality', type: 'select', options: ['Breakdown, machine stopped', 'Planned shutdown', 'Stock replenishment'], required: true },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Nameplate photo, parts list or asset register',
  },
  {
    key: 'Electrical & Power',
    group: 'Products & Supply',
    title: 'Electrical & Power',
    intro: 'Motors, drives, switchgear, cables, lighting and power-continuity items. Voltage and rating come first.',
    image: '/images/cat-electrical-energy.jpg',
    descriptionLabel: 'Items required (type, rating, quantity)',
    descriptionPlaceholder: 'e.g. 3 x 75 kW 4-pole IE3 motors; 500 m 95 mm² 4-core SWA cable',
    fields: [
      { id: 'productType', label: 'Product type', type: 'select', options: ['Motors', 'VSD / soft starters', 'Switchgear & MCC', 'Cables', 'Lighting', 'UPS / batteries', 'Mixed'], required: true },
      { id: 'voltage', label: 'Voltage', type: 'select', options: ['230 V', '400 V', '525 V', '1000 V', '6.6 kV / 11 kV', 'Other'] },
      { id: 'rating', label: 'Rating (kW / kVA / A)' },
      { id: 'protection', label: 'Protection / environment', placeholder: 'IP rating, hazardous area, outdoor...' },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Single-line diagram, datasheet or nameplate photo',
  },
  {
    key: 'PPE, HSE & Environmental',
    group: 'Products & Supply',
    title: 'PPE, HSE & Environmental',
    intro: 'Compliant PPE, LOTO, spill control, fire and gas safety. Tell us the headcount, sizes and the standards your site requires.',
    image: '/images/cat-ppe-lifting.jpg',
    descriptionLabel: 'Items required (product, size breakdown, quantity)',
    descriptionPlaceholder: 'e.g. 120 safety boots (sizes 40-46), 200 hard hats with chin strap, 10 spill kits 240 L',
    fields: [
      { id: 'headcount', label: 'Number of workers to equip', type: 'number' },
      { id: 'standard', label: 'Required standard', type: 'select', options: ['SANS', 'EN / CE', 'ANSI', 'Client site standard', 'Not sure'] },
      { id: 'branding', label: 'Company branding / logo', type: 'select', options: ['No', 'Yes, logo printing', 'Yes, embroidery'] },
      SUPPLY_MODEL,
    ],
    uploadHint: 'PPE matrix, size list or site HSE requirements',
  },
  {
    key: 'Workshop & Tools',
    group: 'Products & Supply',
    title: 'Workshop & Tools',
    intro: 'Hand and power tools, workshop equipment and consumables, single items or full workshop kits.',
    image: '/images/cat-ppe-lifting.jpg',
    descriptionLabel: 'Tools or kit required (brand, model, quantity)',
    descriptionPlaceholder: 'e.g. 4 x cordless impact wrench 1/2", 2 x 300 A welding machines',
    fields: [
      { id: 'workshopType', label: 'Workshop type', type: 'select', options: ['Mechanical', 'Electrical', 'Welding / boilermaking', 'Fleet / auto', 'Mixed'] },
      { id: 'preferredBrands', label: 'Preferred brands' },
      { id: 'powerTools', label: 'Power source for tools', type: 'select', options: ['Corded 230 V', 'Cordless', 'Pneumatic', 'Mixed'] },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Tool list or workshop inventory',
  },
  {
    key: 'Lifting & Material Handling',
    group: 'Products & Supply',
    title: 'Lifting & Material Handling',
    intro: 'Slings, shackles, hoists, chain blocks and handling equipment, supplied with certificates.',
    image: '/images/cat-ppe-lifting.jpg',
    descriptionLabel: 'Equipment required (type, capacity, length, quantity)',
    descriptionPlaceholder: 'e.g. 10 x 5 t round slings 4 m; 2 x 3 t chain blocks 6 m lift',
    fields: [
      { id: 'swl', label: 'Safe working load (t)', type: 'number', required: true },
      { id: 'liftHeight', label: 'Lift height / length (m)' },
      { id: 'certification', label: 'Certificates required', type: 'select', options: ['Test certificate (COC)', 'Load test on site', 'Not required'] },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Lifting plan, register or photos',
  },
  {
    key: 'Fleet, Tyres & Mobile Equipment',
    group: 'Products & Supply',
    title: 'Fleet, Tyres & Mobile Equipment',
    intro: 'Tyres, filters, wear parts and service kits for trucks, LDVs and mobile machines.',
    image: '/images/logistics-execution.jpg',
    descriptionLabel: 'Parts or tyres required (reference, quantity)',
    descriptionPlaceholder: 'e.g. 12 x 29.5R25 tyres; 250-hour service kits for CAT 320',
    fields: [
      { id: 'machine', label: 'Machine make & model', placeholder: 'CAT 777, Toyota Hilux, Komatsu WA470...', required: true },
      { id: 'fleetSize', label: 'Number of units in the fleet', type: 'number' },
      { id: 'tyreSize', label: 'Tyre size (if tyres)' },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Fleet list, parts book page or photos',
  },
  {
    key: 'Filtration & Lubrication',
    group: 'Products & Supply',
    title: 'Filtration & Lubrication',
    intro: 'Oil, fuel, air and hydraulic filters, lubricants and lubrication equipment.',
    image: '/images/cat-pumps-valves.jpg',
    descriptionLabel: 'Filters or lubricants required (reference, quantity)',
    descriptionPlaceholder: 'e.g. Fleetguard LF9009 x 40; 20 drums hydraulic oil ISO VG 46',
    fields: [
      { id: 'equipment', label: 'Equipment served' },
      { id: 'oilGrade', label: 'Oil / grease grade', placeholder: 'ISO VG 46, 15W-40, EP2...' },
      { id: 'packaging', label: 'Packaging', type: 'select', options: ['Pails 20 L', 'Drums 208 L', 'IBC 1000 L', 'Bulk', 'Not applicable'] },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Filter cross-reference list or lubrication schedule',
  },
  {
    key: 'Industrial & Site Supplies',
    group: 'Products & Supply',
    title: 'Industrial & Site Supplies',
    intro: 'Consumables and general site supplies, from a single basket to scheduled replenishment.',
    image: '/images/logistics-execution.jpg',
    descriptionLabel: 'Items required (list with quantities)',
    descriptionPlaceholder: 'Paste your basket or list the items, one per line',
    fields: [
      { id: 'lines', label: 'Approximate number of lines', type: 'number' },
      { id: 'frequency', label: 'Replenishment frequency', type: 'select', options: ['One-off', 'Weekly', 'Monthly', 'Quarterly'] },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Basket list (Excel), previous order or stock list',
  },
  {
    key: 'Energy Solutions',
    group: 'Products & Supply',
    title: 'Energy Solutions',
    intro: 'Solar, hybrid, battery and inverter solutions. Load and autonomy define the system.',
    image: '/images/cat-electrical-energy.jpg',
    descriptionLabel: 'What should the system power?',
    descriptionPlaceholder: 'e.g. Camp of 40 people, telecom site, pumping station...',
    fields: [
      { id: 'load', label: 'Estimated load (kW)', type: 'number' },
      { id: 'autonomy', label: 'Autonomy required (hours)', type: 'number' },
      { id: 'currentSource', label: 'Current power source', type: 'select', options: ['Grid (SNEL)', 'Diesel generator', 'Grid + generator', 'None'] },
      { id: 'systemType', label: 'Preferred system', type: 'select', options: ['Solar + battery', 'Hybrid solar / diesel', 'UPS / battery backup', 'Not sure'] },
    ],
    uploadHint: 'Load list, electricity bills or site photos',
  },
  {
    key: 'Specialist Sourcing',
    group: 'Products & Supply',
    title: 'Specialist Sourcing',
    intro: 'Hard-to-find, obsolete or specialist items. Give us everything you know about the part and we will search our network.',
    image: '/images/hero-industrial.jpg',
    descriptionLabel: 'Item to source (all known references)',
    descriptionPlaceholder: 'Manufacturer, model, part number, serial number, alternatives accepted...',
    fields: [
      { id: 'alternatives', label: 'Equivalent / alternative accepted?', type: 'select', options: ['Original only', 'Equivalent accepted', 'Open to proposals'], required: true },
      { id: 'origin', label: 'Known origin / supplier' },
      SUPPLY_MODEL,
    ],
    uploadHint: 'Photos, nameplate, drawing or old invoice',
  },

  /* ---------- Mining Solutions ---------- */
  ...[
    ['Water Management', 'Dewatering, pumps, piping, valves, fluid transfer, monitoring and critical pump spares.', '/images/mining-hero.jpg', 'e.g. Pit dewatering at 300 m³/h, 120 m head'],
    ['Plant & Process', 'Conveyors, rotating MRO, filtration, lubrication, wear components, instrumentation and process support.', '/images/cat-ppe-lifting.jpg', 'e.g. Conveyor idlers and belt 1200 mm, crusher wear parts'],
    ['Mobile Equipment & Workshop', 'Fleet service kits, hydraulics, tooling, lifting accessories and workshop consumables.', '/images/hero-industrial.jpg', 'e.g. Service kits for 6 x CAT 777, hydraulic hoses'],
    ['Power & Electrical', 'Motors, drives, cables, distribution, controls, UPS, lighting and power-continuity items.', '/images/cat-electrical-energy.jpg', 'e.g. 250 kW motor 525 V, MCC spares'],
    ['HSE & Environmental', 'PPE, LOTO, fire and gas safety, spill control, dust suppression and water protection.', '/images/cat-ppe-lifting.jpg', 'e.g. PPE for 300 workers, LOTO stations'],
    ['Laboratory & Site Support', 'Sampling, assay consumables, instruments, calibration support, gases and essential site supplies.', '/images/cat-pumps-valves.jpg', 'e.g. Fire assay crucibles, calibration gases'],
  ].map(([title, intro, image, ph]) => ({
    key: title,
    group: 'Mining Solutions' as const,
    title,
    intro: `${intro} Tell us about the site and the asset so we can protect your production.`,
    image,
    descriptionLabel: 'Requirement (items, references, quantities)',
    descriptionPlaceholder: ph,
    fields: [
      { id: 'mineSite', label: 'Mine / site name', required: true },
      { id: 'commodity', label: 'Commodity', type: 'select' as const, options: ['Copper / cobalt', 'Gold', 'Tin / coltan', 'Diamonds', 'Other'] },
      { id: 'production', label: 'Impact on production', type: 'select' as const, options: ['Production stopped', 'Production at risk', 'Planned maintenance', 'Stock / replenishment'], required: true },
      SUPPLY_MODEL,
    ],
    uploadHint: UPLOAD_DEFAULT,
  })),

  /* ---------- Capabilities ---------- */
  {
    key: 'SmartServe',
    group: 'Capabilities',
    title: 'SmartServe',
    intro: 'Industrial supply, MRO, PPE/HSE, consumables and selected site services through one accountable interface.',
    image: '/images/cat-ppe-lifting.jpg',
    descriptionLabel: 'What do you need supplied or serviced?',
    descriptionPlaceholder: 'Items, services and quantities',
    fields: [
      { id: 'scope', label: 'Scope', type: 'select', options: ['Supply only', 'Supply + kitting', 'Scheduled replenishment', 'Site support service'], required: true },
      { id: 'sites', label: 'Number of sites served', type: 'number' },
      SUPPLY_MODEL,
    ],
    uploadHint: UPLOAD_DEFAULT,
  },
  {
    key: 'SmartLogistics',
    group: 'Capabilities',
    title: 'SmartLogistics',
    intro: 'Procurement coordination, freight, consolidation, import support, distribution and last-mile delivery.',
    image: '/images/logistics-execution.jpg',
    descriptionLabel: 'Goods to move (nature, weight, volume, packaging)',
    descriptionPlaceholder: 'e.g. 2 x 40 ft containers of mining spares, 18 t',
    fields: [
      { id: 'origin', label: 'Origin (city / country)', required: true },
      { id: 'destination', label: 'Destination (site / city)', required: true },
      { id: 'mode', label: 'Transport mode', type: 'select', options: ['Road', 'Sea + road', 'Air', 'Multimodal', 'Not sure'] },
      { id: 'services', label: 'Services needed', type: 'select', options: ['Freight only', 'Freight + customs coordination', 'Consolidation', 'Distribution / last mile', 'Door to door'] },
      { id: 'weight', label: 'Total weight (kg)', type: 'number' },
    ],
    uploadHint: 'Packing list, commercial invoice or supplier pro forma',
  },
  {
    key: 'SmartConstruct',
    group: 'Capabilities',
    title: 'SmartConstruct',
    intro: 'Office and retail fit-out, technical works, construction, rehabilitation and maintenance.',
    image: '/images/hero-industrial.jpg',
    descriptionLabel: 'Describe the works',
    descriptionPlaceholder: 'e.g. Fit-out of 600 m² offices, rehabilitation of a warehouse roof',
    fields: [
      { id: 'workType', label: 'Type of works', type: 'select', options: ['Fit-out', 'Civil / construction', 'Rehabilitation', 'Technical works', 'Planned maintenance'], required: true },
      { id: 'area', label: 'Surface area (m²)', type: 'number' },
      { id: 'startDate', label: 'Expected start', type: 'date' },
      { id: 'siteVisit', label: 'Site visit wanted?', type: 'select', options: ['Yes', 'No'] },
    ],
    uploadHint: 'Plans, BOQ, photos of the site',
  },
  {
    key: 'SmartEnergy',
    group: 'Capabilities',
    title: 'SmartEnergy',
    intro: 'Power, electrical and renewable-energy equipment, deployment and partner-led technical solutions.',
    image: '/images/cat-electrical-energy.jpg',
    descriptionLabel: 'What should be powered or improved?',
    descriptionPlaceholder: 'e.g. Reduce diesel use at a 200 kW site, UPS for a data room',
    fields: [
      { id: 'load', label: 'Estimated load (kW)', type: 'number' },
      { id: 'currentSource', label: 'Current power source', type: 'select', options: ['Grid (SNEL)', 'Diesel generator', 'Grid + generator', 'None'] },
      { id: 'scope', label: 'Scope', type: 'select', options: ['Equipment only', 'Equipment + installation', 'Study / audit first'], required: true },
    ],
    uploadHint: 'Load list, bills or single-line diagram',
  },
  {
    key: 'DigitalWay',
    group: 'Capabilities',
    title: 'DigitalWay',
    intro: 'Digital platforms, field activation, reporting, asset tracking and workflow enablement.',
    image: '/images/digitalway.svg',
    descriptionLabel: 'What would you like to digitise or track?',
    descriptionPlaceholder: 'e.g. Delivery tracking dashboard, retail audits in 300 outlets',
    fields: [
      { id: 'service', label: 'Service', type: 'select', options: ['Reporting dashboard', 'Asset tracking', 'Field activation / audits', 'Workflow digitalisation', 'Website / content'], required: true },
      { id: 'users', label: 'Number of users or sites', type: 'number' },
      { id: 'tools', label: 'Current tools', placeholder: 'Excel, ERP, paper forms...' },
    ],
    uploadHint: 'Current reports, forms or process description',
  },
];

export const RFQ_DEFAULT: RfqProfile = {
  key: '',
  group: 'General',
  title: 'Tell Us What Your Operation Needs',
  intro: 'The more complete the technical and delivery information, the faster we can qualify the requirement and coordinate a compliant response.',
  image: '/images/hero-industrial.jpg',
  descriptionLabel: 'Item description / manufacturer / model / part number',
  descriptionPlaceholder: '',
  fields: [SUPPLY_MODEL],
  uploadHint: UPLOAD_DEFAULT,
};

export const findRfqProfile = (category: string | null | undefined) =>
  RFQ_PROFILES.find((p) => p.key.toLowerCase() === (category || '').trim().toLowerCase()) ?? RFQ_DEFAULT;

/* Extra questions by industry (added after the item questions) */
export const INDUSTRY_FIELDS: Record<string, FormField[]> = {
  Mining: [{ id: 'mineSite', label: 'Mine / site name' }],
  'Energy & Oil and Gas': [{ id: 'facility', label: 'Facility type', type: 'select', options: ['Power plant', 'Fuel depot', 'Oil & gas site', 'Substation / network', 'Other'] }],
  'Manufacturing & Industry': [{ id: 'plant', label: 'Plant / production line' }],
  'FMCG & Distribution': [{ id: 'outlets', label: 'Number of sites or outlets', type: 'number' }],
  Telecommunications: [{ id: 'towerSites', label: 'Number of tower sites', type: 'number' }],
  'Construction & Infrastructure': [{ id: 'project', label: 'Project name / phase' }],
};

/* ---------- Contact topics ---------- */
export interface ContactTopic {
  key: string;
  label: string;
  email: string;
  heading: string;
  intro: string;
  messagePlaceholder: string;
  fields: FormField[];
  allowUpload?: string;
}

export const CONTACT_TOPICS: ContactTopic[] = [
  {
    key: 'general',
    label: 'General enquiry',
    email: 'contact@smartwayscongo.com',
    heading: 'How can we help?',
    intro: 'Corporate enquiries, introductions and general correspondence. We reply within one business day.',
    messagePlaceholder: 'Your message',
    fields: [],
  },
  {
    key: 'commercial',
    label: 'Commercial / partnership',
    email: 'commercial@smartwayscongo.com',
    heading: 'Let us discuss a supply programme',
    intro: 'Framework agreements, multi-site supply programmes and industry partnerships.',
    messagePlaceholder: 'Tell us about your operation and what you are looking for',
    fields: [
      { id: 'industry', label: 'Industry', type: 'select', options: ['Mining', 'Energy & Oil and Gas', 'Manufacturing & Industry', 'FMCG & Distribution', 'Telecommunications', 'Construction & Infrastructure', 'Other'] },
      { id: 'sites', label: 'Number of sites', type: 'number' },
      { id: 'contractType', label: 'Type of agreement', type: 'select', options: ['Framework / call-off', 'Managed supply', 'Partnership', 'Not defined yet'] },
    ],
  },
  {
    key: 'mining',
    label: 'Mining team',
    email: 'commercial@smartwayscongo.com',
    heading: 'Talk to our mining team',
    intro: 'Share one site requirement, asset family, recurring stock-out or planned maintenance need. Our mining team will come back to you.',
    messagePlaceholder: 'Describe the operational problem you want to solve',
    fields: [
      { id: 'mineSite', label: 'Mine / site name', required: true },
      { id: 'commodity', label: 'Commodity', type: 'select', options: ['Copper / cobalt', 'Gold', 'Tin / coltan', 'Diamonds', 'Other'] },
      { id: 'area', label: 'Area concerned', type: 'select', options: ['Water management', 'Plant & process', 'Mobile equipment & workshop', 'Power & electrical', 'HSE & environmental', 'Laboratory & site support'] },
    ],
  },
  {
    key: 'johannesburg',
    label: 'Southern Africa Desk',
    email: 'procurement@smartwayscongo.com',
    heading: 'Contact our Southern Africa Desk',
    intro: 'Johannesburg team for supplier engagement, verification, site visits and logistics follow-up.',
    messagePlaceholder: 'What should our Johannesburg team follow up?',
    fields: [
      { id: 'requestType', label: 'Request', type: 'select', options: ['Supplier verification', 'Factory / supplier visit', 'Expediting an order', 'Logistics follow-up', 'Other'], required: true },
      { id: 'supplier', label: 'Supplier concerned (if any)' },
    ],
  },
  {
    key: 'supplier',
    label: 'Become a supplier',
    email: 'procurement@smartwayscongo.com',
    heading: 'Become a SmartWays supplier',
    intro: 'Manufacturers, distributors, workshops and specialist partners: present your company and product range.',
    messagePlaceholder: 'Brands you represent, key products, references in Africa',
    fields: [
      { id: 'country', label: 'Country', required: true },
      { id: 'productRange', label: 'Product range', required: true },
      { id: 'website', label: 'Company website' },
    ],
    allowUpload: 'Company profile, catalogue or certificates',
  },
  {
    key: 'career',
    label: 'Careers',
    email: 'career@smartwayscongo.com',
    heading: 'Join SmartWays',
    intro: 'Procurement, logistics, engineering coordination and field execution roles.',
    messagePlaceholder: 'A few lines about you and your experience',
    fields: [
      { id: 'position', label: 'Position of interest', type: 'select', options: ['Procurement', 'Logistics', 'Engineering coordination', 'Field execution', 'Finance / admin', 'Other'], required: true },
      { id: 'location', label: 'Preferred location', type: 'select', options: ['Kinshasa', 'Lubumbashi', 'Lualaba', 'Johannesburg', 'Any'] },
      { id: 'experience', label: 'Years of experience', type: 'number' },
    ],
    allowUpload: 'CV (PDF or Word)',
  },
  {
    key: 'finance',
    label: 'Finance / invoicing',
    email: 'finance@smartwayscongo.com',
    heading: 'Finance enquiries',
    intro: 'Invoicing, commercial compliance and vendor settlement queries.',
    messagePlaceholder: 'Describe your question',
    fields: [
      { id: 'reference', label: 'Invoice or PO number' },
      { id: 'role', label: 'You are', type: 'select', options: ['Client', 'Supplier', 'Other'], required: true },
    ],
    allowUpload: 'Invoice or statement',
  },
];

export const findContactTopic = (key: string | null | undefined) =>
  CONTACT_TOPICS.find((t) => t.key === (key || '').toLowerCase()) ?? CONTACT_TOPICS[0];
