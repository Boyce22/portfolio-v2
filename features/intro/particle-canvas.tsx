'use client';

import { useEffect, useRef, ReactElement } from 'react';

/**
 * Configuração da animação de partículas
 */
const PARTICLE_CONFIG = {
  COUNT: 100,
  MAX_SIZE: 2,
  MIN_SIZE: 0.5,
  MAX_SPEED: 0.5,
  OPACITY: 0.2,
} as const;

/**
 * Interface que define o contrato de uma partícula
 */
interface IParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  update(): void;
  draw(ctx: CanvasRenderingContext2D): void;
}

/**
 * Particle - Classe que representa uma partícula no canvas
 * Responsável por seu movimento e renderização
 */
class Particle implements IParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  private readonly canvasWidth: number;
  private readonly canvasHeight: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.size = Math.random() * PARTICLE_CONFIG.MAX_SIZE + PARTICLE_CONFIG.MIN_SIZE;
    this.speedX = Math.random() * PARTICLE_CONFIG.MAX_SPEED - PARTICLE_CONFIG.MAX_SPEED / 2;
    this.speedY = Math.random() * PARTICLE_CONFIG.MAX_SPEED - PARTICLE_CONFIG.MAX_SPEED / 2;
    this.color = `rgba(255, 255, 255, ${PARTICLE_CONFIG.OPACITY})`;
  }

  /**
   * Atualiza posição da partícula e faz wrap around nas bordas
   */
  update(): void {
    this.x += this.speedX;
    this.y += this.speedY;

    // Wrap around horizontal
    if (this.x > this.canvasWidth) {
      this.x = 0;
    } else if (this.x < 0) {
      this.x = this.canvasWidth;
    }

    // Wrap around vertical
    if (this.y > this.canvasHeight) {
      this.y = 0;
    } else if (this.y < 0) {
      this.y = this.canvasHeight;
    }
  }

  /**
   * Desenha a partícula no canvas
   */
  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * ParticleCanvas - Renderiza animação de partículas no background
 * Otimizado com RequestAnimationFrame e limpeza apropriada
 */
export function ParticleCanvas(): ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    /**
     * Inicializa o tamanho do canvas baseado na janela
     */
    const initCanvasSize = (): void => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    /**
     * Cria todas as partículas
     */
    const initParticles = (): void => {
      particlesRef.current = [];
      for (let i = 0; i < PARTICLE_CONFIG.COUNT; i++) {
        particlesRef.current.push(new Particle(canvas.width, canvas.height));
      }
    };

    /**
     * Loop de animação principal usando RequestAnimationFrame
     */
    const animate = (): void => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      rafIdRef.current = requestAnimationFrame(animate);
    };

    /**
     * Handler para redimensionamento da janela
     */
    const handleResize = (): void => {
      initCanvasSize();
      initParticles();
    };

    // Setup inicial
    initCanvasSize();
    initParticles();
    animate();

    // Event listeners
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />;
}
