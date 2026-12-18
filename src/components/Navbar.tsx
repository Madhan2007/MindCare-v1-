import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { PageRoute } from '../types/mindcare';
import { shouldLiftNavbar } from '../utils/navbarScroll';
import { Button } from './ui/Button';
import RubberSegment from './ui/RubberSegment';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { page: PageRoute; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'about', label: 'About' },
  { page: 'services', label: 'Services' },
  { page: 'resources', label: 'Resources' },
  { page: 'faq', label: 'FAQ' },
  { page: 'contact', label: 'Contact' },
];

const NAV_SEGMENT_ITEMS = NAV_LINKS.map((link) => ({
  value: link.page,
  label: link.label,
}));

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return shouldLiftNavbar(window.scrollY, false);
  });

  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled((prev) => {
      const next = shouldLiftNavbar(latest, prev);
      return next === prev ? prev : next;
    });
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsScrolled((prev) => shouldLiftNavbar(window.scrollY, prev));
  }, [currentPage]);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const liftOffset = isScrolled ? 16 : 12;

  return (
    <header
      data-scrolled={isScrolled ? 'true' : 'false'}
      className="fixed top-0 inset-x-0 z-40 pointer-events-none"
    >
      <motion.div
        initial={false}
        animate={{ y: prefersReducedMotion ? 12 : liftOffset }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 }
        }
        className="pointer-events-auto w-full px-3 sm:px-6"
      >
        <div
          className={`mx-auto max-w-[1160px] liquid-glass-capsule transition-[background,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            prefersReducedMotion ? 'transition-none' : ''
          } ${isScrolled ? 'liquid-glass-capsule--lifted' : ''}`}
        >
          <div className="relative z-10 flex items-center justify-between gap-4 lg:gap-8 px-5 sm:px-7 h-[58px] sm:h-[64px]">
            {/* Zone 1: Single-line Brand Wordmark */}
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="font-serif font-normal text-2xl tracking-tight text-[#1E352B] hover:text-[#1F4336] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              MindCare
            </button>

            {/* Zone 2: Desktop Navigation via translucent RubberSegment */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center">
              <RubberSegment
                items={NAV_SEGMENT_ITEMS}
                value={currentPage}
                onChange={(val) => handleNav(val as PageRoute)}
                trackColor="rgba(30, 53, 43, 0.06)"
                thumbColor="rgba(255, 255, 255, 0.82)"
                textColor="#1E352B"
                activeTextColor="#1E352B"
                size="md"
                radius={999}
                inset={4}
                equalSlots={false}
                stretch={100}
                squash={3}
                speed={1}
                glide={75}
                draggable
                aria-label="Primary navigation"
              />
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:block">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleNav('book')}
                  className="!rounded-full px-5"
                >
                  Reach Out to Us
                </Button>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-full text-[#1E352B] hover:bg-white/40 transition-colors cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Glass Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mx-auto max-w-[1160px] mt-2.5 liquid-glass-drawer">
            <nav
              aria-label="Mobile navigation"
              className="px-4 py-4 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    type="button"
                    onClick={() => handleNav(link.page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#D7E5D9]/85 text-[#1E352B]'
                        : 'text-[#1E352B] hover:bg-white/60'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('psychologist')}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                  currentPage === 'psychologist'
                    ? 'bg-[#D7E5D9]/85 text-[#1E352B]'
                    : 'text-[#1E352B] hover:bg-white/60'
                }`}
              >
                Psychologist Profile
              </button>
              <div className="pt-3 mt-2 border-t border-[#BDD0BF]/55 flex flex-col gap-2">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleNav('book')}
                  className="w-full !rounded-full"
                >
                  Reach Out to Us
                </Button>
                <button
                  type="button"
                  onClick={() => handleNav('dashboard')}
                  className="w-full text-center py-2.5 text-sm font-medium text-[#1F4336] hover:underline cursor-pointer"
                >
                  Team &amp; Practitioner Portal
                </button>
              </div>
            </nav>
          </div>
        )}
      </motion.div>
    </header>
  );
};
