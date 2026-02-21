import React from 'react';
import { motion } from 'framer-motion';

const PulseWave = ({ stressLevel = 0 }) => {
  // stressLevel 0-1
  const path = stressLevel > 0.5
    ? "M0 50 Q 25 10, 50 50 T 100 50 Q 125 90, 150 50 T 200 50" // Complex
    : "M0 50 Q 50 20, 100 50 T 200 50"; // Calm

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Gradient Background helper */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1E] via-[#0A0F1E] to-[#111827] opacity-60" />

      <motion.svg
        viewBox="0 0 200 100"
        preserveAspectRatio="none"
        className="w-full h-full opacity-[0.06]"
        initial={false}
      >
        <motion.path
          d={path}
          stroke="#00E5CC"
          strokeWidth="0.4"
          fill="none"
          animate={{
            d: path,
            x: [0, -200],
          }}
          transition={{
            x: {
              repeat: Infinity,
              duration: 15 - (stressLevel * 10),
              ease: "linear",
            },
            d: { duration: 1.5, ease: "easeInOut" }
          }}
        />
        <motion.path
          d={path}
          stroke="#00E5CC"
          strokeWidth="0.2"
          fill="none"
          animate={{
            d: path,
            x: [0, -200],
          }}
          transition={{
            x: {
              repeat: Infinity,
              duration: 25 - (stressLevel * 15),
              ease: "linear",
              delay: 3
            },
            d: { duration: 2, ease: "easeInOut" }
          }}
        />
      </motion.svg>

      {/* Decorative Blur Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-32 w-96 h-96 bg-[#00E5CC] rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.1, 0.05]
        }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/4 -right-48 w-[500px] h-[500px] bg-[#F5A623] rounded-full blur-[150px]"
      />
    </div>
  );
};

export default PulseWave;
