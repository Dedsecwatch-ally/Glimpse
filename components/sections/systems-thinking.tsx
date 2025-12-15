"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Quote from "@/components/ui/quote";

export default function SystemsThinking() {
    const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
    const [activeTab, setActiveTab] = useState("buttons");

    return (
        <section className="min-h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-white py-24">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="mb-16 text-center">
                    <p className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-4">
                        Chapter 04 — Systems Thinking
                    </p>
                    <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold mb-6">
                        Beautiful systems scale.
                    </h2>
                    <p className="text-neutral-400 max-w-2xl mx-auto">
                        Tokens, components, and patterns create a language.
                        Consistency builds trust.
                    </p>
                </div>

                {/* Interactive System Preview */}
                <div className="w-full rounded-3xl border border-white/10 bg-black/50 overflow-hidden backdrop-blur-xl">
                    {/* Toolbar */}
                    <div className="flex items-center justify-between border-b border-white/10 p-6">
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded-full bg-red-500/20 ring-1 ring-red-500/50" />
                                <span className="h-3 w-3 rounded-full bg-yellow-500/20 ring-1 ring-yellow-500/50" />
                                <span className="h-3 w-3 rounded-full bg-green-500/20 ring-1 ring-green-500/50" />
                            </div>
                            <div className="h-4 w-[1px] bg-white/10 mx-2" />
                            <div className="text-xs text-neutral-500 font-mono">system_preview.tsx</div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setDensity(density === "comfortable" ? "compact" : "comfortable")}
                                className="text-xs font-mono text-neutral-400 hover:text-white transition-colors"
                            >
                                Density: <span className="text-white">{density}</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 min-h-[400px]">
                        {/* Sidebar */}
                        <div className="border-r border-white/10 p-6 space-y-2">
                            {["buttons", "cards", "inputs", "toasts"].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setActiveTab(item)}
                                    className={cn(
                                        "w-full text-left px-4 py-2 rounded-lg text-sm transition-all",
                                        activeTab === item
                                            ? "bg-white/10 text-white"
                                            : "text-neutral-500 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    {item.charAt(0).toUpperCase() + item.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Preview Area */}
                        <div className="col-span-1 md:col-span-3 p-12 flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 to-black">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab + density}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="w-full max-w-md"
                                >
                                    {activeTab === "buttons" && (
                                        <div className={cn("flex flex-wrap gap-4", density === "compact" ? "scale-90" : "scale-100")}>
                                            <button className="px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform">Primary Action</button>
                                            <button className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors">Secondary</button>
                                            <button className="px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors">Accent</button>
                                        </div>
                                    )}

                                    {activeTab === "cards" && (
                                        <div className={cn("space-y-4", density === "compact" ? "space-y-2" : "space-y-4")}>
                                            <div className={cn("p-6 rounded-2xl border border-white/10 bg-neutral-900/50", density === "compact" ? "p-4" : "p-6")}>
                                                <div className="h-4 w-1/3 bg-white/20 rounded mb-4" />
                                                <div className="h-2 w-full bg-white/10 rounded mb-2" />
                                                <div className="h-2 w-2/3 bg-white/10 rounded" />
                                            </div>
                                        </div>
                                    )}
                                    {/* Further implementation for other tabs can be added */}
                                    {(activeTab === "inputs" || activeTab === "toasts") && (
                                        <div className="text-neutral-600 font-mono text-sm text-center">
                                     // Component preview placeholder
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            <Quote text="If users are confused, the design is guilty — not the user." className="mt-24" />
        </section>
    );
}
