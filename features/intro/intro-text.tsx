'use client';

import { ReactElement } from 'react';
import { motion } from 'framer-motion';

const ANIMATION_CONFIG = {
  DURATION: 0.8,
  TITLE_DELAY: 0.2,
  DESCRIPTION_DELAY: 0.4,
  QUOTE_DELAY: 0.5,
} as const;

/**
 * IntroText - Renderiza textos animados da introdução
 * Inclui nome, descrição e citação inspiradora
 */
export function IntroText(): ReactElement {
  return (
    <>
      <Name />
      <Description />
      <Quote />
    </>
  );
}

/**
 * Name - Nome do desenvolvedor com gradiente
 */
function Name(): ReactElement {
  return (
    <motion.h1
      className="mb-6 font-display text-3xl leading-tight md:text-6xl lg:text-7xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: ANIMATION_CONFIG.DURATION,
        delay: ANIMATION_CONFIG.TITLE_DELAY,
      }}
    >
      <span className="bg-linear-to-r from-white to-gray-400 bg-clip-text text-4xl text-transparent md:text-5xl">
        BERNARDO ALVES
      </span>
    </motion.h1>
  );
}

/**
 * Description - Descrição profissional
 */
function Description(): ReactElement {
  return (
    <motion.p
      className="mx-auto mb-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: ANIMATION_CONFIG.DURATION,
        delay: ANIMATION_CONFIG.DESCRIPTION_DELAY,
      }}
    >
      Full Stack Developer specialized in Java/Spring and Node.js, with solid experience in back-end development and
      robust system integrations.
    </motion.p>
  );
}

/**
 * Quote - Citação inspiradora
 */
function Quote(): ReactElement {
  return (
    <motion.p
      className="text-md mx-auto mb-10 max-w-2xl italic text-primary/80 md:text-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: ANIMATION_CONFIG.DURATION,
        delay: ANIMATION_CONFIG.QUOTE_DELAY,
      }}
    >
      “Words inspire, but actions transform. Learn, apply, evolve.”
    </motion.p>
  );
}
