"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Quote from "@/components/ui/quote";

export default function VisualIntelligence() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=100%",
                    pin: true,
                    scrub: 1,
                },
            });

            // Grid fade in then out
            tl.to(gridRef.current, { opacity: 0.2, duration: 1 })
                .to(gridRef.current, { opacity: 0, duration: 1 }, "+=0.5");

            // Text scale and reveal
            // "Design is not what you add." -> already visible or fades in
            // "It's what you refuse." -> fades in later

            // Actually, let's just make the text scale up subtly and change color
            tl.fromTo(
                textRef.current,
                { scale: 1, color: "#555" },
                { scale: 1.1, color: "#fff", duration: 2 },
                "<"
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative flex flex-col h-auto min-h-screen w-full items-center justify-center overflow-hidden bg-black text-white"
        >
            {/* Grid Overlay */}
            <div
                ref={gridRef}
                className="absolute inset-0 z-0 opacity-0 pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)",
                    backgroundSize: "4rem 4rem",
                }}
            />

            {/* Content */}
            <div className="h-screen flex flex-col items-center justify-center relative">
                <div ref={textRef} className="z-10 max-w-4xl px-6 text-center">
                    <p className="mb-4 text-xs font-mono uppercase tracking-widest text-neutral-500">
                        Chapter 01 — Visual Intelligence
                    </p>
                    <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.1] tracking-tight">
                        Design is not what you add.
                        <br />
                        <span className="text-white">It’s what you refuse.</span>
                    </h2>
                </div>
            </div>

            <div className="relative z-10 w-full bg-black">
                <Quote text="I removed more features than I added." />
            </div>
        </section>
    );
}
