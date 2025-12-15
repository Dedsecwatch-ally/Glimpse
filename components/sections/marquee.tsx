"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const CARDS = [
    { type: "code", content: "const future = true;" },
    { type: "ui", content: "Button_Primary_Hover" },
    { type: "color", content: "#00FF94" },
    { type: "wireframe", content: "[  Header  ]" },
    { type: "icon", content: "✦" },
    { type: "code", content: "<div className='magic' />" },
    { type: "ui", content: "Modal.Open()" },
];

export default function Marquee() {
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Simple infinite scroll manually to avoid plugin dependency quirks if complex
        // Or use simple CSS animation which is smoother for simple marquees
    }, []);

    return (
        <section className="py-24 w-full bg-black overflow-hidden flex flex-col justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none" />

            {/* Track 1: Left */}
            <div className="flex gap-8 w-max animate-marquee-left">
                {[...CARDS, ...CARDS, ...CARDS, ...CARDS].map((card, i) => (
                    <Card key={i} item={card} />
                ))}
            </div>

            {/* Track 2: Right (slower/faster) */}
            <div className="flex gap-8 w-max animate-marquee-right mt-8 opacity-50">
                {[...CARDS, ...CARDS, ...CARDS, ...CARDS].reverse().map((card, i) => (
                    <Card key={i} item={card} />
                ))}
            </div>
        </section>
    );
}

function Card({ item }: { item: typeof CARDS[0] }) {
    return (
        <div className="h-40 w-64 flex-shrink-0 bg-neutral-900/50 border border-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm hover:bg-neutral-800 hover:border-white/30 transition-colors group">
            <span className={cn(
                "font-mono text-sm group-hover:scale-110 transition-transform duration-500",
                item.type === "code" && "text-blue-400",
                item.type === "color" && "text-green-400",
                item.type === "icon" && "text-yellow-400 text-3xl",
                item.type === "ui" && "text-purple-400"
            )}>
                {item.content}
            </span>
        </div>
    );
}
