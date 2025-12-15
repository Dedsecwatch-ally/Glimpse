"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import Quote from "@/components/ui/quote";

export default function MotionMastery() {
    const sectionRef = useRef<HTMLDivElement>(null);

    // Magnetic Button Logic using Framer Motion
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 }); // Spring physics
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Calculate distance from center
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct * 50); // Move up to 50px
        y.set(yPct * 50);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    useEffect(() => {
        // Parallax Entrance for "Heavy" Objects
        // Using GSAP for scroll-based entrance
        const ctx = gsap.context(() => {
            gsap.fromTo(".heavy-object",
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.5,
                    stagger: 0.2, // Mass-based stagger
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 60%",
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="min-h-screen w-full flex flex-col items-center justify-center bg-[#050505] text-white relative py-20"
        >
            <div className="container mx-auto px-6 text-center">
                <p className="heavy-object mb-8 text-xs font-mono uppercase tracking-widest text-neutral-500">
                    Chapter 02 — Motion Mastery
                </p>

                <h2 className="heavy-object text-[clamp(2rem,5vw,4rem)] font-bold mb-12">
                    Motion explains hierarchy.
                </h2>

                {/* Interactive Playground */}
                <div className="heavy-object flex items-center justify-center gap-8 mt-12 relative">

                    {/* Magnetic Button */}
                    <motion.button
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{ x: mouseXSpring, y: mouseYSpring }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-white/40"
                    >
                        <span className="text-sm font-medium tracking-wide">Hover Me</span>
                    </motion.button>

                    {/* Another object with different mass/spring */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-24 w-24 rounded-2xl bg-gradient-to-br from-neutral-800 to-black border border-white/10"
                    />
                </div>

                <div className="heavy-object mt-24 max-w-lg mx-auto text-neutral-400 text-sm leading-relaxed mb-24">
                    <p>
                        Physics-based interactions create a tactile connection.
                        Resistance implies weight. velocity implies intent.
                    </p>
                </div>

                <Quote text="Every extra click is a small tax on attention." />
            </div>
        </section>
    );
}
