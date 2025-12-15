"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Silence() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Pin the section to force a pause
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top top",
                end: "+=100%", // Hold for scroll distance equivalent to ~1.5s visual time
                pin: true,
            });

            gsap.fromTo(textRef.current,
                { opacity: 0, scale: 0.9 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top center",
                        end: "center center",
                        scrub: 1
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="h-screen w-full flex items-center justify-center bg-black text-white">
            <h2 ref={textRef} className="text-[clamp(1.5rem,4vw,3rem)] font-light italic tracking-wide text-neutral-300">
                “Imagine this applied to your product.”
            </h2>
        </section>
    );
}
