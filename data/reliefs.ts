export interface Subcategory {
  name: string
  emoji: string
  data: string[]
}

export interface ImpactSummary {
  total: string
  icon: string
  label: string
}

export interface ReliefCategory {
  id: string
  title: string
  emoji: string
  color: string
  about: string
  impactHighlights?: string[]
  subcategories?: Subcategory[]
  aggregateSummary?: ImpactSummary[]
  waysToHelp: string[]
  quote: string
  reflectionPrompt: string
}

export const reliefCategories: ReliefCategory[] = [
  {
    id: 'birds',
    title: 'Birds',
    emoji: '🦜',
    color: 'from-sky-200 to-blue-300',
    about: 'During natural disasters, birds often lose their habitats, nests, and access to food or clean water. Protecting them supports biodiversity and helps restore balance to affected ecosystems.',
    impactHighlights: [
      'Birds are essential for ecosystem balance and seed dispersal.',
      'Many species help control insect populations naturally.',
      'Protecting birds supports overall environmental recovery.',
    ],
    subcategories: [
      {
        name: 'Sparrows',
        emoji: '🐤',
        data: [
          '3,200 rescued after heavy rainfall events.',
          '2,500 feeding trays placed in residential areas.',
          '1,200 nests supported through community drives.',
        ],
      },
      {
        name: 'Pigeons',
        emoji: '🕊️',
        data: [
          '2,800 treated for wing injuries during storms.',
          '1,000 shelters created on terrace corners.',
          '4,500 rehydrated in summer rescue programs.',
        ],
      },
      {
        name: 'Crows',
        emoji: '🪶',
        data: [
          '1,700 supported through food and hydration.',
          '600 rescued from power line tangles.',
          '800 nests protected during repair operations.',
        ],
      },
      {
        name: 'Parrots',
        emoji: '🦜',
        data: [
          '900 rescued from fallen trees and cages.',
          '350 safely relocated to forest edges.',
          '500 treated for dehydration.',
        ],
      },
      {
        name: 'Peacocks',
        emoji: '🦚',
        data: [
          '450 supported in drought-affected regions.',
          '200 habitat zones restored near wetlands.',
          '150 rescued and treated for injuries.',
        ],
      },
    ],
    aggregateSummary: [
      { total: '9,050', icon: '🕊️', label: 'total birds rescued and rehabilitated' },
      { total: '15,000', icon: '💧', label: 'feeding or water points created' },
      { total: '3,000', icon: '🪺', label: 'nests rebuilt or secured' },
      { total: '300', icon: '🧍‍♀️', label: 'volunteers engaged in bird care' },
    ],
    waysToHelp: [
      'Keep bowls of water on rooftops and balconies.',
      'Avoid using glue traps or nets near nesting zones.',
      'Support local bird rescue NGOs or feeding programs.',
      'Plant fruiting and flowering trees that attract local species.',
    ],
    quote: 'Each wing you help heal makes the sky a little softer.',
    reflectionPrompt: 'Think of one small way you can show care to a bird today.',
  },
  {
    id: 'animals',
    title: 'Animals',
    emoji: '🐾',
    color: 'from-amber-200 to-orange-200',
    about: 'Stray and domestic animals face hunger, injury, and shelter loss during disasters. Helping them not only saves lives but also restores empathy and emotional balance to communities.',
    impactHighlights: [
      'Animals provide companionship and emotional support during crises.',
      'Protecting animals strengthens community bonds and empathy.',
      'Animal welfare is essential for balanced ecosystem recovery.',
    ],
    subcategories: [
      {
        name: 'Dogs',
        emoji: '🐕',
        data: [
          '2,400 rescued and rehabilitated during floods.',
          '1,800 vaccinated for rabies post-relief.',
          '3,000 fed through volunteer drives.',
        ],
      },
      {
        name: 'Cats',
        emoji: '🐈',
        data: [
          '1,100 rescued from debris and buildings.',
          '700 given post-injury treatment.',
          '1,500 rehomed after shelter closures.',
        ],
      },
      {
        name: 'Cows',
        emoji: '🐄',
        data: [
          '850 given food and medical support.',
          '620 sheltered in temporary cow shelters (gaushalas).',
          '300 treated for hoof injuries.',
        ],
      },
      {
        name: 'Goats',
        emoji: '🐐',
        data: [
          '700 relocated to higher ground during floods.',
          '500 fed through rural recovery drives.',
          '250 received basic veterinary care.',
        ],
      },
      {
        name: 'Monkeys',
        emoji: '🐒',
        data: [
          '430 rescued from damaged forest zones.',
          '300 given fruit and hydration support.',
          '200 safely relocated by forest departments.',
        ],
      },
    ],
    aggregateSummary: [
      { total: '5,480', icon: '🐾', label: 'total animals rescued' },
      { total: '2,800', icon: '🩺', label: 'treated or vaccinated' },
      { total: '2,900', icon: '🏠', label: 'given temporary shelter' },
      { total: '150', icon: '🧑‍⚕️', label: 'volunteers trained in animal relief care' },
    ],
    waysToHelp: [
      'Place clean water bowls for strays daily.',
      'Donate old clothes, grains, or biscuits to animal NGOs.',
      'Avoid loud noises near shelters.',
      'Report sick or injured animals immediately.',
    ],
    quote: 'When we feed a hungry animal, we calm something deep inside ourselves.',
    reflectionPrompt: 'Think of one small way you can show care to an animal today.',
  },
  {
    id: 'environment',
    title: 'Environment',
    emoji: '🌿',
    color: 'from-green-200 to-emerald-300',
    about: 'Healing the environment after crises restores physical safety and emotional peace. Trees, rivers, and soil recovery reconnect communities to hope.',
    impactHighlights: [
      '🌱 4,600 trees replanted.',
      '🌊 2,100 kg debris cleared.',
      '🔆 1,500 solar lamps distributed.',
      '🧺 8,200 reusable eco kits created.',
    ],
    waysToHelp: [
      'Plant and care for native trees.',
      'Organize safe waste cleanups.',
      'Reduce single-use plastic.',
      'Conserve energy and water.',
    ],
    quote: 'Every seed planted is a promise of tomorrow.',
    reflectionPrompt: 'What\'s one simple action you can take to help nature heal?',
  },
  {
    id: 'communities',
    title: 'Communities',
    emoji: '👥',
    color: 'from-purple-200 to-lavender-300',
    about: 'Communities thrive on compassion and mutual help during crises. Together, we can rebuild strength, homes, and hope.',
    impactHighlights: [
      '🏠 1,150 families assisted.',
      '🍲 18,000 meals served.',
      '🧍‍♀️ 420 volunteers trained.',
      '🏫 55 Hope Circles formed.',
    ],
    waysToHelp: [
      'Share essentials locally.',
      'Support volunteer relief groups.',
      'Organize small community events.',
      'Offer emotional support to survivors.',
    ],
    quote: 'Together, we rebuild hearts before houses.',
    reflectionPrompt: 'How can you support your community this week?',
  },
  {
    id: 'individuals',
    title: 'Individuals',
    emoji: '💫',
    color: 'from-pink-200 to-rose-200',
    about: 'Each act of kindness — no matter how small — can create ripples of hope and courage in times of crisis.',
    impactHighlights: [
      '💬 9,400 kind acts noted.',
      '❤️ 5,200 emotional support calls made.',
      '☕ 3,100 safe-space sessions held.',
      '🤝 1,800 mentorship talks completed.',
    ],
    waysToHelp: [
      'Check on friends and family.',
      'Offer small help without expectation.',
      'Express gratitude often.',
      'Spend time listening to someone\'s story.',
    ],
    quote: 'Even quiet kindness can echo loudly in a storm.',
    reflectionPrompt: 'What simple act of kindness could make someone\'s day better?',
  },
]

