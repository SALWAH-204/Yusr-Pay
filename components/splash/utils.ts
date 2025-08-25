export const playVoiceMessage = (message: string, delay: number = 500) => {
  if ('speechSynthesis' in window) {
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(message)
      utterance.rate = 0.8 // Slower for better comprehension
      utterance.pitch = 1.1
      utterance.volume = 0.9
      
      const voices = speechSynthesis.getVoices()
      const preferredVoice = voices.find(voice => 
        voice.lang.startsWith('en') && 
        (voice.name.includes('Google') || voice.name.includes('Microsoft') || 
         voice.name.includes('Karen') || voice.name.includes('Daniel') || voice.name.includes('Samantha'))
      )
      if (preferredVoice) {
        utterance.voice = preferredVoice
      }
      
      speechSynthesis.speak(utterance)
    }, delay)
  }
}

export const calculateActProgress = (elapsed: number) => {
  let currentActStartTime = 0
  let actDuration = 25000 // Default for prologue
  
  if (elapsed >= 105000) {
    currentActStartTime = 105000
    actDuration = 15000 // Finale
  } else if (elapsed >= 90000) {
    currentActStartTime = 90000
    actDuration = 15000 // Technology
  } else if (elapsed >= 70000) {
    currentActStartTime = 70000
    actDuration = 20000 // Journey
  } else if (elapsed >= 45000) {
    currentActStartTime = 45000
    actDuration = 25000 // Features
  } else if (elapsed >= 25000) {
    currentActStartTime = 25000
    actDuration = 20000 // Introduction
  }
  
  const actElapsed = elapsed - currentActStartTime
  return Math.min((actElapsed / actDuration) * 100, 100)
}

export const generateQRCodeSVG = (data: string, size: number = 200) => {
  const cellSize = size / 25
  const pattern = Array.from({ length: 25 }, () => 
    Array.from({ length: 25 }, () => Math.random() > 0.5 ? 1 : 0)
  )

  return (
    <svg width={size} height={size} className="border-2 border-gray-200 rounded-lg">
      <rect width={size} height={size} fill="white" />
      {pattern.map((row, i) =>
        row.map((cell, j) => (
          <rect
            key={`${i}-${j}`}
            x={j * cellSize}
            y={i * cellSize}
            width={cellSize}
            height={cellSize}
            fill={cell ? '#001F3F' : 'white'}
          />
        ))
      )}
    </svg>
  )
}

export const getParticleBackgrounds = (currentAct: string, isFinale: boolean) => {
  if (isFinale) {
    return [
      'radial-gradient(circle at 20% 30%, rgba(220, 38, 38, 0.2) 0%, transparent 50%)',
      'radial-gradient(circle at 80% 70%, rgba(251, 191, 36, 0.25) 0%, transparent 50%)',
      'radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.3) 0%, transparent 50%)',
      'radial-gradient(circle at 30% 80%, rgba(245, 101, 101, 0.22) 0%, transparent 50%)',
    ]
  }
  
  return [
    'radial-gradient(circle at 15% 25%, rgba(0, 191, 255, 0.15) 0%, transparent 50%)',
    'radial-gradient(circle at 85% 75%, rgba(0, 191, 255, 0.2) 0%, transparent 50%)',
    'radial-gradient(circle at 50% 15%, rgba(255, 215, 0, 0.18) 0%, transparent 50%)',
    'radial-gradient(circle at 25% 85%, rgba(0, 191, 255, 0.22) 0%, transparent 50%)',
    'radial-gradient(circle at 75% 25%, rgba(255, 105, 180, 0.15) 0%, transparent 50%)',
    'radial-gradient(circle at 40% 60%, rgba(0, 191, 255, 0.25) 0%, transparent 50%)',
  ]
}

export const getParticleColors = (currentAct: string, index: number) => {
  if (currentAct === 'finale') {
    const colors = [
      'rgba(220, 38, 38, 0.6)',
      'rgba(251, 191, 36, 0.5)', 
      'rgba(239, 68, 68, 0.4)',
      'rgba(245, 101, 101, 0.5)',
      'rgba(255, 255, 255, 0.3)'
    ]
    return colors[index % colors.length]
  }
  
  const colors = [
    'rgba(0, 191, 255, 0.5)',
    'rgba(255, 215, 0, 0.4)',
    'rgba(255, 105, 180, 0.4)',
    'rgba(147, 51, 234, 0.4)',
    'rgba(34, 197, 94, 0.4)',
    'rgba(255, 255, 255, 0.3)'
  ]
  return colors[index % colors.length]
}

export const getOrbitalRingColors = (currentAct: string, index: number) => {
  if (currentAct === 'finale') {
    const colors = [
      'rgba(220, 38, 38, 0.2)',
      'rgba(251, 191, 36, 0.18)',
      'rgba(239, 68, 68, 0.15)',
      'rgba(245, 101, 101, 0.12)'
    ]
    return colors[index % colors.length]
  }
  
  const colors = [
    'rgba(0, 191, 255, 0.18)',
    'rgba(255, 215, 0, 0.15)',
    'rgba(255, 105, 180, 0.12)',
    'rgba(147, 51, 234, 0.1)',
    'rgba(34, 197, 94, 0.08)'
  ]
  return colors[index % colors.length]
}