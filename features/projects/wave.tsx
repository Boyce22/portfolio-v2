'use client';

import { ProjectCard, Project } from './project-card';

const projects: Project[] = [
  {
    title: 'E-commerce Platform',
    category: 'Web Development',
    description: 'Full-stack e-commerce solution',
    link: 'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    image:
      'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    tech: ['Next.js', 'Stripe'],
  },
  {
    title: 'Analytics Dashboard',
    category: 'Data Visualization',
    description: 'Real-time analytics dashboard',
    link: 'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    image:
      'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    tech: ['React', 'D3.js'],
  },
  {
    title: 'Mobile Banking App',
    category: 'Mobile Development',
    description: 'Secure mobile banking',
    link: 'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    image:
      'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    tech: ['React Native'],
  },
  {
    title: 'AI Content Generator',
    category: 'AI/ML',
    description: 'AI-powered content tool',
    link: 'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    image:
      'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    tech: ['Python', 'OpenAI'],
  },
  {
    title: 'Social Media Manager',
    category: 'SaaS',
    description: 'Social media platform',
    link: 'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    image:
      'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    tech: ['Vue.js'],
  },
  {
    title: 'Video Streaming',
    category: 'Media',
    description: 'Video streaming platform',
    link: 'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    image:
      'https://konachan.com/sample/5a17c31b38425ef4fe0d43453c0d1721/Konachan.com%20-%20396642%20sample.jpg',
    tech: ['Next.js', 'AWS'],
  },
];

export function ProjectsWave() {
  const wave1 = [...projects, ...projects];
  const wave2 = [...projects].reverse().concat([...projects].reverse());

  return (
    <div className="relative w-full overflow-hidden py-12">
      <div className="space-y-10">
        {/* Wave 1 */}
        <div className="relative w-full overflow-hidden">
          <div className="flex w-max gap-6 animate-scroll-left hover:paused">
            {wave1.map((project, idx) => (
              <ProjectCard key={`wave1-${idx}`} project={project} />
            ))}
          </div>
        </div>

        {/* Wave 2 */}
        <div className="relative w-full overflow-hidden">
          <div className="flex w-max gap-6 animate-scroll-right hover:paused">
            {wave2.map((project, idx) => (
              <ProjectCard key={`wave2-${idx}`} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
