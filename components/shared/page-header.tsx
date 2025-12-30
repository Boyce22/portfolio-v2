interface PageHeaderProps {
  title: string;
  description: string;
  separatorWidth: number;
}

export function PageHeader({ title, description, separatorWidth }: PageHeaderProps) {
  return (
    <div className="bg-transparent flex flex-col gap-3">
      <h2 className="font-display text-2xl md:text-3xl text-left">{title}</h2>

      <div className="h-px bg-primary/40" style={{ width: `${separatorWidth}px` }} />

      <p className="max-w-2xl text-muted-foreground text-left">“{description}”</p>
    </div>
  );
}
