import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import Reveal, { EASE } from './Reveal';
import SectionHeading from './SectionHeading';

type ItemType = 'work' | 'education';

interface TimelineItem {
    id: number;
    type: ItemType;
    title: string;
    organization: string;
    date: string;
    description: string;
    skills: string[];
}

const timelineData: TimelineItem[] = [
    {
        id: 1,
        type: 'work',
        title: 'IT and Software Developer',
        organization: 'KLVTech Sdn Bhd.',
        date: 'Dec 2025 — Present',
        description: 'Developing and maintaining modern web applications using the TALL stack and React.',
        skills: ['Laravel', 'React', 'MySQL'],
    },
    {
        id: 2,
        type: 'work',
        title: 'K-Youth Graduate Development Program',
        organization: 'Aisling Consulting Sdn Bhd.',
        date: 'Jun 2025 — Nov 2025',
        description: 'Intensive training program focused on professional skills and technical proficiency in full-stack development.',
        skills: ['Professional Skills', 'Full-stack Dev'],
    },
    {
        id: 3,
        type: 'education',
        title: 'Bachelor of Information Technology',
        organization: 'Universiti Teknologi MARA (UiTM)',
        date: 'Oct 2022 — Mar 2025',
        description: 'Specialized in Software Engineering and Application Development.',
        skills: ['CGPA — 3.51'],
    },
    {
        id: 4,
        type: 'work',
        title: 'Software Developer Internship',
        organization: 'Jomsoft Sdn Bhd.',
        date: 'Sep 2024 — Feb 2025',
        description: 'Built custom enterprise applications with modular architectures.',
        skills: ['Angular', 'PHP', 'MongoDB', 'LoopBack'],
    },
    {
        id: 5,
        type: 'work',
        title: 'IT Support & Web Developer Internship',
        organization: 'Universiti Malaysia Kelantan (UMK)',
        date: 'Aug 2021 — Mar 2023',
        description: 'Built university resource tracking and supported local IT web infrastructure.',
        skills: ['Vanilla PHP', 'MySQL'],
    },
    {
        id: 6,
        type: 'education',
        title: 'Diploma in Computer Science',
        organization: 'Universiti Teknologi MARA (UiTM)',
        date: 'Oct 2019 — Mar 2022',
        description: 'Core CS curriculum: data structures, algorithms, and databases.',
        skills: ['CGPA — 3.51'],
    },
    {
        id: 7,
        type: 'education',
        title: 'Sijil Pelajaran Malaysia',
        organization: 'Maahad Amir Indra Petra',
        date: 'Jan 2017 — Dec 2018',
        description: 'Secondary education with a focus on science and mathematics.',
        skills: [],
    },
];

type FilterType = 'all' | 'work' | 'education';

const tabs: { id: FilterType; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'work', label: 'Work' },
    { id: 'education', label: 'Education' },
];

export default function Experience() {
    const [filter, setFilter] = useState<FilterType>('all');
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start 70%', 'end 60%'],
    });

    const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

    const filtered = timelineData.filter((item) => filter === 'all' || item.type === filter);

    return (
        <section id="experience" className="relative border-t border-border py-24 md:py-36">
            <div className="container-px mx-auto max-w-7xl">
                <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
                    <SectionHeading
                        index="02"
                        eyebrow="Experience"
                        title={
                            <>
                                Professional
                                <br />
                                journey.
                            </>
                        }
                    />

                    {/* Filter tabs */}
                    <Reveal delay={0.15}>
                        <div className="flex border border-border">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setFilter(tab.id)}
                                    className={`relative px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                                        filter === tab.id ? 'text-background' : 'text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    {filter === tab.id && (
                                        <motion.span
                                            layoutId="exp-tab"
                                            className="absolute inset-0 bg-foreground"
                                            transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                                        />
                                    )}
                                    <span className="relative">{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </Reveal>
                </div>

                {/* Timeline */}
                <div ref={containerRef} className="relative mx-auto mt-20 max-w-3xl pl-10 sm:pl-14">
                    {/* Track */}
                    <div className="absolute bottom-1 left-[5px] top-1 w-px bg-border" />
                    {/* Progress */}
                    <motion.div
                        style={{ scaleY, originY: 0 }}
                        className="absolute bottom-1 left-[4.5px] top-1 w-[2px] bg-accent"
                    />

                    <div className="space-y-14">
                        <AnimatePresence mode="popLayout">
                            {filtered.map((item) => (
                                <motion.article
                                    key={`${item.type}-${item.id}`}
                                    layout
                                    initial={{ opacity: 0, x: -18 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 18 }}
                                    transition={{ duration: 0.5, ease: EASE }}
                                    className="group relative"
                                >
                                    {/* Node */}
                                    <span className="absolute -left-[35px] top-[7px] h-[9px] w-[9px] border border-foreground/50 bg-background transition-colors duration-300 group-hover:border-accent group-hover:bg-accent sm:-left-[51px]" />

                                    <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                                        {item.date}
                                        <span className="mx-2 text-border">/</span>
                                        <span className={item.type === 'work' ? 'text-accent' : 'text-foreground'}>{item.type}</span>
                                    </div>

                                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight transition-colors duration-300 group-hover:text-accent md:text-[1.7rem]">
                                        {item.title}
                                    </h3>

                                    <div className="mt-1 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                                        {item.organization}
                                    </div>

                                    {item.description && (
                                        <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-muted-foreground md:text-[15px]">
                                            {item.description}
                                        </p>
                                    )}

                                    {item.skills.length > 0 && (
                                        <div className="mt-5 flex flex-wrap gap-1.5">
                                            {item.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:border-foreground/30 group-hover:text-foreground"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
