import { QuoteIcon } from 'lucide-react';
import { PageHeader } from '@/shared/page-header';
import { ProjectsWave } from './wave';

export function Projects() {
  return (
    <div className="h-screen bg-black flex justify-center px-6 py-24 md:px-12 gap-20" id='projects'>
      <div className="w-full max-w-7xl">
        <PageHeader
          title="PROJECTS"
          description="Feedback from clients and collaborators I've had the pleasure to work with"
          separatorWidth={40}
        />

        <ProjectsWave/>
      </div>
    </div>
  );
}
