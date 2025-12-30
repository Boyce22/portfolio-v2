'use client';

import { useEffect, useState, useRef, ReactElement } from 'react';

/**
 * Configuração e constantes do CustomCursor
 */
const CONFIG = {
  INTERACTIVE_SELECTORS: 'a, button, input, textarea, [role="button"]',
  DESKTOP_MIN_WIDTH: 1024,
  RESIZE_DEBOUNCE_MS: 150,
} as const;

/**
 * Tipo para a posição do cursor
 */
interface CursorPosition {
  x: number;
  y: number;
}

/**
 * Tipo para o estado interno do cursor
 */
interface CursorState {
  hidden: boolean;
  clicked: boolean;
  linkHovered: boolean;
}

/**
 * Tipo para os estilos do cursor
 */
interface CursorStyles extends React.CSSProperties {
  left: string;
  top: string;
  willChange: 'transform';
}

/**
 * CustomCursor - Componente que renderiza um cursor customizado
 *
 * Responsabilidades:
 * - Rastrear posição do mouse
 * - Detectar cliques e hoveres
 * - Renderizar cursor visual customizado
 */
export function CursorTracker(): ReactElement {
  const [position, setPosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [hidden, setHidden] = useState<boolean>(true);
  const [clicked, setClicked] = useState<boolean>(false);
  const [linkHovered, setLinkHovered] = useState<boolean>(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  const stateRef = useRef<CursorState>({
    hidden: true,
    clicked: false,
    linkHovered: false,
  });

  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const rafIdRef = useRef<number | null>(null);

  /**
   * Verifica se o dispositivo é um desktop válido
   * Considera: não é touch, tela >= 1024px
   */
  const checkIsDesktop = (): boolean => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isLargeScreen = window.innerWidth >= CONFIG.DESKTOP_MIN_WIDTH;
    return !isTouchDevice && isLargeScreen;
  };

  /**
   * Inicializa detecção de desktop
   */
  useEffect(() => {
    setIsDesktop(checkIsDesktop());

    const handleResize = (): void => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }

      resizeTimeoutRef.current = setTimeout(() => {
        setIsDesktop(checkIsDesktop());
      }, CONFIG.RESIZE_DEBOUNCE_MS);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, []);

  /**
   * Sincroniza estado ref com state atual
   */
  useEffect(() => {
    stateRef.current = { hidden, clicked, linkHovered };
  }, [hidden, clicked, linkHovered]);

  /**
   * Gerencia listeners de eventos do cursor
   */
  useEffect(() => {
    if (!isDesktop) return;

    /**
     * Atualiza posição do cursor usando RequestAnimationFrame
     */
    const handleMouseMove = (event: MouseEvent): void => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }

      rafIdRef.current = requestAnimationFrame(() => {
        setPosition({ x: event.clientX, y: event.clientY });
        if (stateRef.current.hidden) {
          setHidden(false);
        }
      });
    };

    const handleMouseDown = (): void => {
      setClicked(true);
    };

    const handleMouseUp = (): void => {
      setClicked(false);
    };

    const handleMouseLeave = (): void => {
      setHidden(true);
    };

    const handleMouseEnter = (): void => {
      setHidden(false);
    };

    const handleElementHoverOn = (event: Event): void => {
      const target = event.target as Element;
      if (target.matches(CONFIG.INTERACTIVE_SELECTORS)) {
        setLinkHovered(true);
      }
    };

    const handleElementHoverOff = (event: Event): void => {
      const target = event.target as Element;
      if (target.matches(CONFIG.INTERACTIVE_SELECTORS)) {
        setLinkHovered(false);
      }
    };

    const listenerOptions = { passive: true } as const;
    const captureOptions = { ...listenerOptions, capture: true } as const;

    document.addEventListener('mousemove', handleMouseMove, listenerOptions);
    document.addEventListener('mousedown', handleMouseDown, listenerOptions);
    document.addEventListener('mouseup', handleMouseUp, listenerOptions);
    document.addEventListener('mouseleave', handleMouseLeave, listenerOptions);
    document.addEventListener('mouseenter', handleMouseEnter, listenerOptions);
    document.addEventListener('mouseenter', handleElementHoverOn, captureOptions);
    document.addEventListener('mouseleave', handleElementHoverOff, captureOptions);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseenter', handleElementHoverOn, true);
      document.removeEventListener('mouseleave', handleElementHoverOff, true);

      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isDesktop]);

  /**
   * Constrói className com estados do cursor
   */
  const buildClassName = (): string => {
    const classes: string[] = ['cursor-outline'];

    if (!hidden) {
      classes.push('opacity-100');
    } else {
      classes.push('opacity-0');
    }

    if (clicked) {
      classes.push('scale-75');
    } else {
      classes.push('scale-100');
    }

    if (linkHovered) {
      classes.push('scale-110 opacity-20');
    }

    return classes.join(' ');
  };

  const buildStyles = (): CursorStyles => ({
    left: `${position.x}px`,
    top: `${position.y}px`,
    willChange: 'transform',
  });

  return <div className={buildClassName()} style={buildStyles()} role="presentation" aria-hidden="true" />;
}
