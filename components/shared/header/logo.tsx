'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { LOGO_NAME } from './constants';
import { handleNavClick } from './utils';

export function Logo() {
  return (
    <Link href="/" onClick={(e) => handleNavClick(e, '/')} className="font-display text-xl tracking-wider">
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-primary"
      >
        <span className="text-primary/70">{LOGO_NAME}</span>
      </motion.span>
    </Link>
  );
}
