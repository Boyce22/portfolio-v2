'use client';

import { motion } from 'framer-motion';

export type SkillExpierence = {
  name: string;
  icon: string;
  experience?: string;
};

export interface SkillCardProps {
  skill: SkillExpierence;
  index: number;
}

export function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="border-muted w-76 bg-card/50 hover:border-primary/20 flex flex-col items-center border p-6 text-center backdrop-blur-sm transition-colors duration-300"
      >
        <i className={`${skill.icon} mb-4 text-4xl`} />
        <h3 className="mb-2 text-lg font-semibold">{skill.name}</h3>
        {skill.experience && (
          <span className="bg-muted text-muted-foreground rounded-sm px-2 py-1 text-xs">{skill.experience}</span>
        )}
      </motion.div>
    </>
  );
}
