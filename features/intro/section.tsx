import { IntroContent } from '@/features/intro/intro-content';
import { ParticleCanvas } from '@/features/intro/particle-canvas';

export function Intro() {
  return (
    <div className="h-screen flex bg-black" id='intro'>
      <ParticleCanvas />
      <IntroContent />
    </div>
  );
}
