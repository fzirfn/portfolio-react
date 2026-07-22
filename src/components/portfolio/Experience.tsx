import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';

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
        date: 'Dec 2025 - Present',
        description: 'Focused on developing and maintaining modern web applications using the TALL stack and React.',
        skills: ['Laravel', 'React', 'MySQL']
    },
    {
        id: 2,
        type: 'work',
        title: 'K-Youth Graduate Development Program',
        organization: 'Aisling Consulting Sdn Bhd.',
        date: 'June 2025 - Nov 2025',
        description: 'Intensive training and development program focusing on professional skills and technical proficiency in full-stack development.',
        skills: ['Professional Skills', 'Full-stack Dev']
    },
    {
        id: 3,
        type: 'education',
        title: 'Bachelor of Information Technology',
        organization: 'Universiti Teknologi MARA (UiTM)',
        date: 'Oct 2022 - March 2025',
        description: 'Specialized in Software Engineering and Application Development.',
        skills: ['CGPA - 3.51']
    },
    {
        id: 4,
        type: 'work',
        title: 'Software Developer Internship',
        organization: 'Jomsoft Sdn Bhd.',
        date: 'Sept 2024 - Feb 2025',
        description: 'Assisted in building custom enterprise applications with modular architectures.',
        skills: ['Angular', 'PHP', 'MongoDB', 'Loopback']
    },
    {
        id: 5,
        type: 'work',
        title: 'IT support and Web Developer Internship',
        organization: 'University Malaysia Kelantan (UMK)',
        date: 'Aug 2021 - March 2023',
        description: 'Built university resource tracking and supported local IT web infrastructure.',
        skills: ['Vanilla PHP', 'MySQL']
    },
    {
        id: 6,
        type: 'education',
        title: 'Diploma in Science Computer',
        organization: 'Universiti Teknologi MARA (UiTM)',
        date: 'Oct 2019 - March 2022',
        description: 'Core computer science curriculum including data structures, algorithms, and databases.',
        skills: ['CGPA - 3.51']
    },
    {
        id: 7,
        type: 'education',
        title: 'Sijil Pelajaran Malaysia',
        organization: 'Maahad Amir Indra Petra',
        date: 'Jan 2017 - Dec 2018',
        description: 'Secondary education with focus on science and mathematics.',
        skills: []
    }
];

type FilterType = 'all' | 'work' | 'education';

export default function Experience() {
    const [filter, setFilter] = useState<FilterType>('all');
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll progress within the timeline container to animate the progress line height
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 25,
        restDelta: 0.001
    });

    const filteredItems = timelineData.filter(item => {
        if (filter === 'all') return true;
        return item.type === filter;
    });

    const tabs: { id: FilterType; label: string }[] = [
        { id: 'all', label: 'Chronology' },
        { id: 'work', label: 'Work' },
        { id: 'education', label: 'Education' }
    ];

    return (
        <section id="experience" className="py-24 md:py-32 border-t border-border overflow-hidden bg-background">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                
                {/* Section Header with dynamic sliding Filter Tabs */}
                <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <h3 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                            PROFESSIONAL <br/> JOURNEY.
                        </h3>
                    </div>

                    {/* Sliding Filter Pills */}
                    <div className="flex bg-muted p-1 border border-border/40 relative">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setFilter(tab.id)}
                                className={`px-5 py-2 text-xs font-mono uppercase tracking-widest relative z-10 transition-colors duration-300 cursor-pointer ${
                                    filter === tab.id ? 'text-background dark:text-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                {tab.label}
                                {filter === tab.id && (
                                    <motion.div 
                                        layoutId="active-experience-tab"
                                        className="absolute inset-0 bg-foreground -z-10"
                                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Timeline Container */}
                <div ref={containerRef} className="relative max-w-3xl mx-auto pl-8 sm:pl-12">
                    
                    {/* Background track line */}
                    <div className="absolute left-[4.5px] top-2 bottom-2 w-[1px] bg-border/40" />

                    {/* Scroll drawing progress line overlay */}
                    <motion.div 
                        style={{ scaleY, originY: 0 }}
                        className="absolute left-[4px] top-2 bottom-2 w-[2px] bg-foreground"
                    />

                    <div className="space-y-16">
                        <AnimatePresence mode="popLayout">
                            {filteredItems.map((item, index) => (
                                <motion.div 
                                    key={`${item.type}-${item.id}`}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative"
                                >
                                    {/* Timeline bullet dot */}
                                    <motion.div 
                                        viewport={{ once: false, margin: "-10%" }}
                                        whileInView={{ scale: [1, 1.3, 1], backgroundColor: "var(--foreground)" }}
                                        className="absolute left-[-35.5px] sm:left-[-39.5px] top-2 w-2 h-2 border border-foreground bg-background transition-colors duration-500"
                                    />

                                    <div className="mb-2 text-xs font-mono font-bold tracking-widest text-muted-foreground uppercase">
                                        {item.date} • <span className="text-foreground/80">{item.type}</span>
                                    </div>
                                    
                                    <h4 className="text-2xl font-bold tracking-tight mb-1">
                                        {item.title}
                                    </h4>
                                    
                                    <div className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4">
                                        {item.organization}
                                    </div>

                                    {item.description && (
                                        <p className="text-muted-foreground font-light leading-relaxed mb-5 max-w-2xl text-sm md:text-base">
                                            {item.description}
                                        </p>
                                    )}

                                    {item.skills.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {item.skills.map(skill => (
                                                <span 
                                                    key={skill} 
                                                    className="text-[10px] uppercase tracking-widest font-mono font-semibold px-2.5 py-1 border border-border bg-muted/20 text-foreground"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

