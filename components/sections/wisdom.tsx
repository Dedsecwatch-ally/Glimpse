"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const BELIEFS = [
    "Clarity beats cleverness.",
    "Motion should explain, not entertain.",
    "If everything is important, nothing is.",
    "Accessibility is not a feature.",
    "Users don’t read — they scan.",
    "Good defaults save lives (okay, time).",
    "Silence in UI is underrated.",
];

export default function Wisdom() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stagger reveal of beliefs
            gsap.fromTo(".belief-item",
                { opacity: 0, x: -20 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 70%",
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 w-full bg-black text-white flex justify-center">
            <div className="container mx-auto px-6 max-w-4xl">
                <p className="mb-12 text-xs font-mono uppercase tracking-widest text-neutral-600">
                    Things I believe about design
                </p>
                <div className="space-y-6">
                    {BELIEFS.map((belief, idx) => (
                        <div key={idx} className="belief-item text-[clamp(1.5rem,3vw,2.5rem)] font-light tracking-tight text-neutral-300 hover:text-white transition-colors duration-500 cursor-default">
                            {belief}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
