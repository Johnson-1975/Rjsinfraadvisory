import type { Variants, Transition } from "framer-motion";

/* ─── EASING CURVES ─── */
export const easePremium: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const easeSmooth: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const easeSnap: [number, number, number, number] = [0.76, 0, 0.24, 1];

/* ─── TRANSITION PRESETS ─── */
export const motionTransition = {
  quick: { duration: 0.38, ease: easePremium } as Transition,
  base: { duration: 0.65, ease: easeSmooth } as Transition,
  slow: { duration: 0.95, ease: easeSmooth } as Transition,
  spring: { type: "spring", stiffness: 170, damping: 24, mass: 0.95 } as Transition,
  springSnappy: { type: "spring", stiffness: 320, damping: 28, mass: 0.7 } as Transition,
};

/* ─── BASIC VARIANTS ─── */
export function fadeInUp(distance = 24): Variants {
  return {
    hidden: { opacity: 0, y: distance, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: easeSmooth },
    },
  };
}

export function fadeInScale(distance = 30): Variants {
  return {
    hidden: { opacity: 0, y: distance, scale: 0.92, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: easeSmooth },
    },
  };
}

export function fadeInBlur(): Variants {
  return {
    hidden: { opacity: 0, filter: "blur(12px)", scale: 0.96 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      transition: { duration: 0.9, ease: easeSmooth },
    },
  };
}

/* ─── STAGGER CONTAINERS ─── */
export function staggerContainer(staggerChildren = 0.08, delayChildren = 0): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
        ease: easeSmooth,
      },
    },
  };
}

/* ─── DEPTH REVEAL (slide + blur + scale) ─── */
export function depthRevealUp(): Variants {
  return {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.88,
      filter: "blur(16px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: easeSmooth },
    },
  };
}

export function depthRevealLeft(): Variants {
  return {
    hidden: {
      opacity: 0,
      x: 60,
      scale: 0.88,
      filter: "blur(16px)",
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: easeSmooth },
    },
  };
}

/* ─── HERO CHARACTER STAGGER ─── */
export function heroCharacterStagger(): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.025,
        delayChildren: 0.1,
      },
    },
  };
}

export function heroCharacter(): Variants {
  return {
    hidden: {
      opacity: 0,
      y: 80,
      rotateX: -45,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: easeSmooth },
    },
  };
}

/* ─── SCROLL SECTION REVEAL (layered: slide + fade + blur) ─── */
export function sectionReveal(delay = 0): Variants {
  return {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.95,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.85,
        ease: easeSmooth,
        delay,
      },
    },
  };
}

/* ─── CARD STAGGER WITH DEPTH ─── */
export function cardStagger(staggerDelay = 0.1): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.15,
      },
    },
  };
}

export function cardItem(): Variants {
  return {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.9,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.65, ease: easeSmooth },
    },
  };
}
