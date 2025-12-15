"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import Quote from "@/components/ui/quote";

export default function ScrollEngineering() {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const track = trackRef.current;
            if (!track) return;

            const panels = gsap.utils.toArray<HTMLElement>(".panel");
            const totalWidth = panels.length - 1;

            // Master Scroll Trigger
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    end: `+=${panels.length * 100}%`,
                    // Axel logic removed
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const velocity = self.getVelocity(); // Get scroll velocity

                        // "Average" skew based on velocity. 
                        // Clamped to avoid extreme distortion.
                        const skewAmount = gsap.utils.clamp(-20, 20, velocity / 100);

                        // Apply skew to ALL content inside panels for that heavy inertial feel
                        gsap.to(".panel-content", {
                            skewX: -skewAmount, // Skew opposite to movement for drag effect
                            overwrite: "auto",
                            duration: 0.5,
                            ease: "power3.out"
                        });
                    }
                },
            });

            tl.to(panels, {
                xPercent: -100 * totalWidth,
                ease: "none",
            });

            // --- Hefty Animations ---

            // 1. Parallax Elements (Text moving at different speeds)
            panels.forEach((panel) => {
                const q = gsap.utils.selector(panel);
                const parallaxItems = q("[data-speed]");
                parallaxItems.forEach((item) => {
                    const speed = parseFloat(item.getAttribute("data-speed") || "0");
                    gsap.fromTo(item,
                        { x: 0 },
                        {
                            x: (i, target) => window.innerWidth * speed,
                            ease: "none",
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: tl,
                                start: "left right",
                                end: "right left",
                                scrub: true,
                            }
                        }
                    );
                });
            });

            // 2. Card Fan Animation (Gallery Panel)
            const galleryCards = gsap.utils.toArray<HTMLElement>(".gallery-card");
            if (galleryCards.length > 0) {
                gsap.from(galleryCards, {
                    x: -100,
                    rotation: -15,
                    opacity: 0,
                    stagger: 0.1,
                    scale: 0.8,
                    ease: "back.out(1.2)",
                    scrollTrigger: {
                        trigger: ".gallery-section",
                        containerAnimation: tl,
                        start: "left center",
                        end: "center center", // Fan out quickly
                        scrub: 1,
                    }
                });
            }

            // 3. 3D Text Rotate for "Fluid Dynamics"
            gsap.to(".fluid-text", {
                rotateY: 360,
                scrollTrigger: {
                    trigger: ".fluid-section",
                    containerAnimation: tl,
                    start: "left right",
                    end: "right left",
                    scrub: 2,
                }
            });

            // 4. Wisdom Text Reveal (Staggered Characters)
            // Could be automatic if we just use a CSS animation when in view, or scroll based.
            // Let's do a simple opacity/y stagger.
            gsap.from(".wisdom-char", {
                y: 100,
                opacity: 0,
                rotateX: 90,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: ".wisdom-section",
                    containerAnimation: tl,
                    start: "left center",
                    end: "center center",
                    scrub: 1,
                }
            });


        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative bg-black text-white overflow-hidden">

            {/* Total 10 Panels -> w-[1000vw] */}
            <div ref={trackRef} className="flex h-screen w-[1000vw]">

                {/* PANEL 0: INTRO */}
                <div className="panel w-screen h-screen flex flex-col items-center justify-center relative border-r border-white/5 bg-black">
                    <div className="panel-content max-w-4xl px-6 text-center z-10">
                        <p className="mb-8 text-xs font-mono uppercase tracking-widest text-neutral-500" data-speed="0.2">
                            Chapter 03 — Scroll Engineering
                        </p>
                        <h2 className="text-[clamp(3rem,6vw,6rem)] font-bold leading-none mb-8" data-speed="0.1">
                            Why are we always
                            <br />
                            scrolling down?
                        </h2>
                        <div className="space-y-2 text-xl md:text-2xl text-neutral-400 font-light stagger-text" data-speed="0.05">
                            <p>Not because it’s the best direction.</p>
                            <p>Just because it’s the one we’re used to.</p>
                        </div>
                    </div>
                </div>

                {/* PANEL 1: TRANSITION COPY */}
                <div className="panel w-screen h-screen flex flex-col items-center justify-center relative border-r border-white/5 bg-[#050505]">
                    <div className="panel-content max-w-3xl px-6 text-center">
                        <h3 className="text-4xl md:text-5xl font-light mb-6" data-speed="-0.1">
                            This section moves sideways.
                        </h3>
                        <p className="text-neutral-400 text-xl leading-relaxed" data-speed="0.05">
                            Not to be different — <br />
                            but to make you <span className="text-white font-medium">notice</span>.
                        </p>
                        <div className="mt-12 text-xs font-mono text-neutral-600 animate-pulse">
                            SCROLL &rarr;
                        </div>
                    </div>
                </div>

                {/* PANEL 2: HABITS */}
                <div className="panel w-screen h-screen flex items-center justify-center relative border-r border-white/5 bg-black">
                    <div className="panel-content w-full max-w-6xl px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="text-right border-r border-white/10 pr-12 hidden md:block" data-speed="-0.2">
                            <span className="text-[10rem] leading-none font-bold text-neutral-900 select-none">01</span>
                        </div>
                        <div data-speed="0.1">
                            <h3 className="text-3xl font-bold mb-4">Habits vs Design</h3>
                            <p className="text-xl text-neutral-400 font-light mb-8">
                                Vertical scrolling is a habit. <br />
                                Design is about questioning habits.
                            </p>
                        </div>
                    </div>
                </div>

                {/* PANEL 3: NEW - FLUID DYNAMICS */}
                <div className="panel fluid-section w-screen h-screen flex items-center justify-center relative border-r border-white/5 bg-[#080808]">
                    <div className="panel-content text-center">
                        <h3 className="fluid-text text-[8rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 opacity-50 select-none">
                            FLUIDITY
                        </h3>
                        <p className="text-2xl text-white mt-[-2rem] relative z-10" data-speed="0.3">
                            is not about moving fast.
                        </p>
                        <p className="text-neutral-500 mt-4 max-w-lg mx-auto">
                            It&apos;s about removing the edges between thoughts.
                        </p>
                    </div>
                </div>

                {/* PANEL 4: NEW - GALLERY SHOWCASE */}
                <div className="panel gallery-section w-screen h-screen flex flex-col items-center justify-center relative border-r border-white/5 bg-black overflow-hidden">
                    <div className="panel-content flex flex-col items-center">
                        <h3 className="text-4xl font-bold mb-12 text-center">Perspective Shift</h3>
                        <div className="flex items-center justify-center gap-4 md:gap-8 perspective-[1000px]">
                            {/* Cards designed to function with GSAP stagger */}
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="gallery-card w-48 h-64 md:w-64 md:h-80 bg-neutral-900 border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:bg-neutral-800 transition-colors shadow-2xl">
                                    <div className="text-4xl">0{i}</div>
                                    <div className="text-sm text-neutral-400">
                                        Horizontal card layout #{i}
                                        <div className="w-full h-1 bg-white/20 mt-4 rounded-full" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* PANEL 5: ATTENTION */}
                <div className="panel w-screen h-screen flex items-center justify-center relative border-r border-white/5 bg-[#050505] group">
                    {/* Tooltip re-added properly */}
                    <div className="absolute top-1/4 left-1/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="bg-white text-black text-xs px-3 py-1 rounded shadow-lg -rotate-6">
                            Yes, it&apos;s still happening.
                        </div>
                    </div>
                    <div className="panel-content max-w-4xl px-8 text-center" data-speed="0.1">
                        <h3 className="text-3xl md:text-5xl font-bold mb-8">
                            Attention works horizontally.
                        </h3>
                        <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto mb-12">
                            Stories unfold left to right. <br />
                            Timelines, movies, memories — <br />
                            they all move sideways.
                        </p>
                    </div>
                </div>

                {/* PANEL 6: DOWNSCROLL = SKIMMING */}
                <div className="panel w-screen h-screen flex items-center justify-center relative border-r border-white/5 bg-black">
                    <div className="panel-content max-w-4xl px-8 flex flex-col md:flex-row gap-16 items-center">
                        <div className="flex-1 space-y-6 text-right" data-speed="-0.1">
                            <h4 className="text-2xl font-medium text-neutral-500">Going Down</h4>
                            <p className="text-4xl text-white font-bold">Users rush.</p>
                        </div>
                        <div className="w-[1px] h-32 bg-white/20 hidden md:block" />
                        <div className="flex-1 space-y-6" data-speed="0.1">
                            <h4 className="text-2xl font-medium text-neutral-500">Going Sideways</h4>
                            <p className="text-4xl text-white font-bold">They slow down.</p>
                        </div>
                    </div>
                </div>

                {/* PANEL 7: WHY USED */}
                <div className="panel w-screen h-screen flex items-center justify-center relative border-r border-white/5 bg-[#050505]">
                    <div className="panel-content max-w-4xl px-8 bg-neutral-900/50 p-12 rounded-3xl border border-white/5 backdrop-blur-sm" data-speed="0.05">
                        <h3 className="text-2xl font-bold mb-8">Why I used horizontal scroll here</h3>
                        <ul className="space-y-4 text-neutral-300 font-light mb-8">
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                This content is sequential
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                It rewards curiosity
                            </li>
                        </ul>
                    </div>
                </div>

                {/* PANEL 8: RESTRAINT */}
                <div className="panel w-screen h-screen flex flex-col items-center justify-center relative border-r border-white/5 bg-black text-center">
                    <div className="panel-content">
                        <h3 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter mix-blend-difference" data-speed="-0.15">
                            Restraint Matters.
                        </h3>
                        <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto mb-16" data-speed="0.05">
                            Just because you can break patterns doesn’t mean you should. <br />
                            I break them only when the story asks for it.
                        </p>
                        <Quote text="Innovation without purpose is noise." className="scale-75 origin-top" />
                    </div>
                </div>

                {/* PANEL 9: WISDOM (new) */}
                <div className="panel wisdom-section w-screen h-screen flex items-center justify-center relative border-r border-white/5 bg-[#080808]">
                    <div className="panel-content max-w-5xl text-center px-8">
                        <p className="text-2xl font-mono text-neutral-500 mb-8 uppercase tracking-widest">The Philosophy</p>
                        <h3 className="text-4xl md:text-7xl font-light leading-tight">
                            {"Great software is 1% code,".split("").map((char, i) => (
                                <span key={i} className="wisdom-char inline-block">{char === " " ? "\u00A0" : char}</span>
                            ))}
                            <br />
                            <span className="font-serif italic text-white/80">
                                {"99% understanding.".split("").map((char, i) => (
                                    <span key={i} className="wisdom-char inline-block">{char === " " ? "\u00A0" : char}</span>
                                ))}
                            </span>
                        </h3>
                    </div>
                </div>

                {/* PANEL 10: EXIT */}
                <div className="panel w-screen h-screen flex flex-col items-center justify-center relative bg-black">
                    <div className="panel-content max-w-xl text-center">
                        <div className="w-px h-24 bg-gradient-to-b from-transparent via-white to-transparent mx-auto mb-8" />
                        <h3 className="text-3xl font-light mb-4">Okay.</h3>
                        <p className="text-xl text-neutral-400 mb-8">You can scroll down again.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
