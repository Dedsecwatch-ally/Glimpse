"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

// Make this accessible globally via a custom event or simple toggle state if we want better integration
// For now, we'll keep local state but expose a trigger mechanism if needed or mount it at layout level.
// Actually, let's create a simple global store or context for Recruiter Mode to toggle it from Exit section.

import { create } from "zustand";

interface RecruiterStore {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

export const useRecruiterMode = create<RecruiterStore>((set) => ({
    isOpen: false,
    open: () => set({ isOpen: true }),
    close: () => set({ isOpen: false }),
}));

export function RecruiterMode() {
    const { isOpen, close } = useRecruiterMode();

    // Lock body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: "100%" }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                    className="fixed inset-0 z-[200] bg-[#FAFAFA] text-black overflow-y-auto"
                >
                    <div className="max-w-3xl mx-auto px-8 py-24">
                        <div className="flex justify-between items-start mb-16">
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight mb-2">Ayushman Singh</h1>
                                <p className="text-neutral-500 font-mono text-sm">Frontend Engineer & Design Systems Architect</p>
                            </div>
                            <button
                                onClick={close}
                                className="px-4 py-2 border border-black/10 rounded-full hover:bg-black hover:text-white transition-colors text-sm font-medium"
                            >
                                Close Mode
                            </button>
                        </div>

                        <div className="space-y-12">
                            <section>
                                <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-6 border-b border-black/5 pb-2">Experience</h2>
                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                        <div className="text-neutral-500 text-sm font-mono">2023 — Present</div>
                                        <div className="md:col-span-3">
                                            <h3 className="font-bold text-lg">Senior Frontend Engineer</h3>
                                            <p className="text-neutral-600 mt-2 leading-relaxed">
                                                Spearheaded the migration to Next.js App Router, reducing LCP by 40%.
                                                Designed and maintained the internal "Flux" design system used by 15+ squads.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                        <div className="text-neutral-500 text-sm font-mono">2021 — 2023</div>
                                        <div className="md:col-span-3">
                                            <h3 className="font-bold text-lg">Creative Developer</h3>
                                            <p className="text-neutral-600 mt-2 leading-relaxed">
                                                Built award-winning experiential websites using WebGL and GSAP.
                                                Collaborated with design teams to push browser performance limits.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-6 border-b border-black/5 pb-2">Technical Proficiency</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                                    {["React / Next.js", "TypeScript", "Tailwind CSS", "GSAP / Three.js", "Node.js", "System Architecture"].map(skill => (
                                        <div key={skill} className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-black rounded-full" />
                                            <span className="font-medium">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-6 border-b border-black/5 pb-2">Contact</h2>
                                <p className="text-neutral-600">
                                    Available for freelance and full-time opportunities.<br />
                                    <a href="mailto:hello@ayushman.dev" className="underline font-medium text-black hover:text-blue-600">hello@ayushman.dev</a>
                                    <br />
                                    <a href="https://github.com/Dedsecwatch-ally" target="_blank" className="underline font-medium text-black hover:text-blue-600">github.com/Dedsecwatch-ally</a>
                                </p>
                            </section>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
