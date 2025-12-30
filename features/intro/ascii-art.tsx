'use client';

import { ReactElement } from 'react';
import { motion } from 'framer-motion';

export function AsciiArt(): ReactElement {
  const asciiLines = [
    { text: '⠀⠀⠀⠀⣀⡀', color: 'text-blue-400' },
    { text: '⠀⠀⠀⠀⣿⠙⣦⠀⠀⠀⠀⠀⠀⣀⣤⡶⠛⠁', color: 'text-blue-400' },
    { text: '⠀⠀⠀⠀⢻⠀⠈⠳⠀⠀⣀⣴⡾⠛⠁⣠⠂⢠⠇', color: 'text-cyan-400' },
    { text: '⠀⠀⠀⠀⠈⢀⣀⠤⢤⡶⠟⠁⢀⣴⣟⠀⠀⣾', color: 'text-cyan-400' },
    { text: '⠀⠀⠀⠠⠞⠉⢁⠀⠉⠀⢀⣠⣾⣿⣏⠀⢠⡇', color: 'text-teal-400' },
    { text: '⠀⠀⡰⠋⠀⢰⠃⠀⠀⠉⠛⠿⠿⠏⠁⠀⣸⠁', color: 'text-teal-400' },
    { text: '⠀⠀⣄⠀⠀⠏⣤⣤⣀⡀⠀⠀⠀⠀⠀⠾⢯⣀', color: 'text-green-400' },
    { text: '⠀⠀⣻⠃⠀⣰⡿⠛⠁⠀⠀⠀⢤⣀⡀⠀⠺⣿⡟⠛⠁', color: 'text-green-400' },
    { text: '⠀⡠⠋⡤⠠⠋⠀⠀⢀⠐⠁⠀⠈⣙⢯⡃⠀⢈⡻⣦', color: 'text-emerald-400' },
    { text: '⢰⣷⠇⠀⠀⠀⢀⡠⠃⠀⠀⠀⠀⠈⠻⢯⡄⠀⢻⣿⣷', color: 'text-emerald-400' },
    { text: '⠀⠉⠲⣶⣶⢾⣉⣐⡚⠋⠀⠀⠀⠀⠀⠘⠀⠀⡎⣿⣿⡇', color: 'text-lime-400' },
    { text: '⠀⠀⠀⠀⠀⣸⣿⣿⣿⣷⡄⠀⠀⢠⣿⣴⠀⠀⣿⣿⣿⣧', color: 'text-lime-400' },
    { text: '⠀⠀⠀⢀⣴⣿⣿⣿⣿⣿⠇⠀⢠⠟⣿⠏⢀⣾⠟⢸⣿⡇', color: 'text-yellow-400' },
    { text: '⠀⠀⢠⣿⣿⣿⣿⠟⠘⠁⢠⠜⢉⣐⡥⠞⠋⢁⣴⣿⣿⠃', color: 'text-yellow-400' },
    { text: '⠀⠀⣾⢻⣿⣿⠃⠀⠀⡀⢀⡄⠁⠀⠀⢠⡾', color: 'text-amber-400' },
    { text: '⠀⠀⠃⢸⣿⡇⠀⢠⣾⡇⢸⡇⠀⠀⠀⡞', color: 'text-amber-400' },
    { text: '⠀⠀⠀⠈⢿⡇⡰⠋⠈⠙⠂⠙⠢', color: 'text-orange-400' },
    { text: '⠀⠀⠀⠀⠈⢧', color: 'text-orange-400' },
  ];

  return (
    <motion.div>
      <div className="hidden lg:flex items-center justify-center">
        <pre className="font-mono text-2xl xl:text-2xl leading-tight select-none opacity-60 hover:opacity-90 transition-opacity duration-300">
          {asciiLines.map((line, index) => (
            <div key={index} className="text-white">
              {line.text}
            </div>
          ))}
        </pre>
      </div>
    </motion.div>
  );
}
