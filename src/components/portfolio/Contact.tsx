import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, PaperPlaneTilt } from '@phosphor-icons/react';
import { useState } from 'react';
import Magnetic from './Magnetic';
import Reveal, { EASE } from './Reveal';
import SectionHeading from './SectionHeading';

type FormState = 'idle' | 'sending' | 'success';

function Field({
    id,
    label,
    type = 'text',
    value,
    onChange,
    textarea = false,
}: {
    id: string;
    label: string;
    type?: string;
    value: string;
    onChange: (v: string) => void;
    textarea?: boolean;
}) {
    const shared =
        'peer block w-full border-0 border-b border-border bg-transparent py-4 text-lg focus:border-foreground focus:outline-none focus:ring-0 transition-colors placeholder-transparent';
    const labelCls =
        'absolute left-0 -top-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-muted-foreground/50 peer-focus:-top-3 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.25em] peer-focus:text-accent';

    return (
        <div className="group relative">
            {textarea ? (
                <textarea
                    id={id}
                    rows={4}
                    required
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={label}
                    className={`${shared} resize-none`}
                />
            ) : (
                <input
                    id={id}
                    type={type}
                    required
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={label}
                    className={shared}
                />
            )}
            <label htmlFor={id} className={labelCls}>
                {label}
            </label>
            <span className="absolute bottom-0 left-0 right-0 h-[2px] origin-center scale-x-0 bg-accent transition-transform duration-300 group-focus-within:scale-x-100" />
        </div>
    );
}

export default function Contact() {
    const [formState, setFormState] = useState<FormState>('idle');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !message) return;
        setFormState('sending');
        setTimeout(() => {
            setFormState('success');
            setTimeout(() => {
                setFormState('idle');
                setName('');
                setEmail('');
                setMessage('');
            }, 3000);
        }, 1400);
    };

    return (
        <section id="contact" className="relative border-t border-border py-24 md:py-36">
            <div className="container-px mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
                    {/* Left — pitch */}
                    <div className="lg:col-span-6">
                        <SectionHeading
                            index="04"
                            eyebrow="Contact"
                            title={
                                <>
                                    Start a<br />
                                    conversation.
                                </>
                            }
                        />

                        <Reveal delay={0.15} className="mt-8">
                            <p className="max-w-md text-lg font-light leading-relaxed text-muted-foreground">
                                Whether you're building something new, scaling what exists, or just want to connect — my
                                inbox is always open.
                            </p>
                        </Reveal>

                        <Reveal delay={0.22} className="mt-12 space-y-8">
                            <div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                                    Direct line
                                </div>
                                <Magnetic className="mt-2 inline-block">
                                    <a
                                        href="mailto:fzirfan512@gmail.com"
                                        className="group inline-flex items-center gap-2 text-xl font-medium transition-colors hover:text-accent md:text-2xl"
                                    >
                                        fzirfan512@gmail.com
                                        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </a>
                                </Magnetic>
                            </div>

                            <div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                                    Location
                                </div>
                                <p className="mt-2 text-lg font-medium">Kuala Lumpur, Malaysia</p>
                                <p className="font-mono text-xs text-muted-foreground">UTC+8 — flexible across timezones</p>
                            </div>

                            <div className="flex gap-3 pt-2">
                                {[
                                    { label: 'GitHub', href: 'https://github.com/fzirfn' },
                                    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/irfan-rohimi-1496a8319/' },
                                ].map((s) => (
                                    <Magnetic key={s.label}>
                                        <a
                                            href={s.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                                        >
                                            {s.label}
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </a>
                                    </Magnetic>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    {/* Right — form */}
                    <div className="lg:col-span-5 lg:col-start-8">
                        <Reveal delay={0.2}>
                            <form onSubmit={handleSubmit} className="space-y-11 border border-border p-8 md:p-10">
                                <Field id="name" label="Your name" value={name} onChange={setName} />
                                <Field id="email" label="Email address" type="email" value={email} onChange={setEmail} />
                                <Field id="message" label="Project details" value={message} onChange={setMessage} textarea />

                                <Magnetic>
                                    <motion.button
                                        type="submit"
                                        disabled={formState !== 'idle'}
                                        whileTap={{ scale: 0.98 }}
                                        className="relative flex h-13 w-full items-center justify-center gap-3 overflow-hidden bg-foreground py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-90"
                                    >
                                        <AnimatePresence mode="wait">
                                            {formState === 'idle' && (
                                                <motion.span
                                                    key="idle"
                                                    initial={{ y: 14, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -14, opacity: 0 }}
                                                    transition={{ duration: 0.2, ease: EASE }}
                                                    className="flex items-center gap-2"
                                                >
                                                    Send message
                                                    <PaperPlaneTilt className="h-4 w-4" />
                                                </motion.span>
                                            )}
                                            {formState === 'sending' && (
                                                <motion.span
                                                    key="sending"
                                                    initial={{ y: 14, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -14, opacity: 0 }}
                                                    transition={{ duration: 0.2, ease: EASE }}
                                                >
                                                    Sending…
                                                </motion.span>
                                            )}
                                            {formState === 'success' && (
                                                <motion.span
                                                    key="success"
                                                    initial={{ y: 14, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -14, opacity: 0 }}
                                                    transition={{ duration: 0.2, ease: EASE }}
                                                    className="flex items-center gap-2"
                                                >
                                                    <Check className="h-4 w-4" />
                                                    Message sent
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.button>
                                </Magnetic>
                            </form>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
