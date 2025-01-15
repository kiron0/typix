import { motion } from "framer-motion";

export default function Caret() {
  return (
    <motion.div
      aria-hidden={true}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 1 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
      className="inline-block h-7 w-0.5 bg-green-400 dark:bg-yellow-400"
    />
  );
}
