import React from "react";
import { motion } from "framer-motion";
import { chatClasses, offscreenAmt } from "../../utils/chatBot";

export const UserText = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: offscreenAmt }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.22, ease: "easeOut" }}
    className={`${chatClasses} bg-cta text-cta-ink rounded-br-[2px] self-end`}
  >
    {children}
  </motion.div>
);
