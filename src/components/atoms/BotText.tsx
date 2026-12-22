import React from "react";
import { motion } from "framer-motion";
import { chatClasses, offscreenAmt } from "../../utils/chatBot";

export const BotText = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: -offscreenAmt }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.22, ease: "easeOut" }}
    className={`${chatClasses} bg-surface-subtle border border-hairline text-ink rounded-tl-[2px]`}
  >
    {children}
  </motion.div>
);
