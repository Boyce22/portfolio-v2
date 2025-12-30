'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from './constants';
import { handleNavClick } from './utils';

export function NavDesktop() {
  return (
    <nav className="hidden space-x-8 md:flex">
      {NAV_ITEMS.map((item, index) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 * index }}
        >
          <Link
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
            className="text-muted-foreground hover:text-primary group relative transition-colors"
          >
            {item.name}
            <span className="bg-primary absolute -bottom-1 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full" />
          </Link>
        </motion.div>
      ))}
    </nav>
  );
}
