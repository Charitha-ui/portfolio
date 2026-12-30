import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { BrandLogo } from '@/components/BrandLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { Theme } from '@/hooks/useTheme';
import { STUDIO_EASE } from '@/animations/motion';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      if (location.pathname.startsWith('/case-study')) setActiveId('projects');
      else if (location.pathname.startsWith('/designs')) setActiveId('designs');
      else if (location.pathname.startsWith('/resume')) setActiveId('resume');
      return;
    }

    const sectionIds = siteConfig.navItems.map((i) => i.id);
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (window.scrollY < 160) {
          setActiveId('');
          return;
        }
        const mid = window.scrollY + window.innerHeight * 0.36;
        let current = '';
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= mid) current = id;
        }
        setActiveId((prev) => (prev === current ? prev : current));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHome, location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveId(id);
      }
      return;
    }
    navigate(`/#${id}`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav hairline-b h-16' : 'bg-transparent h-[74px]'
      }`}
    >
      <div className="editorial-container h-full flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group shrink-0"
          aria-label="Boora Charitha Sri — Home"
        >
          <BrandLogo />
        </Link>

        {/* Sleek Floating Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full hairline-border bg-surface/85 p-1 backdrop-blur-md shadow-soft"
        >
          {siteConfig.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-accent-ink font-semibold' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <Link
            to="/resume"
            className="btn-sheen hidden sm:inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-accent-ink"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full hairline-border bg-surface text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="lg:hidden absolute top-full left-0 right-0 glass-nav hairline-b shadow-elevated"
          >
            <nav aria-label="Mobile navigation" className="editorial-container py-5 flex flex-col gap-1">
              {siteConfig.navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-accent-soft text-accent font-semibold'
                        : 'text-ink-secondary hover:bg-surface hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                  </a>
                );
              })}

              <div className="mt-3 pt-3 hairline-t flex items-center gap-3">
                <Link
                  to="/designs"
                  className="flex-1 text-center rounded-full hairline-border bg-surface py-2.5 text-sm font-medium text-ink"
                >
                  Designs
                </Link>
                <Link
                  to="/resume"
                  className="flex-1 text-center rounded-full bg-accent py-2.5 text-sm font-semibold text-accent-ink"
                >
                  Resume ↗
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
