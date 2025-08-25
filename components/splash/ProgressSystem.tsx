import React from 'react'
import { motion } from 'motion/react'
import { Clock } from 'lucide-react'
import { ActType, ACT_DESCRIPTIONS } from './constants'

interface ProgressSystemProps {
  currentAct: ActType
  progressPercent: number
  actProgress: number
}

export function ProgressSystem({ currentAct, progressPercent, actProgress }: ProgressSystemProps) {
  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-96 z-10">
      <div className="text-center mb-4">
        <motion.p
          className="text-white/90 text-lg font-medium mb-2"
          animate={{
            opacity: [0.7, 1, 0.7],
            scale: [1, 1.02, 1]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {ACT_DESCRIPTIONS[currentAct]}
        </motion.p>
        
        <div className="flex justify-center items-center space-x-3 mb-3">
          <div className="text-xs text-white/60 font-medium uppercase tracking-wider">
            {currentAct} Act
          </div>
          <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white/60 rounded-full"
              animate={{ width: `${actProgress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <div className="text-xs text-white/60">
            {Math.floor(actProgress)}%
          </div>
        </div>
      </div>
      
      <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm border border-white/30">
        <motion.div
          className={`h-full bg-gradient-to-r ${
            currentAct === 'finale' ? 
            'from-[#dc2626] via-[#fbbf24] to-[#ef4444]' :
            'from-[#00BFFF] via-[#FFD700] via-[#FF69B4] to-[#9333ea]'
          } rounded-full relative overflow-hidden`}
          initial={{ width: "0%" }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full"
            animate={{
              x: ["-100%", "200%"]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </div>
      
      <div className="flex justify-between text-xs text-white/60 mt-2">
        <span>0:00</span>
        <span>{Math.floor(progressPercent * 1.2)}s / 120s</span>
      </div>
    </div>
  )
}