import OrnamentDivider from './OrnamentDivider';

export default function SectionHeading({
  title,
  subtitle,
  eyebrow,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignClasses =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className={`mb-3 inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold tracking-wide ${
            light
              ? 'bg-white/10 text-champagne-light border border-white/15'
              : 'bg-crimson/10 text-crimson border border-crimson/15'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-2xl sm:text-4xl font-extrabold leading-[1.38] ${
          light ? 'text-white' : 'text-obsidian'
        }`}
      >
        {title}
      </h2>
      {align === 'center' ? (
        <OrnamentDivider light={light} className="my-4" />
      ) : (
        <div
          className={`my-4 h-[3px] w-14 rounded-full ${
            light ? 'bg-champagne-light' : 'bg-gradient-to-r from-crimson to-champagne'
          }`}
          aria-hidden="true"
        />
      )}
      {subtitle && (
        <p
          className={`text-sm sm:text-base lg:text-[1.04rem] leading-[1.85] ${
            light ? 'text-white/80' : 'text-ink-secondary'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
