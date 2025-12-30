'use client';

import { ReactElement } from 'react';

import { IntroText } from '@/features/intro/intro-text';
import { ScrollIndicator } from '@/features/intro/scroll-indicator';
import { AsciiArt } from '@/features/intro/ascii-art';

export function IntroContent(): ReactElement {
  return (
    <>
      <div className="flex items-center justify-center gap-10 lg:gap-20 mx-auto max-w-7xl px-6">
        <AsciiArt />
        <div className="flex-1 text-center lg:text-left">
          <IntroText />
        </div>
      </div>
      <ScrollIndicator />
    </>
  );
}
