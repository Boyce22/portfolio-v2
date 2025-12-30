import { ScrollToTop } from '@/shared/scroll-to-top';

import { Intro } from '@/features/intro/section';
import { Skills } from '@/features/skills/section';
import { Projects } from '@/features/projects/section';
import { Testimonials } from '@/features/testimonials/section';

export default function Home() {
  return (
    <div>
      <Intro />
      <Skills />
      <Projects  />
      <Testimonials />
      <ScrollToTop />
    </div>
  );
}
