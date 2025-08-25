export const SPLASH_FEATURES = [
  { title: 'Digital Wallet', description: 'Secure payments at your fingertips', icon: '💳' },
  { title: 'AI Assistant', description: 'Mr. Yusr guides your journey', icon: '🤖' },
  { title: 'Contactless Payments', description: 'NFC & QR code technology', icon: '📱' },
  { title: 'Multi-Currency', description: 'Support for global currencies', icon: '💰' },
  { title: 'Location Services', description: 'Find nearby Hajj & Umrah services', icon: '🗺️' },
  { title: 'Group Management', description: 'Coordinate with your Hamla', icon: '👥' },
  { title: 'Prayer Times', description: 'Never miss a prayer', icon: '🕌' },
  { title: 'Emergency Support', description: '24/7 assistance available', icon: '🆘' }
]

export const VOICE_MESSAGES = [
  "Welcome to YusrPay!",
  "Where payments are made much easier.",
  "Your trusted companion for Hajj and Umrah.",
  "Featuring secure digital wallet technology.",
  "With AI-powered assistance from Mr. Yusr.",
  "Supporting contactless payments everywhere.",
  "Connecting pilgrims across the holy cities.",
  "Your spiritual journey begins here.",
  "Preparing your digital experience.",
  "Ready for your sacred journey!"
]

export const SPLASH_TIMING = {
  TOTAL_DURATION: 120000, // 2 minutes
  ACTS: {
    PROLOGUE: { start: 0, duration: 25000 },
    INTRODUCTION: { start: 25000, duration: 20000 },
    FEATURES: { start: 45000, duration: 25000 },
    JOURNEY: { start: 70000, duration: 20000 },
    TECHNOLOGY: { start: 90000, duration: 15000 },
    FINALE: { start: 105000, duration: 15000 }
  },
  VOICE_TIMINGS: [10000, 18000, 40000, 60000, 85000, 105000],
  ANIMATION_PHASES: [3000, 6000, 14000, 22000, 30000, 35000, 50000, 55000, 65000, 75000, 80000, 95000, 100000, 110000, 116000],
  FEATURE_ROTATION_INTERVAL: 3125 // 25000ms / 8 features
}

export const ACT_BACKGROUNDS = {
  prologue: 'from-[#001F3F] to-[#003366]',
  introduction: 'from-[#001F3F] via-[#002E5D] to-[#004080]',
  features: 'from-[#1a0b3d] via-[#2d1b69] to-[#4c1d95]',
  journey: 'from-[#0f172a] via-[#1e293b] to-[#334155]',
  technology: 'from-[#0a0a23] via-[#16213e] to-[#0f3460]',
  finale: 'from-[#450a0a] via-[#7c2d12] to-[#dc2626]'
}

export const ACT_DESCRIPTIONS = {
  prologue: 'Awakening YusrPay...',
  introduction: 'Introducing your companion...',
  features: 'Showcasing powerful features...',
  journey: 'Preparing your spiritual journey...',
  technology: 'Loading advanced technology...',
  finale: 'Ready for your adventure!'
}

export type AnimationPhase = 
  'entrance' | 'breathe' | 'pulse' | 'swirl' | 'dance' | 'float' | 'spin' | 'bounce' | 
  'morph' | 'glow' | 'rainbow' | 'sparkle' | 'twirl' | 'levitate' | 'cascade' | 
  'vortex' | 'crystallize' | 'explode' | 'reassemble' | 'transcend' | 'finale' | 
  'grandfinale' | 'epicfinale' | 'exit'

export type ActType = 'prologue' | 'introduction' | 'features' | 'journey' | 'technology' | 'finale'