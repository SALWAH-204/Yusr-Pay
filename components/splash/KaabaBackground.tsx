import React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import kaabaImage from 'figma:asset/7289e0890a545d135cad8b6480c77bdce1654320.png'

interface KaabaBackgroundProps {
  showKaaba: boolean
}

export function KaabaBackground({ showKaaba }: KaabaBackgroundProps) {
  return (
    <AnimatePresence>
      {showKaaba && (
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={kaabaImage}
            alt="Holy Kaaba"
            className="w-full h-full object-cover object-center"
            style={{ filter: 'brightness(0.3) contrast(1.2) saturate(1.1)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#001F3F]/20 to-[#001F3F]/40" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}