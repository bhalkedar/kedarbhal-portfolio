
import { motion, useReducedMotion } from "motion/react";

function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const shouldReduceMotion = useReducedMotion();

  const directions = {
    up: { y: 25 },
    left: { x: -25 },
    right: { x: 25 },
    fade: {},
  };

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, ...directions[direction] }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
