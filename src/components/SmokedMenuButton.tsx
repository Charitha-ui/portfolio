import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { STUDIO_EASE } from '@/animations/motion';

const MENU_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'designs', label: 'Designs' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Smoked Glass Button:
 * Expands into a translucent glass menu, accepts a section order,
 * fills with bubbling broth while displaying a 3s -> 1s countdown, then navigates.
 */
export function SmokedMenuButton() {
  const [open, setOpen] = useState(false);
  const [brewingSeconds, setBrewingSeconds] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const handleOrder = (targetId: string) => {
    setOpen(false);
    if (timerRef.current) window.clearInterval(timerRef.current);

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) {
      if (location.pathname !== '/') {
        navigate(`/#${targetId}`);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
      }
      return;
    }

    let remaining = 3;
    setBrewingSeconds(remaining);

    timerRef.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        setBrewingSeconds(remaining);
        return;
      }
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
      setBrewingSeconds(null);

      if (location.pathname !== '/') {
        navigate(`/#${targetId}`);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1000);
  };

  const isBrewing = brewingSeconds !== null;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            role="menu"
            aria-label="Quick section order menu"
            className="w-44 rounded-2xl glass-card p-1.5 shadow-elevated grid gap-0.5"
          >
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onClick={() => handleOrder(item.id)}
                className="w-full rounded-xl px-3.5 py-2 text-left text-xs sm:text-sm font-medium text-ink hover:bg-accent hover:text-accent-ink transition-colors"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle quick navigation order menu"
        className="relative h-[46px] w-[112px] sm:h-[52px] sm:w-[136px] rounded-full overflow-hidden glass-card text-xs sm:text-sm font-semibold text-ink shadow-elevated transition-transform hover:scale-[1.03]"
      >
        {/* Broth fill */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#8a3f20] to-[#e59a4a] transition-[height] ${
            isBrewing ? 'h-full duration-[3000ms] ease-linear' : 'h-0 duration-300'
          }`}
        />

        {/* Bubbling broth particles */}
        {isBrewing && (
          <>
            <span className="broth-bubble left-[28%]" style={{ animationDelay: '0s' }} />
            <span className="broth-bubble left-[52%]" style={{ animationDelay: '0.3s' }} />
            <span className="broth-bubble left-[72%]" style={{ animationDelay: '0.6s' }} />
          </>
        )}

        <span className="relative z-10">
          {isBrewing ? `Brewing ${brewingSeconds}s` : 'Menu'}
        </span>
      </button>
    </div>
  );
}
