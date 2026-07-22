import { motion } from 'framer-motion';
import { useState } from 'react';

const codeSnippets = {
    frontend: {
        filename: 'Portfolio.tsx',
        language: 'typescript',
        code: `import { motion } from 'framer-motion';

export const Developer = () => {
  const priorities = ['Performance', 'Elegance', 'Scalability'];
  
  return (
    <div className="craftsmanship">
      {priorities.map(p => <Focus key={p} value={p} />)}
    </div>
  );
};`
    },
    backend: {
        filename: 'CoreEngine.php',
        language: 'php',
        code: `<?php

namespace App\\Http\\Controllers;

class CoreEngine extends Controller {
    public function execute(Request $request) {
        $data = $request->validated();
        return response()->json([
            'status' => 'ready',
            'latency' => 'optimized'
        ]);
    }
}`
    },
    mobile: {
        filename: 'MainActivity.kt',
        language: 'kotlin',
        code: `package com.irfan.portfolio

import android.os.Bundle

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        initNativeEngine()
    }
}`
    }
};

type TabKey = keyof typeof codeSnippets;

export default function About() {
    const frontendSkills = ["React", "TypeScript", "TailwindCSS", "HTML", "Framer Motion", "Vue"];
    const backendSkills = ["PHP", "Laravel", "MySQL", "REST APIs"];
    const mobileSkills = ["Kotlin", "Flutter", "Java", "iOS", "Android"];
    const tools = ["Git", "Docker", "Figma"];

    const [activeTab, setActiveTab] = useState<TabKey>('frontend');

    const renderSkillBadges = (skills: string[]) => (
        <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
                <span 
                    key={skill} 
                    className="px-3 py-1.5 text-xs font-mono tracking-tight border border-border bg-background/50 text-foreground transition-all duration-300 hover:bg-foreground hover:text-background"
                >
                    {skill}
                </span>
            ))}
        </div>
    );

    return (
        <section id="about" className="py-24 md:py-32 border-t border-border overflow-hidden bg-background">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Introduction Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24"
                >
                    {/* Left Column: Heading */}
                    <div className="lg:col-span-5">
                        <h3 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.05]">
                            ENGINEERING <br/> WITH INTENT.
                        </h3>
                    </div>

                    {/* Right Column: Bio Paragraphs */}
                    <div className="lg:col-span-7 space-y-6 text-muted-foreground text-lg md:text-xl font-light leading-relaxed">
                        <p>
                            I am a dedicated developer with a strong foundation in building modern web applications and digital experiences. I focus on creating solutions that are not only functional, but also intuitive and meaningful for users.
                        </p>
                        <p>
                            With hands-on experience from both professional work and real-world projects, I’ve developed systems that require careful thinking, problem-solving, and attention to detail. I value writing clean, maintainable code and approaching every project with clarity and structure.
                        </p>
                    </div>
                </motion.div>

                {/* Capabilities Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Bento Box 1: Frontend */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="p-8 border border-border/60 bg-muted/30 flex flex-col justify-between group hover:border-foreground/20 transition-colors"
                    >
                        <div>
                            <h4 className="text-lg font-bold tracking-tight mb-4">Frontend Systems</h4>
                            <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
                                Crafting beautiful, high-performance user interfaces and responsive web layouts with fluid motion.
                            </p>
                        </div>
                        {renderSkillBadges(frontendSkills)}
                    </motion.div>

                    {/* Bento Box 2: Code Preview (Spans 2 columns on desktop) */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="md:col-span-2 border border-border/60 bg-zinc-950 text-zinc-200 flex flex-col overflow-hidden min-h-[300px]"
                    >
                        {/* Tab header */}
                        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/60 px-4 py-3">
                            <div className="flex gap-2">
                                <span className="w-3 h-3 rounded-full bg-zinc-800" />
                                <span className="w-3 h-3 rounded-full bg-zinc-800" />
                                <span className="w-3 h-3 rounded-full bg-zinc-800" />
                            </div>
                            
                            <div className="flex gap-1.5">
                                {(Object.keys(codeSnippets) as TabKey[]).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-3 py-1 text-xs font-mono transition-colors cursor-pointer ${
                                            activeTab === tab 
                                                ? 'bg-zinc-800 text-white font-semibold' 
                                                : 'text-zinc-500 hover:text-zinc-300'
                                        }`}
                                    >
                                        {codeSnippets[tab].filename}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Code box */}
                        <div className="flex-1 p-6 font-mono text-xs md:text-sm overflow-auto leading-relaxed select-none">
                            <pre className="text-zinc-400">
                                <code>{codeSnippets[activeTab].code}</code>
                            </pre>
                        </div>
                    </motion.div>

                    {/* Bento Box 3: Backend */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="p-8 border border-border/60 bg-muted/30 flex flex-col justify-between group hover:border-foreground/20 transition-colors"
                    >
                        <div>
                            <h4 className="text-lg font-bold tracking-tight mb-4">Backend Architecture</h4>
                            <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
                                Designing secure APIs, robust databases, and modular server-side architectures.
                            </p>
                        </div>
                        {renderSkillBadges(backendSkills)}
                    </motion.div>

                    {/* Bento Box 4: Mobile */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="p-8 border border-border/60 bg-muted/30 flex flex-col justify-between group hover:border-foreground/20 transition-colors"
                    >
                        <div>
                            <h4 className="text-lg font-bold tracking-tight mb-4">Mobile Applications</h4>
                            <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
                                Building native and cross-platform mobile apps for Android and iOS systems.
                            </p>
                        </div>
                        {renderSkillBadges(mobileSkills)}
                    </motion.div>

                    {/* Bento Box 5: Tools */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="p-8 border border-border/60 bg-muted/30 flex flex-col justify-between group hover:border-foreground/20 transition-colors"
                    >
                        <div>
                            <h4 className="text-lg font-bold tracking-tight mb-4">Workflow & Tools</h4>
                            <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
                                Utilizing environment containerization, version control, and vector prototyping.
                            </p>
                        </div>
                        {renderSkillBadges(tools)}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

