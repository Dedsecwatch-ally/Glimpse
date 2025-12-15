"use client";

import { motion } from "framer-motion";

export default function Playground() {
    return (
        <section className="min-h-screen w-full flex flex-col items-center justify-center bg-[#080808] text-white py-24">
            <div className="container mx-auto px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-light mb-4">Not everything I build needs a deadline.</h2>
                    <p className="text-neutral-400 max-w-lg mx-auto mb-6">
                        Some things exist purely because curiosity refused to stay quiet.
                    </p>
                    <p className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                        Experiments, mini-games, and ideas that didn’t ask for permission.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Card 1: Velocity Tilt */}
                    <motion.div
                        whileHover={{ rotateX: 5, rotateY: 5, scale: 1.02 }}
                        style={{ perspective: 1000 }}
                        className="group h-64 rounded-2xl bg-neutral-900 border border-white/5 p-8 flex flex-col justify-between hover:border-white/20 transition-colors"
                    >
                        <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <div className="relative group/tooltip">
                            <h3 className="font-semibold mb-2">Velocity</h3>
                            <p className="text-sm text-neutral-400">Interactions that respect momentum.</p>
                            <div className="absolute -top-12 left-0 opacity-0 group-hover/tooltip:opacity-100 transition-opacity bg-white text-black text-xs px-2 py-1 rounded whitespace-nowrap">
                                Built at 2 AM. Surprisingly useful.
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Focus State */}
                    <div className="h-64 rounded-2xl bg-neutral-900 border border-white/5 p-8 flex flex-col items-center justify-center gap-4">
                        <input
                            type="text"
                            placeholder="Focus me"
                            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/50 transition-all placeholder:text-neutral-600"
                        />
                        <div className="relative group/tooltip w-full">
                            <button className="w-full bg-white text-black font-medium py-3 rounded-lg active:scale-95 transition-transform">
                                Tactile Click
                            </button>
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/tooltip:opacity-100 transition-opacity bg-white text-black text-xs px-2 py-1 rounded whitespace-nowrap">
                                Please don’t judge my sense of humour.
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Contextual Tooltip */}
                    <div className="h-64 rounded-2xl bg-neutral-900 border border-white/5 p-8 flex items-center justify-center relative group">
                        <div className="absolute top-1/3 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-2 group-hover:translate-y-0 duration-300">
                            <div className="bg-white text-black text-xs px-3 py-1 rounded shadow-lg font-medium">
                                I appear on intent
                            </div>
                        </div>
                        <button className="h-16 w-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                            <span className="text-2xl">?</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
