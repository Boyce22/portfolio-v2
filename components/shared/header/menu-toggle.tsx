'use client';

import { Menu, X } from 'lucide-react';

interface MenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MenuToggle({ isOpen, onToggle }: MenuToggleProps) {
  return (
    <button className="text-primary md:hidden" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} onClick={onToggle}>
      {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
    </button>
  );
}
