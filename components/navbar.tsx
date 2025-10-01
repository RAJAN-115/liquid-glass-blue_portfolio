'use client';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

// --- Blue Glass Colors ---
const glassBg = 'bg-[rgba(59,130,246,0.14)]'; // Tailwind, blue glass
const glassBorder = 'border border-blue-300/40';
const glassShadow = 'shadow-xl';
const blur = 'backdrop-blur-xl';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const routes = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/education', label: 'Education' },
    { href: '/skills', label: 'Skills' },
    { href: '/projects', label: 'Projects' },
    { href: '/experience', label: 'Experience' },
    { href: '/contact', label: 'Contact' },
    { href: '/blog', label: 'Blog' },
  ] as const;

  // Debounced scroll handler
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);
  }, []);
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);
  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={cn(
          `sticky top-0 z-50 w-full ${glassBg} ${blur} ${glassBorder} ${glassShadow} transition-all duration-200 backdrop-saturate-200`,
          scrolled && 'shadow-2xl'
        )}
      >
        <div className="flex items-center justify-between px-4 py-2">
          {/* Brand/Logo area */}
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight text-blue-700 select-none">
            <span className="rounded-lg px-2 py-1 bg-blue-300/30 shadow border border-blue-400/30">
              Rajan
            </span>
            <span className="opacity-80">Portfolio</span>
          </div>
          <div className="hidden md:flex gap-5 items-center">
            {routes.map(route => (
              <Link
                href={route.href}
                key={route.href}
                className={cn(
                  'px-3 py-1 rounded-lg transition text-sm font-semibold',
                  pathname === route.href
                    ? 'bg-blue-400/30 text-blue-900 font-bold shadow'
                    : 'hover:bg-blue-300/30 hover:text-blue-700'
                )}
              >
                {route.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
          {/* Mobile menu */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Menu"
              onClick={() => setIsOpen(true)}
              className="rounded-full bg-blue-300/30 border border-blue-300/40 shadow-lg"
            >
              <Menu />
            </Button>
          </div>
        </div>
        {/* Mobile navigation overlay */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`${glassBg} ${blur} fixed inset-0 z-40`}
                onClick={() => setIsOpen(false)}
              />
              {/* Slide-out Menu */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className={`fixed right-0 top-0 h-full w-[280px] ${glassBg} ${glassBorder} ${blur} z-50 flex flex-col gap-3 p-6`}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-blue-600">Menu</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close Menu"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full bg-blue-300/30 border border-blue-300/40 shadow"
                  >
                    <X />
                  </Button>
                </div>
                <div className="flex flex-col gap-2">
                  {routes.map(route => (
                    <Link
                      href={route.href}
                      key={route.href}
                      className={cn(
                        'px-3 py-2 rounded-lg font-bold text-blue-900 hover:bg-blue-300/30',
                        pathname === route.href && 'bg-blue-300/50 border-blue-400 text-blue-700'
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {route.label}
                    </Link>
                  ))}
                </div>
                <ThemeToggle />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
