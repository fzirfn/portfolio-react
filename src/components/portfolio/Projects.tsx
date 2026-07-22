import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import Magnetic from './Magnetic';

interface Project {
    id: number;
    title: string;
    category: string;
    image: string;
    link: string;
    span: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: "E-Commerce Mobile App",
        category: "React Native / Node.js",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop",
        link: "#",
        span: "md:col-span-8 md:row-span-2"
    },
    {
        id: 2,
        title: "Finance Dashboard",
        category: "Next.js / Tailwind",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
        link: "#",
        span: "md:col-span-4 md:row-span-1"
    },
    {
        id: 3,
        title: "Task Management",
        category: "Laravel / React",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800&auto=format&fit=crop",
        link: "#",
        span: "md:col-span-4 md:row-span-1"
    },
    {
        id: 4,
        title: "AI Image Generator",
        category: "Vue.js / OpenAI",
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop",
        link: "#",
        span: "md:col-span-12 md:row-span-1"
    }
];

function InteractiveProjectCard({ project, index }: { project: Project; index: number }) {
    const cardRef = useRef<HTMLAnchorElement>(null);
    
    // Set up motion values for cursor tracking
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 20, mass: 0.1 };
    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        // Center the 40px (w-10 h-10) indicator circle around the actual pointer tip
        const x = e.clientX - rect.left - 20;
        const y = e.clientY - rect.top - 20;
        
        mouseX.set(x);
        mouseY.set(y);
    };

    return (
        <motion.a 
            href={project.link}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative block overflow-hidden border border-border bg-muted/20 cursor-pointer ${project.span}`}
        >
            <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-[1.03] group-hover:opacity-90 transition-all duration-700 ease-out"
            />
            {/* Premium radial vignette shade */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-85" />
            
            {/* Mouse tracking follow cursor button */}
            <motion.div 
                style={{ x: smoothX, y: smoothY }}
                className="absolute top-0 left-0 w-10 h-10 rounded-full border border-foreground bg-background flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-300 z-20"
            >
                <ArrowUpRight className="w-5 h-5 text-foreground" />
            </motion.div>

            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10 pointer-events-none">
                {/* Top Tag */}
                <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 border border-border/40 bg-background/85 backdrop-blur-sm text-foreground">
                        {project.category}
                    </span>
                </div>

                {/* Bottom Details */}
                <div>
                    <h4 className="text-2xl md:text-3xl font-black tracking-tight text-foreground uppercase mb-2">
                        {project.title}
                    </h4>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">
                        View Project
                    </p>
                </div>
            </div>
        </motion.a>
    );
}

export default function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32 border-t border-border overflow-hidden bg-background">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <h3 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                            DIGITAL <br/> CRAFTSMANSHIP.
                        </h3>
                    </div>
                    
                    <Magnetic>
                        <a 
                            href="https://github.com/fzirfn" 
                            target="_blank" 
                            rel="noreferrer"
                            className="group flex items-center gap-2 text-xs font-mono uppercase tracking-widest border-b border-foreground pb-1 hover:text-muted-foreground hover:border-muted-foreground transition-colors cursor-pointer"
                        >
                            View Github
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </Magnetic>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">
                    {projects.map((project, index) => (
                        <InteractiveProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

