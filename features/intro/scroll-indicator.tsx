'use client';

import { ReactElement } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownIcon } from 'lucide-react';

const ANIMATION_CONFIG = {
  DURATION: 1,
  INITIAL_DELAY: 1.2,
} as const;

/**
 * ScrollIndicator - Seta pulsante que indica scroll disponível
 */
export function ScrollIndicator(): ReactElement {
  return (
    <div className="absolute bottom-10 left-0 right-0 flex justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: ANIMATION_CONFIG.DURATION,
          delay: ANIMATION_CONFIG.INITIAL_DELAY,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: 'reverse',
        }}
        aria-hidden="true"
      >
        <ArrowDownIcon className="h-6 w-6 text-muted-foreground" />
      </motion.div>
    </div>
  );
}
