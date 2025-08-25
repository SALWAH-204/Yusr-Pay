import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import yusrPayLogo from 'figma:asset/4e0b85f433b22c71d42bbe08820fea807b479155.png'
import kaabaImage from 'figma:asset/7289e0890a545d135cad8b6480c77bdce1654320.png'

export function LoadingScreen() {
  const [showLogo, setShowLogo] = useState(false)
  const [showText, setShowText] = useState(false)
  const [showKaaba, setShowKaaba] = useState(false)

  useEffect(() => {
    // Play welcome sound
    playWelcomeSound()
    
    const timer1 = setTimeout(() => {
      setShowKaaba(true)
    }, 500)

    const timer2 = setTimeout(() => {
      setShowLogo(true)
    }, 1000)

    const timer3 = setTimeout(() => {
      setShowText(true)
    }, 2500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  const playWelcomeSound = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('Welcome to YusrPay')
      utterance.rate = 0.9
      utterance.pitch = 1.2
      utterance.volume = 0.8
      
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001F3F] via-[#002E5D] to-[#004080] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Animation */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(0, 191, 255, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255, 215, 0, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 20%, rgba(255, 105, 180, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(0, 191, 255, 0.12) 0%, transparent 50%)',
          ]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Kaaba Background Image */}
      <AnimatePresence>
        {showKaaba && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.15, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={kaabaImage}
              alt="Holy Kaaba"
              className="w-full h-full object-cover object-center"
              style={{ filter: 'brightness(0.3) contrast(1.2)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Particle System */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/20"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
            }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 20,
            }}
            animate={{
              y: -20,
              x: Math.random() * window.innerWidth + Math.sin(Date.now() * 0.001 + i) * 100,
              opacity: [0, 1, 0.8, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {/* Orbital Rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-white/20 rounded-full"
            style={{
              width: 200 + i * 80,
              height: 200 + i * 80,
            }}
            animate={{
              rotate: i % 2 === 0 ? [0, 360] : [360, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Main Logo Animation */}
      <div className="relative z-10 flex flex-col items-center">
        <AnimatePresence>
          {showLogo && (
            <motion.div
              initial={{ 
                scale: 0,
                rotate: -180,
                opacity: 0,
                y: 50
              }}
              animate={{ 
                scale: [0, 1.3, 1.1, 1.2, 1],
                rotate: [0, 360, 720, 1080],
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 4,
                ease: [0.25, 0.1, 0.25, 1],
                times: [0, 0.3, 0.6, 0.8, 1]
              }}
              className="relative"
            >
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(0, 191, 255, 0.3)',
                    '0 0 60px rgba(0, 191, 255, 0.8)',
                    '0 0 100px rgba(255, 215, 0, 1)',
                    '0 0 80px rgba(0, 191, 255, 0.9)',
                    '0 0 40px rgba(0, 191, 255, 0.5)',
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Pulse Rings */}
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 border-4 rounded-3xl"
                  style={{
                    borderColor: i % 2 === 0 ? 'rgba(0, 191, 255, 0.4)' : 'rgba(255, 215, 0, 0.4)'
                  }}
                  animate={{
                    scale: [1, 3.5 + i * 0.3],
                    opacity: [0.8, 0],
                    borderWidth: [4, 1],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeOut"
                  }}
                />
              ))}

              {/* Logo Container */}
              <motion.div
                className="relative w-40 h-40 bg-white rounded-3xl p-8 shadow-2xl overflow-hidden"
                animate={{
                  rotate: [0, 10, -5, 8, -3, 5, 0],
                  scale: [1, 1.02, 0.98, 1.01, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  animate={{
                    background: [
                      'linear-gradient(45deg, #00BFFF 0%, transparent 50%)',
                      'linear-gradient(135deg, #FFD700 0%, transparent 50%)',
                      'linear-gradient(225deg, #FF69B4 0%, transparent 50%)',
                      'linear-gradient(315deg, #00BFFF 0%, transparent 50%)',
                    ]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />

                {/* Logo Image */}
                <motion.img 
                  src={yusrPayLogo}
                  alt="YusrPay Logo" 
                  className="w-full h-full object-contain relative z-10"
                  animate={{
                    filter: [
                      'brightness(1) contrast(1)',
                      'brightness(1.1) contrast(1.1)',
                      'brightness(1.2) contrast(1.2)',
                      'brightness(1.1) contrast(1.1)',
                      'brightness(1) contrast(1)',
                    ]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>

              {/* Sparkle Effects */}
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-white"
                  style={{
                    width: Math.random() * 8 + 4,
                    height: Math.random() * 8 + 4,
                  }}
                  initial={{
                    x: 80,
                    y: 80,
                    scale: 0
                  }}
                  animate={{
                    x: 80 + Math.cos(i * 22.5 * Math.PI / 180) * (120 + Math.random() * 60),
                    y: 80 + Math.sin(i * 22.5 * Math.PI / 180) * (120 + Math.random() * 60),
                    scale: [0, 1.5, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: 1 + i * 0.1,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Welcome Text */}
        <AnimatePresence>
          {showText && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="mt-12 text-center"
            >
              <motion.h1
                className="text-4xl font-bold text-white mb-4"
                animate={{
                  textShadow: [
                    '0 0 10px rgba(0, 191, 255, 0.5)',
                    '0 0 30px rgba(0, 191, 255, 0.8)',
                    '0 0 50px rgba(255, 215, 0, 1)',
                    '0 0 30px rgba(0, 191, 255, 0.8)',
                    '0 0 10px rgba(0, 191, 255, 0.5)',
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Welcome to YusrPay
              </motion.h1>
              
              <motion.p
                className="text-white/80 text-lg font-medium"
                animate={{
                  opacity: [0.8, 1, 0.9, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Your trusted companion for Hajj and Umrah
              </motion.p>

              {/* Loading indicator */}
              <motion.div
                className="mt-8 flex justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
              >
                <div className="flex space-x-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-3 h-3 bg-[#00BFFF] rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Islamic Pattern */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#001F3F]/50 to-transparent flex items-center justify-center">
        <motion.div
          className="flex space-x-4 text-[#00BFFF]/30"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <span className="text-2xl">☪</span>
          <span className="text-lg">•</span>
          <span className="text-2xl">🕌</span>
          <span className="text-lg">•</span>
          <span className="text-2xl">☪</span>
        </motion.div>
      </div>
    </div>
  )
}