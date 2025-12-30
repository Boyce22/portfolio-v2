'use client';

import { useState } from 'react';

import { Tabs, TabsContent } from '@/components/ui/tabs';
import { SkillCard } from '@/features/skills/skill-card';
import { CategoryTabs, CategoryItem } from '@/shared/category-tags';

const skillCategories: CategoryItem[] = [
  { id: 'backend', label: 'Backend', icon: 'devicon-nestjs-plain' },
  { id: 'frontend', label: 'Frontend', icon: 'devicon-html5-plain' },
  { id: 'database', label: 'Databases', icon: 'devicon-mysql-plain' },
  { id: 'messaging', label: 'Messaging', icon: 'devicon-apachekafka-original' },
  { id: 'devops', label: 'DevOps', icon: 'devicon-docker-plain' },
];

export const backendSkills = [
  { name: 'Java', icon: 'devicon-java-plain colored', experience: '2 anos' },
  { name: 'Spring', icon: 'devicon-spring-plain colored', experience: '2 anos' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain colored', experience: '2 anos' },
  { name: 'Express', icon: 'devicon-express-original', experience: '2 anos' },
  { name: 'Quarkus', icon: 'devicon-quarkus-plain colored', experience: '1 ano' },
  { name: 'NestJS', icon: 'devicon-nestjs-plain colored', experience: '1 ano' },
  { name: 'GraphQL', icon: 'devicon-graphql-plain colored', experience: '1 ano' },
];

export const frontendSkills = [
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored', experience: '2 anos' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored', experience: '2 anos' },
  { name: 'React.js', icon: 'devicon-react-original colored', experience: '2 anos' },
  { name: 'Next.js', icon: 'devicon-nextjs-original-wordmark', experience: '2 anos' },
  { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored', experience: '2 anos' },
  // { name: 'Astro', icon: 'devicon-astro-plain', experience: '1 ano' },
];

export const databaseSkills = [
  { name: 'MySQL', icon: 'devicon-mysql-plain colored', experience: '2 anos' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored', experience: '2 anos' },
  { name: 'SQLite', icon: 'devicon-sqlite-plain colored', experience: '1 ano' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored', experience: '1 ano' },
  { name: 'Cassandra', icon: 'devicon-cassandra-plain colored', experience: '1 ano' },
  // { name: 'Oracle', icon: 'devicon-oracle-original colored', experience: '1 ano' },
  { name: 'Redis', icon: 'devicon-redis-plain colored', experience: '1 ano' },
];

export const messagingSkills = [
  { name: 'RabbitMQ', icon: 'devicon-rabbitmq-original colored', experience: '1 ano' },
  { name: 'Kafka', icon: 'devicon-apachekafka-original colored', experience: '1 ano' },
  // { name: 'gRPC', icon: 'devicon-google-plain colored', experience: '1 ano' },
  { name: 'WebSockets', icon: 'devicon-axios-plain colored', experience: '1 ano' },
  { name: 'Socket.IO', icon: 'devicon-socketio-plain', experience: '1 ano' },
];

export const devopsSkills = [
  { name: 'Docker', icon: 'devicon-docker-plain colored', experience: '2 anos' },
  { name: 'Git', icon: 'devicon-git-plain colored', experience: '2 anos' },
  { name: 'GitHub', icon: 'devicon-github-original', experience: '2 anos' },
  { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark colored', experience: '1 ano' },
  // { name: 'Linux', icon: 'devicon-linux-original', experience: '2 anos' },
];

export function SkillsContent() {
  const [activeCategory, setActiveCategory] = useState('backend');

  return (
    <div>
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <CategoryTabs
          categories={skillCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <TabsContent value="backend">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {backendSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="frontend">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {frontendSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="database">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {databaseSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="messaging">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {messagingSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="devops">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {devopsSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
