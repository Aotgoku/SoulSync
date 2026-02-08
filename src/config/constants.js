// Configuration constants for the SoulSync app

export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const ICEBREAKERS = [
  "What's something that made you smile today?",
  "Would you rather travel to the past or the future?",
  "What's your comfort movie?",
  "What's one goal you're working on right now?",
  "Coffee or tea — and why?"
];

export const INTEREST_TAGS = [
  'Grief', 
  'Work Stress', 
  'Anxiety', 
  'Depression', 
  'Parenting', 
  'Loneliness', 
  'Chronic Illness', 
  'LGBTQ+ Support', 
  'Postpartum', 
  'Academic Pressure'
];

export const AVATARS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
];

// Emergency resources
export const EMERGENCY_RESOURCES = [
  // 🇮🇳 India
  {
    name: 'Vandrevala Foundation',
    phone: '9999666555',
    displayPhone: '9999 666 555',
    description: '24/7 free mental health helpline (English, Hindi & more)',
    country: 'India',
    flag: '🇮🇳',
    type: 'call'
  },
  {
    name: 'iCall – TISS',
    phone: '9152987821',
    displayPhone: '9152 987 821',
    description: 'Psychosocial helpline by TISS (Mon-Sat 8am-10pm)',
    country: 'India',
    flag: '🇮🇳',
    type: 'call'
  },
  {
    name: 'AASRA',
    phone: '9820466726',
    displayPhone: '9820 466 726',
    description: '24/7 crisis intervention & suicide prevention',
    country: 'India',
    flag: '🇮🇳',
    type: 'call'
  },
  {
    name: 'National Emergency (Police/Fire/Ambulance)',
    phone: '112',
    displayPhone: '112',
    description: 'Unified emergency number for all emergencies',
    country: 'India',
    flag: '🇮🇳',
    type: 'call'
  },
  {
    name: 'Women Helpline',
    phone: '181',
    displayPhone: '181',
    description: '24/7 women in distress helpline',
    country: 'India',
    flag: '🇮🇳',
    type: 'call'
  },
  // 🇺🇸 USA
  {
    name: 'Suicide & Crisis Lifeline',
    phone: '988',
    displayPhone: '988',
    description: '24/7 free and confidential support',
    country: 'USA',
    flag: '🇺🇸',
    type: 'call'
  },
  {
    name: 'Crisis Text Line',
    phone: '741741',
    displayPhone: 'Text HOME to 741741',
    description: 'Free 24/7 text support',
    country: 'USA',
    flag: '🇺🇸',
    type: 'sms'
  },
  // 🌍 International
  {
    name: 'International Association for Suicide Prevention',
    url: 'https://www.iasp.info/resources/Crisis_Centres/',
    description: 'Find crisis centers worldwide',
    country: 'International',
    flag: '🌍',
    type: 'website'
  },
  {
    name: 'Befrienders Worldwide',
    url: 'https://www.befrienders.org/',
    description: 'Emotional support in 32+ countries',
    country: 'International',
    flag: '🌍',
    type: 'website'
  }
];
