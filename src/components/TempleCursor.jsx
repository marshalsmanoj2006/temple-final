import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Whisper-subtle antique gold cursor halo for desktop pointers.
 * Never obscures or replaces the native cursor, and automatically disables
 * on touch devices or when reduced motion is preferred.
 */
export default function TempleCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const mql = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(mql.matches);
    sync();
    mql.addEventListener?.('change', sync);
    return () => mql.removeEventListener?.('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      const interactive =
        target instanceof Element &&
        Boolean(target.closest('a, button, [role="button"], [role="tab"]'));
      setActive(interactive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="no-print pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/55 transition-opacity duration-300"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? (active ? 0.8 : 0.42) : 0,
        width: active ? 42 : 26,
        height: active ? 42 : 26,
        backgroundColor: active ? 'rgba(200, 164, 93, 0.10)' : 'transparent',
      }}
    />
  );
}
