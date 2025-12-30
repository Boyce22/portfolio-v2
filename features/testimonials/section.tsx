import { PageHeader } from '@/shared/page-header';
import { Testimonial, TestimonialCard } from './testimonial-card';

const testimonials: Testimonial[] = [
  {
    id: 1,
    content:
      'Working with Bernardo was a great experience. A highly skilled developer with a practical approach to complex problems.',
    name: 'Gabriel Damico',
    role: 'Software Developer',
    company: 'Caixa Econômica Federal',
    avatar: 'https://i.ibb.co/hJfg6x3f/gabriel-damico.jpg',
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'Product Lead',
    company: 'Innovate Labs',
    content:
      'A true professional who understands both design and development. Our conversion rates increased by 40% after the redesign.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Founder',
    company: 'DesignCo',
    content:
      'Outstanding collaboration from start to finish. The code quality and architecture decisions were spot-on. Would recommend without hesitation.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Engineering Manager',
    company: 'Scale AI',
    content:
      'Incredible problem-solving skills. Tackled our most complex challenges with elegant solutions. The team was impressed.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 5,
    name: 'Amanda Foster',
    role: 'CEO',
    company: 'GrowthHub',
    content:
      'Transformed our vision into reality. The user experience improvements led to a significant boost in customer satisfaction scores.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 6,
    name: 'James Wilson',
    role: 'Tech Lead',
    company: 'DataFlow',
    content:
      'Clean code, clear communication, and consistent delivery. A developer who truly cares about quality and user experience.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  },
];

export function Testimonials() {
  return (
    <div className="h-screen flex justify-center px-6 py-24 md:px-12" id="testimonials">
      <div className="w-full max-w-7xl">
        <PageHeader
          title="Testimonials"
          description="What they say about my work and collaboration."
          separatorWidth={40}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 py-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'backwards' }}
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
