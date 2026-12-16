import { gsap } from 'gsap'

export function useGsapTransition() {
  const { isTablet } = useWindowSize()

  const getVarsPercent = value => {
    const vars = {}
    vars.yPercent = -value

    // Hack pour garder le centrage en desktop
    vars.x = 0
    vars.xPercent = -50

    return vars
  }

  const onBeforeEnter = el => {
    if (isTablet.value) {
      gsap.set(el, { y: -10, opacity: 0 })
    } else {
      gsap.set(el, { ...getVarsPercent(100), opacity: 0 })
    }
  }

  const onEnter = (el, done) => {
    if (isTablet.value) {
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: done,
      })
    } else {
      gsap.to(el, {
        ...getVarsPercent(0),
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        onComplete: done,
      })
    }
  }

  const onLeave = (el, done) => {
    if (isTablet.value) {
      gsap.to(el, {
        y: -10,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: done,
      })
    } else {
      gsap.to(el, {
        ...getVarsPercent(100),
        opacity: 0,
        duration: 0.6,
        ease: 'power3.in',
        onComplete: done,
      })
    }
  }

  return {
    getVarsPercent,
    onBeforeEnter,
    onEnter,
    onLeave,
  }
}
