import { AnimationPhase } from './constants'

export const getLogoAnimations = (animationPhase: AnimationPhase) => {
  const baseAnimations = {
    scale: 1,
    rotate: 0,
    y: 0,
    x: 0,
    opacity: 1,
    filter: 'brightness(1) saturate(1) hue-rotate(0deg)',
    borderRadius: '1.5rem'
  }

  switch (animationPhase) {
    case 'entrance':
      return {
        scale: [0, 1.2, 1],
        rotate: [0, 360],
        opacity: [0, 1],
        y: [100, -20, 0],
        filter: 'brightness(1.1) saturate(1.1)'
      }

    case 'breathe':
      return {
        ...baseAnimations,
        scale: [1, 1.05, 1, 1.03, 1],
        y: [0, -5, 0, -3, 0],
        filter: [
          'brightness(1) saturate(1)',
          'brightness(1.05) saturate(1.05)',
          'brightness(1) saturate(1)',
          'brightness(1.03) saturate(1.03)',
          'brightness(1) saturate(1)'
        ]
      }

    case 'pulse':
      return {
        ...baseAnimations,
        scale: [1, 1.1, 1, 1.08, 1],
        filter: [
          'brightness(1) saturate(1)',
          'brightness(1.2) saturate(1.2)',
          'brightness(1) saturate(1)',
          'brightness(1.15) saturate(1.15)',
          'brightness(1) saturate(1)'
        ],
        y: [0, -8, 0, -6, 0]
      }

    case 'swirl':
      return {
        ...baseAnimations,
        scale: [1, 1.2, 1],
        rotate: [0, 360, 720],
        y: [0, -15, 0],
        x: [0, 10, 0]
      }

    case 'dance':
      return {
        ...baseAnimations,
        x: [0, 20, -15, 25, -10, 15, 0],
        y: [0, -10, -20, -5, -25, -2, 0],
        rotate: [0, 15, -10, 20, -8, 12, 0],
        scale: [1, 1.08, 1.03, 1.12, 1.02, 1.06, 1]
      }

    case 'float':
      return {
        ...baseAnimations,
        y: [0, -25, -15, -30, -8, -20, 0],
        x: [0, 8, -5, 12, -3, 8, 0],
        rotate: [0, 20, -15, 25, -10, 15, 0],
        scale: [1, 1.05, 1.02, 1.08, 1.03, 1.06, 1]
      }

    case 'spin':
      return {
        ...baseAnimations,
        rotate: [0, 360, 720],
        scale: [1, 1.3, 1],
        y: [0, -20, 0],
        filter: 'brightness(1.25) saturate(1.35)'
      }

    case 'bounce':
      return {
        ...baseAnimations,
        y: [0, -60, -30, -70, -20, -50, 0],
        scale: [1, 1.25, 1.08, 1.3, 1.05, 1.2, 1],
        rotate: [0, 25, -15, 30, -10, 20, 0]
      }

    case 'glow':
      return {
        ...baseAnimations,
        scale: [1, 1.15, 1.05, 1.2, 1],
        filter: [
          'brightness(1) saturate(1)',
          'brightness(1.4) saturate(1.6) contrast(1.3)',
          'brightness(1.2) saturate(1.3)',
          'brightness(1.5) saturate(1.8) contrast(1.4)',
          'brightness(1) saturate(1)'
        ],
        y: [0, -12, -5, -15, 0]
      }

    case 'rainbow':
      return {
        ...baseAnimations,
        scale: [1, 1.2, 1.1, 1.25, 1],
        filter: [
          'brightness(1.2) saturate(1.5) hue-rotate(0deg)',
          'brightness(1.4) saturate(2) hue-rotate(120deg)',
          'brightness(1.3) saturate(1.8) hue-rotate(240deg)',
          'brightness(1.5) saturate(2.2) hue-rotate(360deg)',
          'brightness(1.2) saturate(1.5) hue-rotate(480deg)'
        ],
        rotate: [0, 90, 180, 270, 360]
      }

    case 'sparkle':
      return {
        ...baseAnimations,
        scale: [1, 1.3, 1.15, 1.35, 1],
        rotate: [0, 45, -30, 60, 0],
        filter: [
          'brightness(1.3) saturate(1.6)',
          'brightness(2) saturate(3) contrast(2)',
          'brightness(1.5) saturate(2)',
          'brightness(2.2) saturate(3.5) contrast(2.5)',
          'brightness(1.3) saturate(1.6)'
        ]
      }

    case 'finale':
      return {
        ...baseAnimations,
        scale: [1, 2.5, 1.8, 3, 1],
        y: [0, -200, -100, -250, 0],
        rotate: [0, 360, 720, 1080, 1440],
        filter: [
          'brightness(2) saturate(3)',
          'brightness(5) saturate(8) contrast(5)',
          'brightness(3) saturate(5)',
          'brightness(6) saturate(10) contrast(6)',
          'brightness(2) saturate(3)'
        ]
      }

    case 'grandfinale':
      return {
        ...baseAnimations,
        scale: [1, 3.5, 2.5, 4, 1],
        y: [0, -300, -150, -400, 0],
        rotate: [0, 540, 1080, 1620, 2160],
        x: [0, 100, -50, 150, 0],
        filter: [
          'brightness(3) saturate(5) hue-rotate(0deg)',
          'brightness(8) saturate(15) contrast(8) hue-rotate(360deg)',
          'brightness(5) saturate(10) hue-rotate(720deg)',
          'brightness(10) saturate(20) contrast(10) hue-rotate(1080deg)',
          'brightness(3) saturate(5) hue-rotate(1440deg)'
        ]
      }

    case 'exit':
      return {
        scale: [1, 0.1],
        opacity: [1, 0],
        rotate: [0, 1800],
        y: [0, -1000],
        filter: 'brightness(10) saturate(20) hue-rotate(3600deg)'
      }

    default:
      return baseAnimations
  }
}

export const getAnimationDuration = (animationPhase: AnimationPhase): number => {
  const durations: Record<AnimationPhase, number> = {
    entrance: 2.5,
    breathe: 3.0,
    pulse: 3.5,
    swirl: 3.2,
    dance: 3.8,
    float: 4.0,
    spin: 3.5,
    bounce: 4.2,
    morph: 3.8,
    glow: 4.0,
    rainbow: 4.5,
    sparkle: 4.8,
    twirl: 4.5,
    levitate: 5.0,
    cascade: 5.2,
    vortex: 5.5,
    crystallize: 5.0,
    explode: 4.8,
    reassemble: 4.5,
    transcend: 6.0,
    finale: 6.5,
    grandfinale: 7.0,
    epicfinale: 8.0,
    exit: 3.0
  }
  
  return durations[animationPhase] || 3.0
}