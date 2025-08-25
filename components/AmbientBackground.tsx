import React from 'react'
import { motion } from 'motion/react'

interface AmbientBackgroundProps {
  variant?: 'intro' | 'dashboard'
  className?: string
}

export function AmbientBackground({ variant = 'dashboard', className = '' }: AmbientBackgroundProps) {
  const isIntro = variant === 'intro'
  
  return (
    <div className={`absolute inset-0 ${className}`}>
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#001F3F] to-[#003366]" />
      
      {/* Islamic geometric pattern overlay */}
      <div className={`absolute inset-0 ${isIntro ? 'opacity-15' : 'opacity-8'}`}>
        <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="islamicPattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              {/* 8-pointed star pattern */}
              <g transform="translate(60,60)">
                <polygon 
                  points="0,-30 7,-7 30,0 7,7 0,30 -7,7 -30,0 -7,-7" 
                  fill="rgba(0, 191, 255, 0.12)" 
                  stroke="rgba(255, 215, 0, 0.15)" 
                  strokeWidth="0.5"
                />
                <polygon 
                  points="0,-20 5,-5 20,0 5,5 0,20 -5,5 -20,0 -5,-5" 
                  fill="rgba(255, 215, 0, 0.08)" 
                  stroke="rgba(0, 191, 255, 0.1)" 
                  strokeWidth="0.3"
                />
              </g>
              
              {/* Connecting geometric lines */}
              <path 
                d="M0,60 L120,60 M60,0 L60,120 M20,20 L100,100 M100,20 L20,100 M0,30 L120,30 M0,90 L120,90 M30,0 L30,120 M90,0 L90,120" 
                stroke="rgba(0, 191, 255, 0.06)" 
                strokeWidth="0.5"
                strokeDasharray="2,4"
              />
            </pattern>
            
            {/* Subtle gradient overlay */}
            <radialGradient id="ambientGlow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="rgba(0, 191, 255, 0.05)" />
              <stop offset="70%" stopColor="rgba(255, 215, 0, 0.03)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          
          <rect width="100%" height="100%" fill="url(#islamicPattern)" />
          <rect width="100%" height="100%" fill="url(#ambientGlow)" />
        </svg>
      </div>

      {/* Subtle calligraphic elements - only for intro */}
      {isIntro && (
        <div className="absolute inset-0 flex items-center justify-center opacity-4">
          <div className="text-[280px] text-white/8 font-serif transform rotate-12 select-none">
            ﷽
          </div>
        </div>
      )}

      {/* Animated ambient light effect */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 30% 70%, rgba(0, 191, 255, 0.04) 0%, transparent 50%)',
            'radial-gradient(circle at 70% 30%, rgba(255, 215, 0, 0.06) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 50%, rgba(0, 191, 255, 0.04) 0%, transparent 50%)',
          ]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Subtle floating particles effect - only for intro */}
      {isIntro && (
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 50,
                opacity: 0
              }}
              animate={{
                y: -50,
                opacity: [0, 0.6, 0],
                x: Math.random() * window.innerWidth
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                delay: i * 3,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}