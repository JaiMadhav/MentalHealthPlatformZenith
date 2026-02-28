export interface Emotion {
  id: string
  name: string
  emoji: string
  about: string
  strategies: string[]
  activity: {
    name: string
    emoji: string
    description: string
    action: {
      type: 'route' | 'modal' | 'external'
      path?: string
      label: string
    }
  }
  color: string
}

export const emotions: Emotion[] = [
  {
    id: 'anxiety',
    name: 'Anxiety',
    emoji: '😰',
    about: 'A feeling of unease, nervousness, or fear about future events — often caused by uncertainty or overthinking outcomes.',
    strategies: [
      'Practice deep, slow breathing (4 seconds inhale, 4 hold, 6 exhale).',
      'Reduce caffeine and overstimulation.',
      'Use grounding techniques to stay present.',
    ],
    activity: {
      name: '5-4-3-2-1 Grounding Technique',
      emoji: '',
      description: 'Identify 5 things you can see, 4 you can feel, 3 you can hear, 2 you can smell, 1 you can taste.',
      action: {
        type: 'route',
        path: '/grounding',
        label: 'Open interactive grounding screen',
      },
    },
    color: 'from-blue-100 to-blue-200',
  },
  {
    id: 'fear',
    name: 'Fear',
    emoji: '😨',
    about: 'Response to perceived danger or uncertainty.',
    strategies: [
      'Identify the fear clearly.',
      'Face it gradually in small, safe steps.',
      'Replace "what if" with "even if."',
    ],
    activity: {
      name: 'Fear Reflection Exercise',
      emoji: '',
      description: 'Write: "I am afraid of [specific fear] because [reason]." Then identify one fact that demonstrates your ability to handle challenges.',
      action: {
        type: 'modal',
        label: 'Open journal screen',
      },
    },
    color: 'from-red-100 to-red-200',
  },
  {
    id: 'stress',
    name: 'Stress',
    emoji: '😓',
    about: 'A response to pressure or overwhelming tasks.',
    strategies: [
      'Break large tasks into smaller steps.',
      'Schedule rest intentionally.',
      'Move your body to release tension.',
    ],
    activity: {
      name: 'Stress Assessment',
      emoji: '',
      description: 'Write down all stressors, identify what you can control, and acknowledge what is beyond your control.',
      action: {
        type: 'modal',
        label: 'Open note input modal',
      },
    },
    color: 'from-purple-100 to-purple-200',
  },
  {
    id: 'shock',
    name: 'Shock',
    emoji: '😳',
    about: 'Emotional numbness or disbelief after distressing news.',
    strategies: [
      'Focus on physical grounding (eat, rest, breathe).',
      'Avoid big decisions.',
      'Seek comfort from safe people.',
    ],
    activity: {
      name: 'Safety Resource List',
      emoji: '',
      description: 'Identify and list three trusted people or safe activities you can turn to for support.',
      action: {
        type: 'modal',
        label: 'Open "Safe People & Places" page',
      },
    },
    color: 'from-gray-100 to-gray-200',
  },
  {
    id: 'sadness',
    name: 'Sadness',
    emoji: '😢',
    about: 'Emotional heaviness caused by loss or disconnection.',
    strategies: [
      'Allow yourself to feel and express it.',
      'Connect with people or comforting music.',
      'Do small acts of self-care.',
    ],
    activity: {
      name: 'Emotional Release Through Music',
      emoji: '',
      description: 'Listen to music that resonates with your current emotional state to facilitate processing.',
      action: {
        type: 'route',
        path: '/comfort',
        label: 'Open calming playlist section',
      },
    },
    color: 'from-blue-100 to-indigo-200',
  },
  {
    id: 'grief',
    name: 'Grief',
    emoji: '💔',
    about: 'Emotional pain after loss.',
    strategies: [
      'Accept there\'s no fixed timeline.',
      'Honor memories.',
      'Share your story.',
    ],
    activity: {
      name: 'Memorial Reflection',
      emoji: '',
      description: 'Create a quiet moment to reflect and write about one meaningful aspect or lesson from what you have lost.',
      action: {
        type: 'modal',
        label: 'Launch candle animation',
      },
    },
    color: 'from-gray-200 to-gray-300',
  },
  {
    id: 'overwhelm',
    name: 'Overwhelm',
    emoji: '😵',
    about: 'Feeling unable to cope with too many demands or tasks.',
    strategies: [
      'Break tasks into smaller steps.',
      'Focus on one thing at a time.',
      'Ask for help when needed.',
    ],
    activity: {
      name: 'Priority Assessment',
      emoji: '',
      description: 'Pause, take deep breaths, and identify your top three priorities to focus on.',
      action: {
        type: 'route',
        path: '/breathe',
        label: 'Open breathing exercise',
      },
    },
    color: 'from-pink-100 to-rose-200',
  },
  {
    id: 'loneliness',
    name: 'Loneliness',
    emoji: '😞',
    about: 'Feeling disconnected or isolated from others.',
    strategies: [
      'Reach out to one person today.',
      'Join a community or group activity.',
      'Practice self-compassion and self-care.',
    ],
    activity: {
      name: 'Connection Exercise',
      emoji: '',
      description: 'Identify one person you can reach out to and take action to connect with them.',
      action: {
        type: 'modal',
        label: 'Open connection helper',
      },
    },
    color: 'from-purple-100 to-violet-200',
  },
]

