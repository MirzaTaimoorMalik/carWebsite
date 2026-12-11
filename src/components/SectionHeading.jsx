import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A45C] ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span className="h-[1px] w-7 bg-[#C9A45C]/70" />
          <span>{eyebrow}</span>
          {centered && <span className="h-[1px] w-7 bg-[#C9A45C]/70" />}
        </div>
      )}
      <h2 className="font-[var(--font-display)] text-3xl font-medium leading-[1.08] tracking-tight text-[#F5F5F2] sm:text-4xl lg:text-5xl">
        {title}{' '}
        {accent && <span className="italic text-[#C9A45C]">{accent}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#A3A3AD] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
