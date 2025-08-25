import React from 'react'
import { motion } from 'motion/react'
import { ActType } from './constants'
import { getParticleBackgrounds, getParticleColors, getOrbitalRingColors } from './utils'

interface BackgroundEffectsProps {
  currentAct: ActType
}

export function BackgroundEffects({ currentAct }: BackgroundEffectsProps) {
  return (
    <>
      {/* Enhanced Background Animations */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: getParticleBackgrounds(currentAct, currentAct === 'finale')
        }}
        transition={{
          duration: currentAct === 'finale' ? 3 : 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Enhanced Particle System */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: currentAct === 'finale' ? 120 : 80 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 8 + 3,
              height: Math.random() * 8 + 3,
              backgroundColor: getParticleColors(currentAct, i)
            }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 30,
              scale: Math.random() * 0.8 + 0.3,
            }}
            animate={{
              y: -50,
              x: Math.random() * window.innerWidth + Math.sin(Date.now() * 0.001 + i) * 150,
              scale: [0.3, 2, 1, 1.8, 0.5, 1.5, 0.3],
              opacity: [0, 1, 0.8, 1, 0.6, 0.9, 0],
              rotate: [0, 360, 720, 1080, 1440, 1800, 2160]
            }}
            transition={{
              duration: Math.random() * 10 + 8,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {/* Orbital Ring Systems */}
      <div className="absolute inset-0 flex items-center justify-center">
        {Array.from({ length: currentAct === 'finale' ? 8 : 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute border rounded-full"
            style={{
              width: 250 + i * 120,
              height: 250 + i * 120,
              borderColor: getOrbitalRingColors(currentAct, i),
              borderWidth: 2 + i * 0.5
            }}
            animate={{
              rotate: i % 3 === 0 ? [0, 360] : i % 3 === 1 ? [360, 0] : [0, -360],
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.6, 0.1]
            }}
            transition={{
              duration: 10 + i * 3,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1
            }}
          />
        ))}
      </div>

      {/* Enhanced Ambient Effects */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: currentAct === 'finale' ? [
            'radial-gradient(ellipse at center, rgba(220, 38, 38, 0.12) 0%, transparent 70%)',
            'radial-gradient(ellipse at center, rgba(251, 191, 36, 0.15) 0%, transparent 70%)',
            'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.1) 0%, transparent 70%)',
            'radial-gradient(ellipse at center, rgba(245, 101, 101, 0.13) 0%, transparent 70%)'
          ] : [
            'radial-gradient(ellipse at center, rgba(0, 191, 255, 0.1) 0%, transparent 70%)',
            'radial-gradient(ellipse at center, rgba(255, 215, 0, 0.12) 0%, transparent 70%)',
            'radial-gradient(ellipse at center, rgba(255, 105, 180, 0.08) 0%, transparent 70%)',
            'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.06) 0%, transparent 70%)',
            'radial-gradient(ellipse at center, rgba(34, 197, 94, 0.04) 0%, transparent 70%)'
          ]
        }}
        transition={{
          duration: currentAct === 'finale' ? 2.5 : 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </>
  )
}