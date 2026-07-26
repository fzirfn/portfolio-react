import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Custom cursor: a small ink dot trailed by a ring.
 * Ring expands when hovering interactive elements ([data-cursor="hover"] or a/button).
 * Rendered only on devices with a fine pointer.
 */
export default function Cursor() {
    const reduce = useReducedMotion();
    const [hovering, setHovering] = useState(false);
    const [visible, setVisible] = useState(false);

    const x = useMotionValue(-100);
    const y = useMotionValue(-100);

    const ringX = useSpring(x, { stiffness: 250, damping: 22, mass: 0.5 });
    const ringY = useSpring(y, { stiffness: 250, damping: 22, mass: 0.5 });

    useEffect(() => {
        if (reduce) return;

        const move = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            setVisible(true);

            const target = e.target as HTMLElement | null;
            const interactive = target?.closest('a, button, [data-cursor="hover"], input, textarea, [role="button"]');
            setHovering(Boolean(interactive));
        };

        const leave = () => setVisible(false);

        window.addEventListener('mousemove', move, { passive: true });
        document.documentElement.addEventListener('mouseleave', leave);
        return () => {
            window.removeEventListener('mousemove', move);
            document.documentElement.removeEventListener('mouseleave', leave);
        };
    }, [reduce, x, y]);

    if (reduce) return null;

    return (
        <>
            {/* Trailing ring */}
            <motion.div
                aria-hidden
                className="custom-cursor pointer-events-none fixed left-0 top-0 z-[90]"
                style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
            >
                <motion.div
                    animate={{
                        width: hovering ? 44 : 28,
                        height: hovering ? 44 : 28,
                        opacity: hovering ? 0.9 : 0.5,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/60"
                />
            </motion.div>
            {/* Dot */}
            <motion.div
                aria-hidden
                className="custom-cursor pointer-events-none fixed left-0 top-0 z-[91]"
                style={{ x, y, opacity: visible ? 1 : 0 }}
            >
                <motion.div
                    animate={{ scale: hovering ? 0.4 : 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
                />
            </motion.div>
        </>
    );
}
