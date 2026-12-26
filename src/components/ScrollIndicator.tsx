
"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
      className="flex flex-col items-center gap-2 text-[#b68b7d]"
    >
      <span className="text-[10px] uppercase tracking-[0.35em]">
        Scroll to explore
      </span>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <ChevronDown size={22} strokeWidth={1.2} />
      </motion.div>
    </motion.div>
  );
}
