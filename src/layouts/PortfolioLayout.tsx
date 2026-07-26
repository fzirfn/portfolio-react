import Cursor from '@/components/portfolio/Cursor';
import Magnetic from '@/components/portfolio/Magnetic';
import { useAppearance } from '@/hooks/use-appearance';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, List, Moon, Sun, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Work', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

function ThemeToggle() {
    const { appearance, updateAppearance } = useAppearance();
    const isDark = appearance === 'dark';

    return (
        <button
            onClick={() => updateAppearance(isDark ? 'light' : 'dark')}
            aria-label="Toggle theme"
            className="relative flex h-9 w-9 items-center justify-center border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={isDark ? 'sun' : 'moon'}
                    initial={{ rotate: -60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 60, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex"
                >
                    {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </motion.span>
            </AnimatePresence>
        </button>
    );
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Cursor />

            {/* Scroll progress */}
            <motion.div
                style={{ scaleX: progress }}
                className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-accent"
            />

            {/* Header */}
            <header
                className={`fixed left-0 right-0 top-0 z-[70] transition-all duration-300 ${
                    scrolled ? 'border-b border-border bg-background/85 backdrop-blur-md' : 'bg-transparent'
                }`}
            >
                <div className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between md:h-[72px]">
                    <a href="#" className="font-display text-lg font-bold tracking-tight">
                        IRFAN<span className="text-accent">.</span>ROHIMI
                    </a>

                    {/* Desktop nav */}
                    <nav className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                        <ThemeToggle />
                    </nav>

                    {/* Mobile controls */}
                    <div className="flex items-center gap-3 md:hidden">
                        <ThemeToggle />
                        <button
                            onClick={() => setMenuOpen((v) => !v)}
                            aria-label="Toggle menu"
                            className="flex h-9 w-9 items-center justify-center border border-border"
                        >
                            {menuOpen ? <X className="h-4 w-4" /> : <List className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.nav
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden border-b border-border bg-background md:hidden"
                        >
                            <div className="container-px flex flex-col gap-1 py-4">
                                {navLinks.map((link, i) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        initial={{ x: -12, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="border-b border-border/50 py-3 font-mono text-xs uppercase tracking-[0.25em] last:border-b-0"
                                    >
                                        {link.label}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>

            <main>{children}</main>

            {/* Footer */}
            <footer className="border-t border-border">
                <div className="container-px mx-auto max-w-7xl py-14">
                    <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
                        <div>
                            <div className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                                IRFAN<span className="text-accent">.</span>ROHIMI
                            </div>
                            <p className="mt-3 max-w-xs text-sm font-light text-muted-foreground">
                                Software & mobile developer crafting precise, performant digital products.
                            </p>
                        </div>

                        <div className="flex flex-col gap-6 md:items-end">
                            <nav className="flex flex-wrap gap-6">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </nav>
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                                    © {new Date().getFullYear()} — Kuala Lumpur
                                </span>
                                <Magnetic>
                                    <button
                                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                        aria-label="Back to top"
                                        className="flex h-10 w-10 items-center justify-center border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                                    >
                                        <ArrowUp className="h-4 w-4" />
                                    </button>
                                </Magnetic>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
