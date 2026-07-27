import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Reveal, { EASE } from './Reveal';
import SectionHeading from './SectionHeading';

/* ------------------------------------------------------------------ */
/* Code snippets                                                       */
/* ------------------------------------------------------------------ */
const codeSnippets = {
    frontend: {
        filename: 'Portfolio.tsx',
        code: `import { motion } from 'framer-motion';

export const Developer = () => {
  const priorities = ['Performance', 'Elegance', 'Scale'];

  return (
    <div className="craftsmanship">
      {priorities.map(p => <Focus key={p} value={p} />)}
    </div>
  );
};`,
    },
    backend: {
        filename: 'CoreEngine.php',
        code: `<?php

namespace App\\Http\\Controllers;

class CoreEngine extends Controller {
    public function execute(Request $request) {
        $data = $request->validated();

        return response()->json([
            'status'  => 'ready',
            'latency' => 'optimized',
        ]);
    }
}`,
    },
    mobile: {
        filename: 'MainActivity.kt',
        code: `package com.irfan.portfolio

import android.os.Bundle

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        initNativeEngine()
    }
}`,
    },
};

type TabKey = keyof typeof codeSnippets;

/* ------------------------------------------------------------------ */
/* Capability cells                                                    */
/* ------------------------------------------------------------------ */
const capabilities = [
    {
        index: '01',
        title: 'Frontend Systems',
        body: 'High-performance interfaces, responsive layouts, and fluid motion that feels inevitable.',
        skills: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vue'],
    },
    {
        index: '02',
        title: 'Backend Architecture',
        body: 'Secure APIs, robust databases, and modular server-side design built to be maintained.',
        skills: ['PHP', 'Laravel', 'MySQL', 'REST APIs'],
    },
    {
        index: '03',
        title: 'Mobile Applications',
        body: 'Native and cross-platform apps for Android and iOS with platform-true behavior.',
        skills: ['Kotlin', 'Flutter', 'Java', 'Android', 'iOS'],
    },
    {
        index: '04',
        title: 'Workflow & Tools',
        body: 'Containerized environments, disciplined version control, and vector-first prototyping.',
        skills: ['Git', 'Docker', 'Figma'],
    },
];

function CapabilityCell({ cap, i }: { cap: (typeof capabilities)[number]; i: number }) {
    return (
        <Reveal delay={i * 0.08} className="group relative border-b border-border p-8 last:border-b-0 md:border-b-0 md:border-l md:first:border-l-0 md:p-10">
            <span className="font-mono text-xs tracking-[0.25em] text-accent">{cap.index}</span>
            <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-tight">{cap.title}</h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">{cap.body}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
                {cap.skills.map((s) => (
                    <span
                        key={s}
                        className="border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:border-foreground/30 group-hover:text-foreground"
                    >
                        {s}
                    </span>
                ))}
            </div>
        </Reveal>
    );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */
export default function About() {
    const [activeTab, setActiveTab] = useState<TabKey>('frontend');

    return (
        <section id="about" className="relative border-t border-border py-24 md:py-36">
            <div className="container-px mx-auto max-w-7xl">
                <SectionHeading
                    index="01"
                    eyebrow="About"
                    title={
                        <>
                            Engineering
                            <br />
                            with intent.
                        </>
                    }
                />

                {/* Bio + code preview */}
                <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
                    {/* Bio */}
                    <Reveal className="lg:col-span-5" delay={0.1}>
                        <div className="space-y-6 text-lg font-light leading-relaxed text-muted-foreground">
                            <p>
                                I'm a dedicated developer with a strong foundation in modern web applications and digital
                                experiences — solutions that are not only functional, but intuitive and meaningful.
                            </p>
                            <p>
                                From professional work and real-world projects, I've built systems that demand careful
                                thinking, problem-solving, and attention to detail. I value clean, maintainable code and
                                approaching every project with clarity and structure.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
                            {[
                                { n: '5+', label: 'Years building' },
                                { n: '3.51', label: 'Degree CGPA' },
                                { n: '∞', label: 'Curiosity' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                                        {stat.n}
                                    </div>
                                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    {/* Code window */}
                    <Reveal className="lg:col-span-7" delay={0.18}>
                        <div className="flex h-full min-h-[380px] flex-col overflow-hidden border border-foreground/15 bg-[#141210] text-stone-300">
                            {/* Title bar */}
                            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                                <div className="flex gap-1.5">
                                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                                </div>
                                <div className="flex gap-1">
                                    {(Object.keys(codeSnippets) as TabKey[]).map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`relative px-3 py-1.5 font-mono text-[11px] transition-colors ${
                                                activeTab === tab ? 'text-white' : 'text-stone-500 hover:text-stone-300'
                                            }`}
                                        >
                                            {activeTab === tab && (
                                                <motion.span
                                                    layoutId="about-tab"
                                                    className="absolute inset-0 bg-white/10"
                                                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                                />
                                            )}
                                            <span className="relative">{codeSnippets[tab].filename}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Code body */}
                            <div className="relative flex-1 overflow-auto p-6">
                                <AnimatePresence mode="wait">
                                    <motion.pre
                                        key={activeTab}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.25, ease: EASE }}
                                        className="font-mono text-[12.5px] leading-relaxed text-stone-400"
                                    >
                                        <code>{codeSnippets[activeTab].code}</code>
                                    </motion.pre>
                                </AnimatePresence>
                                {/* Accent caret line */}
                                <span className="pointer-events-none absolute left-0 top-0 h-full w-[2px] bg-accent/60" />
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* Capability strip */}
                <div className="mt-20 grid grid-cols-1 border-y border-border md:grid-cols-4 md:divide-y-0">
                    {capabilities.map((cap, i) => (
                        <CapabilityCell key={cap.index} cap={cap} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
