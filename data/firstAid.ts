export interface FirstAidStep {
  number: number
  instruction: string
  imagePath: string
}

export interface FirstAidTopic {
  id: string
  title: string
  emoji: string
  steps: FirstAidStep[]
  color: string
}

export const firstAidTopics: FirstAidTopic[] = [
  {
    id: 'wound-care',
    title: 'Wound Care',
    emoji: '🩹',
    steps: [
        {
            number: 1,
            instruction: "Stop bleeding.",
            imagePath: "/images/firstaid/wound-care/step1.jpeg"
          },
      {
        number: 2,
        instruction: 'Wash hands & wear gloves.',
        imagePath: "/images/firstaid/wound-care/step2.jpeg",
      },
      {
        number: 3,
        instruction: 'Clean wound with saline or clean water.',
        imagePath: "/images/firstaid/wound-care/step3.jpeg",
      },
      {
        number: 4,
        instruction: 'Apply and secure sterile dressing.',
        imagePath: "/images/firstaid/wound-care/step4.jpeg",
      },
      {
        number: 5,
        instruction: 'Seek medical help.',
        imagePath: "/images/firstaid/wound-care/step5.jpeg",
      },
      {
        number: 6,
        instruction: 'Dispose of gloves & dressings.',
        imagePath: "/images/firstaid/wound-care/step6.jpeg",
      },
    ],
    color: 'from-red-100 to-pink-100',
  },
  {
    id: 'assessing-injured',
    title: 'Assessing an Injured Person',
    emoji: '👤',
    steps: [
      {
        number: 1,
        instruction: 'Assess risks (ensure scene is safe).',
        imagePath: '/images/firstaid/assessing-injured/step1.jpeg',
      },
      {
        number: 2,
        instruction: 'Check for response (talk, tap gently).',
        imagePath: '/images/firstaid/assessing-injured/step2.jpeg',
      },
      {
        number: 3,
        instruction: 'Monitor vital signs (breathing, pulse).',
        imagePath: '/images/firstaid/assessing-injured/step3.jpeg',
      },
      {
        number: 4,
        instruction: 'Follow trauma MARCH sequence (Massive bleed, Airway, Respiration, Circulation, Head).',
        imagePath: '/images/firstaid/assessing-injured/step4.jpeg',
      },
      {
        number: 5,
        instruction: 'Record SAMPLE history (Symptoms, Allergies, Medications, Past history, Last meal, Events).',
        imagePath: '/images/firstaid/assessing-injured/step5.jpeg',
      },
      {
        number: 6,
        instruction: 'Treat visible injuries or illness.',
        imagePath: '/images/firstaid/assessing-injured/step6.jpeg',
      },
      {
        number: 7,
        instruction: 'Continue to observe using ABCDE (Airway, Breathing, Circulation, Disability, Exposure).',
        imagePath: '/images/firstaid/assessing-injured/step7.jpeg',
      },
    ],
    color: 'from-blue-100 to-cyan-100',
  },
  {
    id: 'heart-condition',
    title: 'Heart Condition',
    emoji: '❤️',
    steps: [
      {
        number: 1,
        instruction: 'Check for symptoms of heart attack (chest pain, sweating, nausea).',
        imagePath: '/images/firstaid/heart-condition/step1.jpeg',
      },
      {
        number: 2,
        instruction: 'Keep the victim seated and calm.',
        imagePath: '/images/firstaid/heart-condition/step2.jpeg',
      },
      {
        number: 3,
        instruction: 'Loosen tight clothing and ensure fresh air.',
        imagePath: '/images/firstaid/heart-condition/step3.jpeg',
      },
      {
        number: 4,
        instruction: 'Help the victim take prescribed heart medicine if available.',
        imagePath: '/images/firstaid/heart-condition/step4.jpeg',
      },
      {
        number: 5,
        instruction: 'Give aspirin (300 mg) if not allergic.',
        imagePath: '/images/firstaid/heart-condition/step5.jpeg',
      },
      {
        number: 6,
        instruction: 'Keep them calm and comfortable.',
        imagePath: '/images/firstaid/heart-condition/step6.jpeg',
      },
      {
        number: 7,
        instruction: 'Monitor vital signs until help arrives.',
        imagePath: '/images/firstaid/heart-condition/step7.jpeg',
      },
    ],
    color: 'from-red-100 to-rose-100',
  },
  {
    id: 'asthma',
    title: 'Asthma',
    emoji: '🌬️',
    steps: [
      {
        number: 1,
        instruction: 'Reassure the person and keep them upright.',
        imagePath: '/images/firstaid/asthma/step1.jpeg',
      },
      {
        number: 2,
        instruction: 'Encourage slow, steady breaths.',
        imagePath: '/images/firstaid/asthma/step2.jpeg',
      },
      {
        number: 3,
        instruction: 'Help them use their inhaler or spacer.',
        imagePath: '/images/firstaid/asthma/step3.jpeg',
      },
      {
        number: 4,
        instruction: 'Loosen tight clothing.',
        imagePath: '/images/firstaid/asthma/step4.jpeg',
      },
    ],
    color: 'from-teal-100 to-cyan-100',
  },
  {
    id: 'bleeding',
    title: 'Bleeding',
    emoji: '🩸',
    steps: [
      {
        number: 1,
        instruction: 'Apply direct pressure quickly.',
        imagePath: '/images/firstaid/bleeding/step1.jpeg',
      },
      {
        number: 2,
        instruction: 'Raise and restrict movement of the injured limb.',
        imagePath: '/images/firstaid/bleeding/step2.jpeg',
      },
      {
        number: 3,
        instruction: 'Bandage pad firmly in place.',
        imagePath: '/images/firstaid/bleeding/step3.jpeg',
      },
      {
        number: 4,
        instruction: 'Do not remove or cut any foreign object.',
        imagePath: '/images/firstaid/bleeding/step4.jpeg',
      },
      {
        number: 5,
        instruction: 'Apply extra pad if bleeding continues.',
        imagePath: '/images/firstaid/bleeding/step5.jpeg',
      },
      {
        number: 6,
        instruction: 'Reassure the victim and monitor for shock.',
        imagePath: '/images/firstaid/bleeding/step6.jpeg',
      },
      {
        number: 7,
        instruction: 'Seek medical help immediately.',
        imagePath: '/images/firstaid/bleeding/step7.jpeg',
      },
    ],
    color: 'from-red-100 to-orange-100',
  },
  {
    id: 'fractures',
    title: 'Fractures',
    emoji: '🦴',
    steps: [
      {
        number: 1,
        instruction: 'Check for open wounds.',
        imagePath: '/images/firstaid/fractures/step1.jpeg',
      },
      {
        number: 2,
        instruction: 'Support and immobilize the injured limb.',
        imagePath: '/images/firstaid/fractures/step2.jpeg',
      },
      {
        number: 3,
        instruction: 'Make the victim comfortable.',
        imagePath: '/images/firstaid/fractures/step3.jpeg',
      },
      {
        number: 4,
        instruction: 'Treat to reduce shock.',
        imagePath: '/images/firstaid/fractures/step4.jpeg',
      },
      {
        number: 5,
        instruction: 'Monitor vital signs.',
        imagePath: '/images/firstaid/fractures/step5.jpeg',
      },
      {
        number: 6,
        instruction: 'Seek medical attention.',
        imagePath: '/images/firstaid/fractures/step6.jpeg',
      },
    ],
    color: 'from-purple-100 to-violet-100',
  },
]