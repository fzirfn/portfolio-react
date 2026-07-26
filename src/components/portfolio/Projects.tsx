import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { useRef } from 'react';
import Magnetic from './Magnetic';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

interface Project {
    id: number;
    index: string;
    title: string;
    category: string;
    year: string;
    image: string;
    link: string;
    span: string;
}

const projects: Project[] = [
    {
        id: 1,
        index: '01',
        title: 'E-Commerce Mobile App',
        category: 'React Native / Node.js',
        year: '2025',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
        link: '#',
        span: 'md:col-span-7 md:row-span-2',
    },
    {
        id: 2,
        index: '02',
        title: 'Finance Dashboard',
        category: 'Next.js / Tailwind',
        year: '2025',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
        link: '#',
        span: 'md:col-span-5',
    },
    {
        id: 3,
        index: '03',
        title: 'Task Management',
        category: 'Laravel / React',
        year: '2024',
        image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800&auto=format&fit=crop',
        link: '#',
        span: 'md:col-span-5',
    },
    {
        id: 4,
        index: '04',
        title: 'AI Image Generator',
        category: 'Vue.js / OpenAI',
        year: '2024',
        image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop',
        link: '#',
        span: 'md:col-span-12',
    },
];

function ProjectCard({ project, i }: { project: Project; i: number }) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLAnchorElement>(null);

    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 160, damping: 20, mass: 0.2 });
    const sy = useSpring(my, { stiffness: 160, damping: 20, mass: 0.2 });

    const onMove = (e: React.MouseEvent) => {
        if (reduce || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mx.set(e.clientX - rect.left - 24);
        my.set(e.clientY - rect.top - 24);
    };

    return (
        <Reveal delay={i * 0.08} className={project.span}>
            <motion.a
                ref={ref}
                href={project.link}
                onMouseMove={onMove}
                data-cursor="hover"
                className="group relative block h-full min-h-[300px] overflow-hidden border border-border bg-muted md:min-h-0"
            >
                <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-45 grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-75 group-hover:grayscale-0"
                />
                {/* Ink vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

                {/* Cursor-follow action chip */}
                {!reduce && (
                    <motion.div
                        style={{ x: sx, y: sy }}
                        className="pointer-events-none absolute left-0 top-0 z-20 flex h-12 w-12 items-center justify-center border border-foreground bg-background opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                        <ArrowUpRight className="h-5 w-5 text-foreground" />
                    </motion.div>
                )}

                <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-8">
                    <div className="flex items-start justify-between">
                        <span className="border border-foreground/20 bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
                            {project.category}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                            {project.year}
                        </span>
                    </div>

                    <div>
                        <span className="font-mono text-[10px] tracking-[0.3em] text-accent">{project.index}</span>
                        <h3 className="mt-1 font-display text-2xl font-bold uppercase leading-none tracking-tight md:text-3xl">
                            {project.title}
                        </h3>
                        <div className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
                            View project
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </div>
                    </div>
                </div>
            </motion.a>
        </Reveal>
    );
}

export default function Projects() {
    return (
        <section id="projects" className="relative border-t border-border py-24 md:py-36">
            <div className="container-px mx-auto max-w-7xl">
                <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
                    <SectionHeading
                        index="03"
                        eyebrow="Selected Work"
                        title={
                            <>
                                Digital
                                <br />
                                craftsmanship.
                            </>
                        }
                    />

                    <Reveal delay={0.15}>
                        <Magnetic>
                            <a
                                href="https://github.com/fzirfn"
                                target="_blank"
                                rel="noreferrer"
                                className="group inline-flex items-center gap-2 border-b border-foreground pb-1 font-mono text-[11px] uppercase tracking-[0.25em] transition-colors hover:border-accent hover:text-accent"
                            >
                                View GitHub
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                        </Magnetic>
                    </Reveal>
                </div>

                <div className="mt-20 grid auto-rows-[300px] grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[280px]">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
