import type { Variants } from "framer-motion";

export const easePremium: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const motionTransition = {
  quick: { duration: 0.25, ease: easePremium },
  base: { duration: 0.45, ease: easePremium },
  slow: { duration: 0.6, ease: easePremium }
};

export function fadeInUp(distance = 16): Variants {
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: motionTransition.base
    }
  };
}

export function staggerContainer(staggerChildren = 0.08): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        ...motionTransition.base,
        staggerChildren
      }
    }
  };
}

export function fadeInScale(distance = 20): Variants {
  return {
    hidden: { opacity: 0, y: distance, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: motionTransition.base
    }
  };
}
