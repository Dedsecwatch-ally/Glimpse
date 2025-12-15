"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Using it later maybe, but good to have
import { cn } from "@/lib/utils";

// Register GSAP plugins (safely)
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Hero({ startAnimation }: { startAnimation: boolean }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const text1Ref = useRef<HTMLHeadingElement>(null);
    const text2Ref = useRef<HTMLHeadingElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!startAnimation) return;

        const tl = gsap.timeline();

        // Text Reveal Logic
        // Simple fade up for now, could actuate characters if I manual split
        tl.fromTo(
            text1Ref.current,
            { y: 50, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power3.out" }
        )
            .to(text1Ref.current, {
                opacity: 0.5,
                duration: 1,
                ease: "power2.inOut",
                delay: 0.5 // Pause
            })
            .fromTo(
                text2Ref.current,
                { y: 50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power3.out" },
                "-=0.5"
            )
            .to(scrollRef.current, {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 0.5,
                ease: "power2.out"
            });

        // Breathing Gradient Animation (Loop)
        gsap.to(containerRef.current, {
            backgroundPosition: "100% 100%",
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

    }, [startAnimation]);

    return (
        <section
            ref={containerRef}
            className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-[#050505] to-black bg-[length:200%_200%]"
        >
            <div className="z-10 text-center mix-blend-difference px-4">
                <h1
                    ref={text1Ref}
                    className="text-4xl md:text-7xl lg:text-9xl font-bold tracking-tighter opacity-0 text-white mb-4 md:mb-8"
                    style={{ willChange: "transform, opacity" }}
                >
                    This is not a portfolio.
                </h1>
                <h2
                    ref={text2Ref}
                    className="text-2xl md:text-5xl lg:text-6xl font-light tracking-wide text-gray-300 opacity-0"
                    style={{ willChange: "transform, opacity" }}
                >
                    It’s a glimpse of potential.
                </h2>
            </div>

            {/* Scroll Indicator */}
            <div
                ref={scrollRef}
                className="absolute bottom-12 flex flex-col items-center opacity-0 translate-y-4"
            >
                <span className="text-[10px] uppercase tracking-[0.2em] mb-2 text-white/50">Scroll</span>
                <div className="h-12 w-[1px] bg-white/20">
                    <div className="h-full w-full bg-white origin-top animate-scroll-hint" />
                </div>
            </div>
        </section>
    );
}
