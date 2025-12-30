'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FileTextIcon } from 'lucide-react';
import { Button } from '@components/ui';
import { NAV_ITEMS } from './constants';
import { handleNavClick } from './utils';

interface NavMobileProps {
  isOpen: boolean;
  onClose: () => void;
  onResumeOpen: () => void;
}

export function NavMobile({ isOpen, onClose, onResumeOpen }: NavMobileProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden"
        >
          <div className="border-primary/10 mt-4 flex flex-col space-y-4 border-t py-4">
            {NAV_ITEMS.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: 0.05 * index }}
              >
                <Link
                  href={item.href}
                  className="text-muted-foreground hover:text-primary block py-2 transition-colors"
                  onClick={(e) => {
                    onClose();
                    handleNavClick(e, item.href);
                  }}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="pt-2"
            >
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onResumeOpen();
                  onClose();
                }}
                className="border-primary/20 hover:bg-primary/5 flex w-full items-center justify-center gap-2 bg-transparent transition-all duration-300"
              >
                <FileTextIcon className="h-4 w-4" />
                Currículo
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
