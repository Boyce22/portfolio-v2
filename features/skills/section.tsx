import { PageHeader } from '@/shared/page-header';
import { SkillsContent } from '@/features/skills/skills-content';

export function Skills() {
  return (
    <div className="h-screen flex justify-center px-6 py-24 md:px-12" id='skills'>
      <div className="w-full max-w-7xl">
        <PageHeader
          title="SKILLS & EXPERTISE"
          description="A comprehensive overview of my technical skills and areas of expertise in full stack development"
          separatorWidth={40}
        />
        <SkillsContent />
      </div>
    </div>
  );
}
