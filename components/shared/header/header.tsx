'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileTextIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@components/ui';
import { Logo } from './logo';
import { NavDesktop } from './nav-desktop';
import { NavMobile } from './nav-mobile';
import { MenuToggle } from './menu-toggle';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 px-6 transition-all duration-300 md:px-12',
        scrolled || mobileMenuOpen ? 'bg-black/80 py-4 backdrop-blur-md' : 'bg-transparent py-6',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Logo />

        <div className="flex items-center gap-6">
          <NavDesktop />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="hidden md:block"
          >
            {/* <Button
              variant="outline"
              size="sm"
              onClick={() => setIsResumeOpen(true)}
              className="border-primary/20 hover:bg-primary/5 flex items-center gap-2 bg-transparent transition-all duration-300"
            >
              <FileTextIcon className="h-4 w-4" />
              Currículo
            </Button> */}
          </motion.div>

          <MenuToggle isOpen={mobileMenuOpen} onToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />
        </div>
      </div>

      <NavMobile
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onResumeOpen={() => setIsResumeOpen(true)}
      />
    </header>
  );
}
