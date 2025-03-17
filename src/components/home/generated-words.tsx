import { motion } from "framer-motion";

export default function GeneratedWords({ words }: { words: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.01 } }}
      exit={{ opacity: 0 }}
      className="text-primary/50 select-none"
    >
      {words}
    </motion.div>
  );
}
