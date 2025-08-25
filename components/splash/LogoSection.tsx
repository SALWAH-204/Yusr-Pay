import React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import yusrPayLogo from 'figma:asset/4e0b85f433b22c71d42bbe08820fea807b479155.png'
import { AnimationPhase } from './constants'
import { getLogoAnimations, getAnimationDuration } from './animations'

interface LogoSectionProps {
  showLogo: boolean
  animationPhase: AnimationPhase
}

export function LogoSection({ showLogo, animationPhase }: LogoSectionProps) {
  return (
    <AnimatePresence>
      {showLogo && (
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -360 }}
          animate={getLogoAnimations(animationPhase)}
          exit={{ 
            scale: 0.05, 
            opacity: 0, 
            rotate: 7200,
            y: -2000,
            filter: 'brightness(50) saturate(100) hue-rotate(7200deg)'
          }}
          transition={{
            duration: getAnimationDuration(animationPhase),
            ease: ['bounce', 'dance', 'float'].includes(animationPhase) ? "easeOut" : "easeInOut"
          }}
          className="relative z-10"
        >
          {/* Enhanced Logo Container */}
          <motion.div
            className="relative w-56 h-56 bg-white rounded-3xl p-10 shadow-2xl overflow-hidden"
            animate={{
              boxShadow: [
                '0 20px 50px rgba(0, 0, 0, 0.3)',
                '0 40px 120px rgba(0, 191, 255, 0.9)',
                '0 30px 80px rgba(255, 215, 0, 0.7)',
                '0 50px 150px rgba(255, 105, 180, 0.8)',
                '0 35px 100px rgba(0, 191, 255, 1)',
                '0 20px 50px rgba(0, 0, 0, 0.3)'
              ]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.img 
              src={yusrPayLogo}
              alt="YusrPay Logo" 
              className="w-full h-full object-contain relative z-10"
              animate={{
                filter: animationPhase === 'entrance' ? 
                  'brightness(1.1) saturate(1.1)' : 
                  'brightness(1) saturate(1)'
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}