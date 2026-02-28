export interface GovernmentScheme {
  name: string
  description: string
  supportType: string[]
  eligibility: string[]
  applyThrough: string[]
  website?: string
  helpline?: string
}

export interface NGO {
  name: string
  description: string
  serviceType: string[]
  contact: string
  website?: string
  location?: string
  whatsapp?: string
}

export const governmentSchemes: GovernmentScheme[] = [
  {
    name: 'NDMA Disaster Assistance Program',
    description: 'Offers immediate financial and logistical aid during national emergencies.',
    supportType: ['Cash', 'Shelter', 'Medical kits'],
    eligibility: [
      'Affected by natural disasters',
      'Displaced from home',
      'Loss of property or livelihood',
    ],
    applyThrough: [
      'Local Collector\'s Office',
      'NDMA helpline: 011-26701700',
      'Online portal: ndma.gov.in',
    ],
    website: 'ndma.gov.in',
    helpline: '011-26701700',
  },
  {
    name: 'Prime Minister\'s National Relief Fund (PMNRF)',
    description: 'Provides financial assistance to victims of natural disasters.',
    supportType: ['Monetary relief'],
    eligibility: [
      'Natural disaster victims',
      'Families of deceased',
      'Severely injured individuals',
    ],
    applyThrough: [
      'Online: pmnrf.gov.in',
      'District Collector\'s Office',
      'State Relief Commissioner',
    ],
    website: 'pmnrf.gov.in',
  },
  {
    name: 'Aapda Mitra Scheme',
    description: 'Trains community volunteers for disaster management and first response.',
    supportType: ['Volunteer training', 'Equipment'],
    eligibility: [
      'Age 18-40 years',
      'Willing to volunteer',
      'Basic physical fitness',
    ],
    applyThrough: [
      'NDMA website',
      'District Headquarters',
      'Local Disaster Management Authority',
    ],
    website: 'ndma.gov.in',
  },
  {
    name: 'National Disaster Response Force (NDRF) Welfare Fund',
    description: 'Supports families of first responders affected in rescue missions.',
    supportType: ['Health', 'Education', 'Rehabilitation'],
    eligibility: [
      'NDRF personnel families',
      'First responders affected during duty',
      'Dependents of deceased responders',
    ],
    applyThrough: [
      'NDRF Website',
      'Relief Center',
      'NDRF Headquarters',
    ],
    website: 'ndrf.gov.in',
  },
  {
    name: 'State Relief & Rehabilitation Program',
    description: 'State-specific financial support for displaced citizens.',
    supportType: ['Housing', 'Ration', 'Clothing'],
    eligibility: [
      'State residents affected by disaster',
      'Displaced families',
      'Loss of livelihood',
    ],
    applyThrough: [
      'Local District Collectorate',
      'Block Development Office',
      'Gram Panchayat',
    ],
  },
  {
    name: 'Pradhan Mantri Awas Yojana (Gramin)',
    description: 'Housing support for rural victims post-disaster.',
    supportType: ['Construction aid'],
    eligibility: [
      'Rural residents',
      'Homeless or damaged house',
      'Below poverty line (BPL) families',
    ],
    applyThrough: [
      'Block Office',
      'Gram Panchayat',
      'Rural Development Department',
    ],
    website: 'pmaymis.gov.in',
  },
  {
    name: 'Jeevan Jyoti Bima Yojana',
    description: 'Insurance coverage for families of deceased during disasters.',
    supportType: ['Life insurance'],
    eligibility: [
      'Age 18-50 years',
      'Bank account holder',
      'Annual premium: ₹436',
    ],
    applyThrough: [
      'Partner banks',
      'Common Service Centers (CSC)',
      'Online banking portal',
    ],
  },
  {
    name: 'PM Fasal Bima Yojana',
    description: 'Crop insurance for farmers affected by floods or droughts.',
    supportType: ['Agricultural recovery'],
    eligibility: [
      'Farmers with crop loss',
      'Natural disaster affected crops',
      'Registered under scheme',
    ],
    applyThrough: [
      'Agriculture Department',
      'Common Service Centers (CSC)',
      'Insurance companies',
    ],
    website: 'pmfby.gov.in',
  },
]

export const ngos: NGO[] = [
  {
    name: 'AASRA Helpline',
    description: 'Offers 24/7 free emotional support and suicide prevention helpline.',
    serviceType: ['Mental Health'],
    contact: '+91 9820466726',
    website: 'aasra.info',
  },
  {
    name: 'The Banyan',
    description: 'Provides community mental health services and post-crisis therapy.',
    serviceType: ['Mental Health'],
    contact: '044-26530450',
    website: 'thebanyan.org',
    location: 'Chennai, Tamil Nadu',
  },
  {
    name: 'Blue Cross of India',
    description: 'Animal rescue and shelter assistance during floods or heatwaves.',
    serviceType: ['Animal Relief'],
    contact: '044-22354959',
    website: 'bluecrossofindia.com',
    location: 'Chennai, Tamil Nadu',
  },
  {
    name: 'Goonj',
    description: 'Disaster rehabilitation through community-driven aid (clothing, kits).',
    serviceType: ['Relief & Rehabilitation'],
    contact: '+91 9810032555',
    website: 'goonj.org',
    location: 'Delhi NCR',
  },
  {
    name: 'Smile Foundation',
    description: 'Offers medical camps and educational relief for children in crisis zones.',
    serviceType: ['Health & Education'],
    contact: 'smilefoundationindia.org',
    website: 'smilefoundationindia.org',
    location: 'Nationwide',
  },
  {
    name: 'People for Animals (PFA)',
    description: 'Nationwide animal rescue and medical care network.',
    serviceType: ['Animal Welfare'],
    contact: '+91 9013898499',
    website: 'peopleforanimalsindia.org',
    location: 'Nationwide',
  },
  {
    name: 'Snehi Clinic',
    description: 'Affordable counselling and emotional support.',
    serviceType: ['Local Mental Health'],
    contact: '+91 9582208181',
    location: 'New Delhi',
  },
  {
    name: 'NIMHANS',
    description: 'Trauma and mental health support during national crises.',
    serviceType: ['Clinical Support'],
    contact: '+91 8026995000',
    website: 'nimhans.ac.in',
    location: 'Bengaluru, Karnataka',
  },
]

export const serviceTypeFilters = [
  { id: 'all', label: 'All', icon: '🌐' },
  { id: 'mental', label: 'Mental Health', icon: '🧠' },
  { id: 'medical', label: 'Medical / First Aid', icon: '🏥' },
  { id: 'animal', label: 'Animal & Environmental Relief', icon: '🐾' },
  { id: 'food', label: 'Food / Shelter', icon: '🍲' },
]







