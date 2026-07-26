import Reveal from './Reveal';

interface SectionHeadingProps {
    index: string;
    eyebrow: string;
    title: React.ReactNode;
    className?: string;
}

/** Consistent editorial section header: index marker, eyebrow rule, display title. */
export default function SectionHeading({ index, eyebrow, title, className = '' }: SectionHeadingProps) {
    return (
        <div className={className}>
            <Reveal>
                <div className="mb-6 flex items-center gap-4">
                    <span className="font-mono text-xs font-medium tracking-[0.25em] text-accent">{index}</span>
                    <span className="h-px w-12 bg-foreground/30" />
                    <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">{eyebrow}</span>
                </div>
            </Reveal>
            <Reveal delay={0.08}>
                <h2 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[0.95] tracking-tight">
                    {title}
                </h2>
            </Reveal>
        </div>
    );
}
