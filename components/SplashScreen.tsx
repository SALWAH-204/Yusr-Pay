import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { 
  SPLASH_FEATURES, 
  VOICE_MESSAGES, 
  ACT_BACKGROUNDS,
  AnimationPhase,
  ActType 
} from './splash/constants'
import { 
  playVoiceMessage, 
  calculateActProgress
} from './splash/utils'
import { KaabaBackground } from './splash/KaabaBackground'
import { BackgroundEffects } from './splash/BackgroundEffects'
import { LogoSection } from './splash/LogoSection'
import { ProgressSystem } from './splash/ProgressSystem'

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [showLogo, setShowLogo] = useState(true)
  const [showKaaba, setShowKaaba] = useState(false)
  const [currentAct, setCurrentAct] = useState<ActType>('prologue')
  const [showText, setShowText] = useState(false)
  const [textContent, setTextContent] = useState('')
  const [animationPhase, setAnimationPhase] = useState<AnimationPhase>('entrance')
  const [featureIndex, setFeatureIndex] = useState(0)
  const [progressPercent, setProgressPercent] = useState(0)
  const [actProgress, setActProgress] = useState(0)

  useEffect(() => {
    // Show Kaaba background first
    setTimeout(() => setShowKaaba(true), 500)

    // Extended timing with longer logo presentation (3-4 seconds visible)
    const timers = [
      // Prologue Act (0-35s) - Extended for better logo visibility
      setTimeout(() => playWelcomeSound(), 1000),
      setTimeout(() => setAnimationPhase('breathe'), 5000),
      setTimeout(() => setAnimationPhase('pulse'), 8000),
      setTimeout(() => {
        playVoiceMessage(VOICE_MESSAGES[0])
        showTextMessage(VOICE_MESSAGES[0])
      }, 12000),
      setTimeout(() => setAnimationPhase('swirl'), 18000),
      setTimeout(() => {
        playVoiceMessage(VOICE_MESSAGES[1])
        showTextMessage(VOICE_MESSAGES[1])
      }, 25000),
      setTimeout(() => setAnimationPhase('dance'), 30000),
      
      // Introduction Act (35-55s)
      setTimeout(() => {
        setCurrentAct('introduction')
        setAnimationPhase('float')
        playVoiceMessage(VOICE_MESSAGES[2])
        showTextMessage(VOICE_MESSAGES[2])
      }, 35000),
      setTimeout(() => setAnimationPhase('spin'), 40000),
      setTimeout(() => setAnimationPhase('bounce'), 45000),
      setTimeout(() => {
        playVoiceMessage(VOICE_MESSAGES[3])
        showTextMessage(VOICE_MESSAGES[3])
      }, 50000),
      
      // Features Act (55-80s)
      setTimeout(() => {
        setCurrentAct('features')
        setAnimationPhase('glow')
        startFeatureShowcase()
        playVoiceMessage(VOICE_MESSAGES[4])
        showTextMessage(VOICE_MESSAGES[4])
      }, 55000),
      setTimeout(() => setAnimationPhase('rainbow'), 62000),
      setTimeout(() => setAnimationPhase('sparkle'), 68000),
      setTimeout(() => {
        playVoiceMessage(VOICE_MESSAGES[5])
        showTextMessage(VOICE_MESSAGES[5])
      }, 72000),
      
      // Journey Act (80-100s)
      setTimeout(() => {
        setCurrentAct('journey')
        setAnimationPhase('finale')
        playVoiceMessage(VOICE_MESSAGES[6])
        showTextMessage(VOICE_MESSAGES[6])
      }, 80000),
      setTimeout(() => {
        playVoiceMessage(VOICE_MESSAGES[7])
        showTextMessage(VOICE_MESSAGES[7])
      }, 90000),
      
      // Technology Act (100-110s)
      setTimeout(() => {
        setCurrentAct('technology')
        playVoiceMessage(VOICE_MESSAGES[8])
        showTextMessage(VOICE_MESSAGES[8])
      }, 100000),
      
      // Finale Act (110-120s)
      setTimeout(() => {
        setCurrentAct('finale')
        setAnimationPhase('grandfinale')
        playVoiceMessage(VOICE_MESSAGES[9])
        showTextMessage(VOICE_MESSAGES[9])
      }, 110000),
      setTimeout(() => setAnimationPhase('exit'), 116000),
      setTimeout(() => onComplete(), 120000)
    ]

    // Progress and feature rotation timers
    const progressTimer = setInterval(() => {
      setProgressPercent(prev => Math.min(prev + (100/120), 100))
    }, 1000)

    const actProgressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime
      setActProgress(calculateActProgress(elapsed))
    }, 100)

    const featureTimer = setInterval(() => {
      if (currentAct === 'features') {
        setFeatureIndex(prev => (prev + 1) % SPLASH_FEATURES.length)
      }
    }, 3125) // 25000ms / 8 features

    const startTime = Date.now()

    return () => {
      timers.forEach(clearTimeout)
      clearInterval(progressTimer)
      clearInterval(actProgressTimer)
      clearInterval(featureTimer)
    }
  }, [onComplete, currentAct])

  const playWelcomeSound = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('Welcome to YusrPay, your trusted companion for spiritual journeys')
      utterance.rate = 0.85
      utterance.pitch = 1.15
      utterance.volume = 0.9
      
      const voices = speechSynthesis.getVoices()
      const preferredVoice = voices.find(voice => 
        voice.lang.startsWith('en') && 
        (voice.name.includes('Google') || voice.name.includes('Microsoft') || 
         voice.name.includes('Karen') || voice.name.includes('Samantha'))
      )
      if (preferredVoice) {
        utterance.voice = preferredVoice
      }
      
      speechSynthesis.speak(utterance)
    }
  }

  const showTextMessage = (message: string) => {
    setTextContent(message)
    setShowText(true)
    setTimeout(() => setShowText(false), 6000) // Extended display time for better readability
  }

  const startFeatureShowcase = () => {
    setFeatureIndex(0)
    showTextMessage(`Introducing: ${SPLASH_FEATURES[0].title}`)
  }

  const currentFeature = SPLASH_FEATURES[featureIndex]

  return (
    <div className={`min-h-screen bg-gradient-to-b ${ACT_BACKGROUNDS[currentAct]} flex flex-col items-center justify-center relative overflow-hidden transition-all duration-3000`}>
      <KaabaBackground showKaaba={showKaaba} />
      <BackgroundEffects currentAct={currentAct} />
      <LogoSection showLogo={showLogo} animationPhase={animationPhase} />

      {/* Dynamic Text Display */}
      <AnimatePresence>
        {showText && (
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -60, scale: 0.6 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mt-20 text-center px-8 relative z-10"
          >
            <motion.h1
              className={`${
                textContent.includes('Welcome to YusrPay') ? 'text-6xl' : 
                textContent.includes('payments are made much easier') ? 'text-4xl font-bold' : 'text-3xl'
              } font-bold text-white mb-6`}
              animate={{
                textShadow: currentAct === 'finale' ? [
                  '0 0 30px rgba(220, 38, 38, 0.7)',
                  '0 0 80px rgba(251, 191, 36, 1)',
                  '0 0 120px rgba(239, 68, 68, 0.8)',
                  '0 0 100px rgba(245, 101, 101, 1)',
                  '0 0 30px rgba(220, 38, 38, 0.7)'
                ] : [
                  '0 0 25px rgba(0, 191, 255, 0.6)',
                  '0 0 80px rgba(255, 215, 0, 1)',
                  '0 0 120px rgba(255, 105, 180, 0.9)',
                  '0 0 100px rgba(0, 191, 255, 1)',
                  '0 0 25px rgba(0, 191, 255, 0.6)'
                ],
                scale: [1, 1.08, 1.04, 1.1, 1],
                y: [0, -12, -6, -15, 0]
              }}
              transition={{
                duration: currentAct === 'finale' ? 1.5 : 4,
                repeat: 1,
                ease: "easeInOut"
              }}
            >
              {textContent}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feature Showcase */}
      {currentAct === 'features' && (
        <motion.div
          className="absolute bottom-28 left-1/2 transform -translate-x-1/2 text-center z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 min-w-96"
            animate={{
              scale: [1, 1.03, 1],
              boxShadow: [
                '0 0 20px rgba(255, 255, 255, 0.1)',
                '0 0 40px rgba(0, 191, 255, 0.3)',
                '0 0 20px rgba(255, 255, 255, 0.1)'
              ]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="text-4xl mb-4">{currentFeature.icon}</div>
            <h3 className="text-xl font-bold text-white mb-3">{currentFeature.title}</h3>
            <p className="text-white/80 text-sm">{currentFeature.description}</p>
          </motion.div>
        </motion.div>
      )}

      <ProgressSystem 
        currentAct={currentAct}
        progressPercent={progressPercent}
        actProgress={actProgress}
      />
    </div>
  )
}