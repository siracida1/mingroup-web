import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface Reveal3DProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  distance?: number;
}

export const Reveal3D = ({ children, className = "", delay = 0, direction = "up", distance = 40 }: Reveal3DProps) => {
  const offset =
    direction === "up"
      ? { y: distance, x: 0, rotateX: 12 }
      : direction === "left"
      ? { y: 0, x: -distance, rotateY: -12 }
      : { y: 0, x: distance, rotateY: 12 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotateX: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export const StaggerGroup = ({ children, className = "", stagger = 0.08 }: StaggerGroupProps) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    variants={{ visible: { transition: { staggerChildren: stagger } } }}
    className={className}
  >
    {children}
  </motion.div>
);

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 30, rotateX: 10 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export const StaggerItem = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div variants={staggerItemVariants} style={{ transformPerspective: 1000 }} className={className}>
    {children}
  </motion.div>
);
