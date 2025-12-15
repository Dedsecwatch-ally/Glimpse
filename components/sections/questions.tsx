"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const QUESTIONS = [
    "Who will be confused first?",
    "What happens if the user is impatient?",
    "What breaks on a small screen?",
    "What happens when this fails?",
    "Can this be simpler?",
    "Should this even exist?"
];

export default function Questions() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".question-item",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 75%",
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 w-full bg-[#050505] text-white flex justify-center">
            <div className="container mx-auto px-6 text-center">
                <p className="mb-16 text-xs font-mono uppercase tracking-widest text-neutral-600">
                    Questions I ask before designing
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-5xl mx-auto">
                    {QUESTIONS.map((q, idx) => (
                        <div key={idx} className="question-item">
                            <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-neutral-200">
                                {q}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
