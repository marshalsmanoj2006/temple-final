export default function OrnamentDivider({ light = false, className = '' }) {
  const line = light
    ? 'bg-gradient-to-r from-transparent via-champagne/70 to-transparent'
    : 'bg-gradient-to-r from-transparent via-champagne/80 to-transparent';
  const dot = light ? 'bg-champagne-light' : 'bg-crimson';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-16 sm:w-24 ${line}`} />
      <span className={`h-2 w-2 rotate-45 rounded-[2px] ${dot} shadow-sm`} />
      <span className={`h-px w-16 sm:w-24 ${line}`} />
    </div>
  );
}
