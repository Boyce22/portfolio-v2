'use client';

import { ArrowUpRight, GithubIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  link?: string;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="shrink-0"
    >
      <div className="group relative h-64 w-76 overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-border hover:shadow-2xl hover:shadow-primary/5">
        <div className="absolute -inset-px rounded-2xl bg-linear-to-b from-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover opacity-30 transition-all duration-700 group-hover:scale-110 group-hover:opacity-50"
          />
          <div className="absolute inset-0 bg-linear-to-t from-card via-card/80 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="relative flex h-full flex-col justify-end p-6">
          <span className="mb-3 inline-flex w-fit items-center rounded-full border border-border/50 bg-secondary/50 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground backdrop-blur-sm transition-colors duration-300 group-hover:border-primary/30 group-hover:text-foreground">
            {project.category}
          </span>

          <h3 className="mb-2 text-xl font-bold text-foreground transition-transform duration-300 group-hover:translate-x-1">
            {project.title}
          </h3>

          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mb-4 flex flex-wrap gap-2">
            {project.tech.map((tech, techIndex) => (
              <span
                key={tech}
                className="rounded-md border border-border/30 bg-background/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-foreground"
                style={{ transitionDelay: `${techIndex * 50}ms` }}
              >
                {tech}
              </span>
            ))}
          </div>

          {project.link && (
            <div className="translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Button
                size="sm"
                variant="outline"
                className="w-full hover:cursor-pointer gap-2 border-border/50 bg-background/50 transition-all duration-300 hover:border-primary/50 hover:bg-primary/10"
                onClick={() => window.open(project.link, '_blank', 'noopener,noreferrer')}
              >
                <GithubIcon className="h-4 w-4" />
                View Code
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}