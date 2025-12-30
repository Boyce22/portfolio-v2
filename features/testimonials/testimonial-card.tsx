import { Quote } from 'lucide-react';

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="group relative h-auto w-full max-w-md overflow-hidden rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500">
      {/* Glow effect */}
      <div className="absolute -inset-px rounded-2xl bg-linear-to-b from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Quote icon background */}
      <div className="absolute -right-4 -top-4 opacity-5 transition-opacity duration-500">
        <Quote className="h-32 w-32 rotate-180 text-foreground" />
      </div>

      <div className="relative p-8">
        {/* Content */}
        <p className="mb-6 text-base leading-relaxed text-muted-foreground transition-colors duration-300">
          "{testimonial.content}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-linear-to-br from-primary/20 to-transparent opacity-0 blur-sm transition-opacity duration-500 " />
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="relative h-12 w-12 rounded-full object-cover ring-2 ring-border/50 transition-all duration-300"
            />
          </div>
          <div>
            <h4 className="font-semibold text-foreground transition-all duration-300">{testimonial.name}</h4>
            <p className="text-sm text-muted-foreground">
              {testimonial.role} <span className="text-border">•</span> {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
