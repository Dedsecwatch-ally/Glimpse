"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Imagine() {
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "+=200%", // Pin for 2 screens length
                    pin: true,
                    scrub: 1,
                },
            });

            // 1. Initial State: The "Pitch" Text
            // 2. Transition: Text splits and flies out
            tl.to(".pitch-text", {
                scale: 2,
                opacity: 0,
                filter: "blur(20px)",
                stagger: 0.1,
                duration: 2,
                ease: "power2.in",
            });

            // 3. The "Product" Reveal (A mock website container scales up)
            tl.fromTo(
                ".mock-browser",
                { scale: 0.5, opacity: 0, y: 100 },
                { scale: 1, opacity: 1, y: 0, duration: 3, ease: "power4.out" },
                "-=1"
            );

            // 4. Inside the mock browser: The Intro Sequence
            // Logo Reveal
            tl.from(".mock-logo", { y: -50, opacity: 0, duration: 1 }, "-=2");
            // Nav Items
            tl.from(".mock-nav-item", { y: -20, opacity: 0, stagger: 0.1, duration: 1 }, "-=1.5");
            // Hero Text (Big & Bold)
            tl.from(".mock-hero-line", { y: 100, opacity: 0, rotateX: 45, stagger: 0.2, duration: 2 }, "-=1");
            // Floating Hero Image/3D Object
            tl.from(".mock-hero-image", { scale: 0, rotation: 180, opacity: 0, duration: 2, ease: "back.out(1.7)" }, "-=1.5");
            // UI Cards flying in
            tl.from(".mock-card", { x: 200, opacity: 0, stagger: 0.2, duration: 2 }, "-=1");

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative bg-neutral-950 text-white">
            <div ref={triggerRef} className="h-screen w-full flex items-center justify-center overflow-hidden relative">

                {/* The Pitch Text Layer */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                    <p className="pitch-text text-3xl md:text-5xl font-medium text-center text-neutral-200">
                        Static is dead. <span className="text-blue-500">The future flows.</span>
                    </p>
                </div>

                {/* The Mock Browser Simulation */}
                <div className="mock-browser w-[90vw] h-[80vh] bg-black border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative flex flex-col transform-gpu z-10">
                    {/* Browser Window UI */}
                    <div className="h-8 bg-neutral-900 border-b border-white/5 flex items-center px-4 gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/20" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                        <div className="w-3 h-3 rounded-full bg-green-500/20" />
                        <div className="mx-auto w-1/3 h-4 bg-white/5 rounded-full" />
                    </div>

                    {/* Simulated Website Content */}
                    <div className="flex-1 bg-gradient-to-br from-indigo-950 to-black relative p-12 flex flex-col justify-between">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-12">
                            <div className="mock-logo font-bold text-2xl tracking-tighter">FUTURE<span className="text-indigo-500">CORP</span></div>
                            <div className="flex gap-8">
                                {["Mission", "Technology", "Careers"].map((item) => (
                                    <div key={item} className="mock-nav-item text-sm font-medium text-neutral-400">{item}</div>
                                ))}
                            </div>
                        </div>

                        {/* Hero Content */}
                        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                            <div className="flex-1 space-y-6">
                                <div className="overflow-hidden">
                                    <h3 className="mock-hero-line text-6xl font-bold leading-none">Redefining</h3>
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="mock-hero-line text-6xl font-bold leading-none text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Digital Reality.</h3>
                                </div>
                                <div className="overflow-hidden pt-4">
                                    <p className="mock-hero-line text-lg text-neutral-400 max-w-md leading-relaxed">
                                        We build interfaces that breathe. Systems that think. And experiences that linger in the mind.
                                    </p>
                                </div>
                                <div className="overflow-hidden pt-8">
                                    <button className="mock-hero-line px-8 py-4 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform">
                                        Start the Journey
                                    </button>
                                </div>
                            </div>

                            {/* Visuals */}
                            <div className="flex-1 relative h-[400px] w-full flex items-center justify-center">
                                <div className="mock-hero-image w-64 h-64 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-3xl shadow-[0_0_100px_rgba(79,70,229,0.3)] animate-pulse relative z-10 flex items-center justify-center text-8xl">
                                    💎
                                </div>
                                {/* Floating Cards */}
                                <div className="mock-card absolute top-0 right-0 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 w-48">
                                    <div className="h-2 bg-white/20 rounded w-1/2 mb-2" />
                                    <div className="h-2 bg-white/10 rounded w-3/4" />
                                </div>
                                <div className="mock-card absolute bottom-10 -left-10 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 w-48 z-20">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-8 h-8 rounded-full bg-indigo-500" />
                                        <div className="space-y-1">
                                            <div className="h-1.5 bg-white/20 rounded w-12" />
                                            <div className="h-1.5 bg-white/10 rounded w-20" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
