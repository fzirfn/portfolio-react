import AppearanceToggleDropdown from '@/components/appearance-dropdown';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function PortfolioLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex gap-2 items-center"
                    >
                        <span className="font-bold text-xl tracking-tight">Irfan Rohimi.</span>
                    </motion.div>

                    <motion.nav 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="hidden md:flex gap-6 items-center font-medium text-sm text-muted-foreground"
                    >
                        <a href="#about" className="hover:text-foreground transition-colors">About</a>
                        <a href="#experience" className="hover:text-foreground transition-colors">Experience</a>
                        <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
                        <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
                        <a href="assets/file/resume.pdf" target="_blank" rel="noopener noreferrer" className="ml-4 font-bold text-foreground border-b border-foreground pb-0.5 hover:text-muted-foreground hover:border-muted-foreground transition-colors">Resume</a>
                    </motion.nav>

                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-4"
                    >
                        <AppearanceToggleDropdown />
                        {/* Mobile menu could go here */}
                    </motion.div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t border-border/40 py-8 md:py-12 mt-20">
                <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Irfan Rohimi. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <a href="https://github.com/fzirfn" className="text-muted-foreground hover:text-foreground transition-colors">
                            GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/irfan-rohimi-1496a8319/" className="text-muted-foreground hover:text-foreground transition-colors">
                            LinkedIn
                        </a>
                        <a href="https://wa.me/60195278315" className="text-muted-foreground hover:text-foreground transition-colors">
                            Whatsapp
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
