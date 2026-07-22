import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Magnetic from './Magnetic';

function InteractiveDotGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let width = (canvas.width = canvas.offsetWidth);
        let height = (canvas.height = canvas.offsetHeight);

        const mouse = { x: -1000, y: -1000 };

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        const handleMouseLeave = () => {
            mouse.x = -1000;
            mouse.y = -1000;
        };

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            initGrid();
        };

        window.addEventListener('resize', handleResize);
        const parent = canvas.parentElement;
        if (parent) {
            parent.addEventListener('mousemove', handleMouseMove);
            parent.addEventListener('mouseleave', handleMouseLeave);
        }

        const dots: { x: number; y: number }[] = [];
        const spacing = 32;

        const initGrid = () => {
            dots.length = 0;
            for (let x = spacing / 2; x < width; x += spacing) {
                for (let y = spacing / 2; y < height; y += spacing) {
                    dots.push({ x, y });
                }
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            
            const isDark = document.documentElement.classList.contains('dark');
            const dotColor = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.06)';
            const hoverColor = isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)';

            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i];
                const dx = mouse.x - dot.x;
                const dy = mouse.y - dot.y;
                const dist = Math.hypot(dx, dy);

                if (dist < 120) {
                    const scale = (120 - dist) / 120;
                    ctx.fillStyle = hoverColor;
                    ctx.beginPath();
                    // Subtle magnetic attraction pull on grid dots
                    ctx.arc(
                        dot.x + (dx * scale * 0.15), 
                        dot.y + (dy * scale * 0.15), 
                        1 + scale * 1.5, 
                        0, 
                        Math.PI * 2
                    );
                    ctx.fill();
                } else {
                    ctx.fillStyle = dotColor;
                    ctx.beginPath();
                    ctx.arc(dot.x, dot.y, 0.75, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            animationFrameId = requestAnimationFrame(draw);
        };

        initGrid();
        draw();

        return () => {
            window.removeEventListener('resize', handleResize);
            if (parent) {
                parent.removeEventListener('mousemove', handleMouseMove);
                parent.removeEventListener('mouseleave', handleMouseLeave);
            }
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0" />;
}

export default function Hero() {
    return (
        <section className="relative min-h-[100dvh] flex flex-col justify-center pt-24 pb-16 md:pt-24 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden bg-background">
            <InteractiveDotGrid />
            
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    
                    {/* Left Column: Text */}
                    <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[6rem] font-black tracking-tighter text-foreground leading-[1.05] mb-6">
                                SOFTWARE <br />
                                DEVELOPER.
                            </h1>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scaleX: 0 }}
                            animate={{ opacity: 1, scaleX: 1 }}
                            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="w-20 h-1 bg-foreground mb-8 origin-left"
                        />

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-xl font-light leading-relaxed tracking-wide"
                        >
                            I'm <strong className="font-semibold text-foreground">Irfan Rohimi</strong>. I build high-performance web platforms and seamless mobile experiences with a focus on precision and engineering elegance.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-wrap gap-6 items-center"
                        >
                            <Magnetic>
                                <Button size="lg" className="h-14 px-10 rounded-none text-base font-semibold tracking-wide uppercase cursor-pointer" asChild>
                                    <a href="#projects">
                                        See My Work
                                    </a>
                                </Button>
                            </Magnetic>
                            
                            <Magnetic>
                                <Button size="lg" variant="outline" className="h-14 px-10 rounded-none text-base font-semibold tracking-wide uppercase border-border hover:bg-foreground hover:text-background transition-colors cursor-pointer" asChild>
                                    <a href="assets/file/resume.pdf" target="_blank" rel="noopener noreferrer">
                                        View Resume
                                    </a>
                                </Button>
                            </Magnetic>
                            
                            <div className="flex items-center gap-4">
                                <Magnetic>
                                    <a href="https://github.com/fzirfn" target="_blank" rel="noreferrer" className="flex p-3 border border-border bg-background/50 hover:bg-foreground hover:text-background transition-colors duration-300">
                                        <Github className="h-5 w-5" />
                                        <span className="sr-only">GitHub</span>
                                    </a>
                                </Magnetic>
                                <Magnetic>
                                    <a href="https://www.linkedin.com/in/irfan-rohimi-1496a8319/" target="_blank" rel="noreferrer" className="flex p-3 border border-border bg-background/50 hover:bg-foreground hover:text-background transition-colors duration-300">
                                        <Linkedin className="h-5 w-5" />
                                        <span className="sr-only">LinkedIn</span>
                                    </a>
                                </Magnetic>
                                <Magnetic>
                                    <a href="mailto:fzirfan512@gmail.com" className="flex p-3 border border-border bg-background/50 hover:bg-foreground hover:text-background transition-colors duration-300">
                                        <Mail className="h-5 w-5" />
                                        <span className="sr-only">Email</span>
                                    </a>
                                </Magnetic>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Profile Picture */}
                    <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-[320px] aspect-[4/5] group/pic"
                        >
                            {/* Strict geometric framing with smooth hover transforms */}
                            <div className="absolute inset-0 border border-foreground/10 translate-x-4 translate-y-4 transition-transform duration-500 group-hover/pic:translate-x-2 group-hover/pic:translate-y-2" />
                            <div className="absolute inset-0 bg-muted border border-border overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                                <img 
                                    src="/assets/images/irfan-profile-crop.png" 
                                    alt="Faiz Irfan" 
                                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/pic:scale-105"
                                />
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
            
            {/* Minimalist Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-muted-foreground">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                    <ArrowDown className="w-4 h-4 text-muted-foreground" />
                </motion.div>
            </motion.div>
        </section>
    );
}

