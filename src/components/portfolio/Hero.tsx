import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import { useEffect, useRef } from 'react';
import Magnetic from './Magnetic';
import { EASE } from './Reveal';

/* ------------------------------------------------------------------ */
/* Interactive dot field — reacts to cursor with displacement + glow   */
/* ------------------------------------------------------------------ */
function DotField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let raf: number;
        let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
        let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);

        const mouse = { x: -9999, y: -9999 };
        const spacing = 34 * window.devicePixelRatio;
        let dots: { x: number; y: number }[] = [];

        const build = () => {
            dots = [];
            for (let x = spacing / 2; x < width; x += spacing) {
                for (let y = spacing / 2; y < height; y += spacing) {
                    dots.push({ x, y });
                }
            }
        };

        const onMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = (e.clientX - rect.left) * window.devicePixelRatio;
            mouse.y = (e.clientY - rect.top) * window.devicePixelRatio;
        };
        const onLeave = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };
        const onResize = () => {
            width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            build();
        };

        const parent = canvas.parentElement;
        parent?.addEventListener('mousemove', onMove);
        parent?.addEventListener('mouseleave', onLeave);
        window.addEventListener('resize', onResize);

        const RADIUS = 150 * window.devicePixelRatio;

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            const dark = document.documentElement.classList.contains('dark');
            const base = dark ? 'rgba(245,240,232,0.14)' : 'rgba(28,25,23,0.10)';
            const hot = dark ? 'rgba(251,146,60,0.9)' : 'rgba(194,65,12,0.85)';

            for (const d of dots) {
                const dx = mouse.x - d.x;
                const dy = mouse.y - d.y;
                const dist = Math.hypot(dx, dy);

                if (dist < RADIUS) {
                    const t = 1 - dist / RADIUS;
                    ctx.fillStyle = hot;
                    ctx.globalAlpha = 0.25 + t * 0.75;
                    ctx.beginPath();
                    ctx.arc(d.x + dx * t * 0.18, d.y + dy * t * 0.18, (1 + t * 2.2) * window.devicePixelRatio, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = 1;
                } else {
                    ctx.fillStyle = base;
                    ctx.beginPath();
                    ctx.arc(d.x, d.y, window.devicePixelRatio, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            raf = requestAnimationFrame(draw);
        };

        build();
        draw();

        return () => {
            parent?.removeEventListener('mousemove', onMove);
            parent?.removeEventListener('mouseleave', onLeave);
            window.removeEventListener('resize', onResize);
            cancelAnimationFrame(raf);
        };
    }, []);

    return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />;
}

/* ------------------------------------------------------------------ */
/* Kinetic headline line — words slide up with staggered clipping      */
/* ------------------------------------------------------------------ */
function HeadlineLine({ words, delay, outline = false }: { words: string[]; delay: number; outline?: boolean }) {
    return (
        <span className="block overflow-hidden pb-[0.08em]">
            <span className="flex flex-wrap gap-x-[0.22em]">
                {words.map((word, i) => (
                    <span key={i} className="inline-block overflow-hidden">
                        <motion.span
                            initial={{ y: '110%' }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.9, delay: delay + i * 0.09, ease: EASE }}
                            className={`inline-block ${outline ? 'text-outline' : ''}`}
                        >
                            {word}
                        </motion.span>
                    </span>
                ))}
            </span>
        </span>
    );
}

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */
const MARQUEE_ITEMS = ['React', 'TypeScript', 'Laravel', 'Kotlin', 'Flutter', 'Next.js', 'MySQL', 'Framer Motion', 'Docker', 'Tailwind CSS'];

function Marquee() {
    const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
    return (
        <div className="relative overflow-hidden border-y border-border bg-foreground py-3 text-background">
            <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
                {row.map((item, i) => (
                    <span key={i} className="flex items-center gap-8 font-mono text-xs font-medium uppercase tracking-[0.3em]">
                        {item}
                        <span className="text-accent">✦</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export default function Hero() {
    const reduce = useReducedMotion();
    const portraitRef = useRef<HTMLDivElement>(null);

    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 16 });
    const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 16 });

    const onPortraitMove = (e: React.MouseEvent) => {
        if (reduce || !portraitRef.current) return;
        const rect = portraitRef.current.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const onPortraitLeave = () => {
        mx.set(0);
        my.set(0);
    };

    return (
        <section className="relative flex min-h-[100dvh] flex-col overflow-hidden">
            <DotField />

            {/* Main content */}
            <div className="container-px relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center pt-28 pb-10">
                <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-12">
                    {/* Left — headline */}
                    <div className="order-2 lg:order-1 lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                            className="mb-8 flex items-center gap-3"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                            </span>
                            <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                                Available for work — Kuala Lumpur
                            </span>
                        </motion.div>

                        <h1 className="font-display text-[clamp(3rem,9.5vw,8.25rem)] font-bold uppercase leading-[0.92] tracking-tight">
                            <HeadlineLine words={['Software']} delay={0.25} />
                            <HeadlineLine words={['Developer', '&']} delay={0.4} outline />
                            <HeadlineLine words={['Mobile', 'Engineer']} delay={0.55} />
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
                            className="mt-8 max-w-lg text-lg font-light leading-relaxed text-muted-foreground"
                        >
                            I'm <span className="font-medium text-foreground">Irfan Rohimi</span> — I build high-performance web
                            platforms and seamless mobile experiences with precision and engineering elegance.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 1.05, ease: EASE }}
                            className="mt-10 flex flex-wrap items-center gap-4"
                        >
                            <Magnetic>
                                <a
                                    href="#projects"
                                    className="group inline-flex h-13 items-center gap-3 bg-foreground px-8 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent hover:text-accent-foreground"
                                >
                                    See my work
                                    <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                                </a>
                            </Magnetic>
                            <Magnetic>
                                <a
                                    href="/assets/file/RESUME.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex h-13 items-center gap-3 border border-foreground/40 px-8 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                                >
                                    Résumé
                                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                            </Magnetic>
                        </motion.div>
                    </div>

                    {/* Right — portrait */}
                    <div className="order-1 lg:order-2 lg:col-span-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
                            className="relative mx-auto w-full max-w-[300px]"
                            style={{ perspective: 800 }}
                        >
                            <motion.div
                                ref={portraitRef}
                                onMouseMove={onPortraitMove}
                                onMouseLeave={onPortraitLeave}
                                style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
                                className="relative aspect-[4/5]"
                            >
                                {/* Offset frame */}
                                <div className="absolute inset-0 translate-x-3 translate-y-3 border border-foreground/25" />
                                <div className="absolute inset-0 overflow-hidden border border-foreground/60 bg-muted">
                                    <img
                                        src="/assets/images/irfan-profile-crop.png"
                                        alt="Irfan Rohimi"
                                        className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                                    />
                                </div>
                                {/* Caption chip */}
                                <div className="absolute -bottom-4 -left-4 border border-foreground/60 bg-background px-4 py-2">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                                        Irfan Rohimi — <span className="text-accent">EST. 2019</span>
                                    </span>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Bottom marquee */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.3 }}
                className="relative z-10"
            >
                <Marquee />
            </motion.div>
        </section>
    );
}
