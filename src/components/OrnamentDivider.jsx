import { motion } from 'framer-motion';

export default function OrnamentDivider({ light = false, className = '' }) {
  const lineTone = light
    ? 'from-transparent via-gold/65 to-transparent'
    : 'from-transparent via-gold-dark/50 to-transparent';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.75 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className={`h-px w-16 sm:w-28 bg-gradient-to-r ${lineTone}`} />
      <svg
        viewBox="0 0 36 16"
        className={`h-4 w-9 shrink-0 ${light ? 'text-gold-light' : 'text-gold-dark'}`}
        fill="none"
      >
        <path
          d="M2 8C7 8 10 3 18 3C26 3 29 8 34 8C29 8 26 13 18 13C10 13 7 8 2 8Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="18" cy="8" r="2.2" fill="currentColor" />
      </svg>
      <span className={`h-px w-16 sm:w-28 bg-gradient-to-l ${lineTone}`} />
    </motion.div>
  );
}
