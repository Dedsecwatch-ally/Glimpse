"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

export default function Quote({
    text,
    className
}: {
    text: string;
    className?: string;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLQuoteElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(textRef.current,
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className={cn("py-24 flex justify-center", className)}>
            <blockquote
                ref={textRef}
                className="max-w-2xl text-center text-xl md:text-2xl font-light italic leading-relaxed text-neutral-400 border-l-2 border-white/20 pl-6 md:pl-0 md:border-l-0"
            >
                &ldquo;{text}&rdquo;
            </blockquote>
        </div>
    );
}
