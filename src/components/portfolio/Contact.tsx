import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Mail } from 'lucide-react';
import { useState } from 'react';
import Magnetic from './Magnetic';

type FormState = 'idle' | 'sending' | 'success';

export default function Contact() {
    const [formState, setFormState] = useState<FormState>('idle');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !message) return;
        
        setFormState('sending');
        // Simulate a mock API submission
        setTimeout(() => {
            setFormState('success');
            // Reset form details after a short delay
            setTimeout(() => {
                setFormState('idle');
                setName('');
                setEmail('');
                setMessage('');
            }, 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 md:py-32 border-t border-border overflow-hidden bg-background">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    
                    {/* Left Column: Details */}
                    <div className="lg:col-span-5">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <h3 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-8">
                                START A <br/> CONVERSATION.
                            </h3>
                            <p className="text-muted-foreground font-light leading-relaxed mb-12 text-lg">
                                Whether you're looking to build a new product, scale an existing one, or simply want to connect, my inbox is always open.
                            </p>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Direct Line</h4>
                                    <Magnetic>
                                        <a href="mailto:fzirfan512@gmail.com" className="text-xl font-medium border-b border-foreground hover:text-muted-foreground hover:border-muted-foreground transition-colors cursor-pointer">
                                            fzirfan512@gmail.com
                                        </a>
                                    </Magnetic>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Location</h4>
                                    <p className="text-lg font-medium">Kuala Lumpur, Malaysia</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Tactile Form */}
                    <div className="lg:col-span-6 lg:col-start-7">
                        <motion.form 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="space-y-12" 
                            onSubmit={handleSubmit}
                        >
                            <div className="relative group">
                                <input 
                                    type="text" 
                                    id="name" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="block w-full bg-transparent border-0 border-b border-border py-4 text-lg focus:ring-0 focus:border-foreground transition-colors peer placeholder-transparent"
                                    placeholder="Name"
                                />
                                <label htmlFor="name" className="absolute left-0 -top-3.5 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-muted-foreground/50 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-foreground">
                                    Your Name
                                </label>
                                {/* Tactile bottom border growing from center on focus */}
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-foreground scale-x-0 origin-center transition-transform duration-300 group-focus-within:scale-x-100" />
                            </div>
                            
                            <div className="relative group">
                                <input 
                                    type="email" 
                                    id="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="block w-full bg-transparent border-0 border-b border-border py-4 text-lg focus:ring-0 focus:border-foreground transition-colors peer placeholder-transparent"
                                    placeholder="Email"
                                />
                                <label htmlFor="email" className="absolute left-0 -top-3.5 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-muted-foreground/50 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-foreground">
                                    Email Address
                                </label>
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-foreground scale-x-0 origin-center transition-transform duration-300 group-focus-within:scale-x-100" />
                            </div>

                            <div className="relative group">
                                <textarea 
                                    id="message" 
                                    rows={4}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                    className="block w-full bg-transparent border-0 border-b border-border py-4 text-lg focus:ring-0 focus:border-foreground transition-colors peer placeholder-transparent resize-none"
                                    placeholder="Message"
                                />
                                <label htmlFor="message" className="absolute left-0 -top-3.5 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-muted-foreground/50 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-foreground">
                                    Project Details
                                </label>
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-foreground scale-x-0 origin-center transition-transform duration-300 group-focus-within:scale-x-100" />
                            </div>

                            <div className="pt-4">
                                <Magnetic>
                                    <motion.div whileTap={{ scale: 0.98 }}>
                                        <Button 
                                            type="submit" 
                                            size="lg" 
                                            disabled={formState !== 'idle'}
                                            className="w-full sm:w-64 h-14 rounded-none text-base font-semibold tracking-wide uppercase cursor-pointer transition-colors relative overflow-hidden"
                                        >
                                            <AnimatePresence mode="wait">
                                                {formState === 'idle' && (
                                                    <motion.span 
                                                        key="idle"
                                                        initial={{ opacity: 0, y: 15 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -15 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="flex items-center justify-center gap-2"
                                                    >
                                                        Send Message
                                                    </motion.span>
                                                )}
                                                {formState === 'sending' && (
                                                    <motion.span 
                                                        key="sending"
                                                        initial={{ opacity: 0, y: 15 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -15 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="flex items-center justify-center gap-2"
                                                    >
                                                        Sending...
                                                    </motion.span>
                                                )}
                                                {formState === 'success' && (
                                                    <motion.span 
                                                        key="success"
                                                        initial={{ opacity: 0, y: 15 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -15 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="flex items-center justify-center gap-2 text-green-500"
                                                    >
                                                        <Check className="h-5 w-5" /> Message Sent
                                                    </motion.span>
                                                )}
                                            </AnimatePresence>
                                        </Button>
                                    </motion.div>
                                </Magnetic>
                            </div>
                        </motion.form>
                    </div>
                </div>
            </div>
        </section>
    );
}

