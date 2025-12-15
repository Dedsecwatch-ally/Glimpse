"use client";

import { motion } from "framer-motion";

export default function Mascots() {
    return (
        <section className="py-24 w-full bg-[#050505] text-white flex justify-center overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <p className="mb-16 text-xs font-mono uppercase tracking-widest text-neutral-600">
                    The Frontend Crew
                </p>

                <div className="flex flex-wrap justify-center gap-24">

                    {/* Mascot 1: The Pixel Pusher */}
                    <div className="group relative">
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="w-24 h-24 bg-neutral-800 rounded-xl border border-white/20 relative flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                        >
                            {/* Eyes */}
                            <div className="flex gap-4">
                                <div className="w-2 h-2 bg-white rounded-full animate-blink" />
                                <div className="w-2 h-2 bg-white rounded-full animate-blink delay-75" />
                            </div>
                            {/* Legs */}
                            <div className="absolute -bottom-6 left-4 w-2 h-6 bg-neutral-700" />
                            <div className="absolute -bottom-6 right-4 w-2 h-6 bg-neutral-700" />
                        </motion.div>
                        <div className="mt-8 text-neutral-500 text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                            Pixel_Pusher_v1
                        </div>
                    </div>

                    {/* Mascot 2: The Bug Squasher */}
                    <div className="group relative">
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
                            className="w-24 h-24 rounded-full border-2 border-dashed border-red-500/30 flex items-center justify-center relative bg-red-500/5"
                        >
                            <div className="w-16 h-1 bg-red-500/50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45" />
                            <div className="w-16 h-1 bg-red-500/50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45" />
                            <div className="w-3 h-3 bg-red-400 rounded-full" />
                        </motion.div>
                        <div className="mt-8 text-neutral-500 text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                            Bug_Squasher_X
                        </div>
                    </div>

                    {/* Mascot 3: The Centering Bot */}
                    <div className="group relative">
                        <motion.div
                            whileHover={{ scale: 1.2 }}
                            className="w-32 h-24 border border-blue-500/30 flex items-center justify-center relative bg-blue-500/5 rounded"
                        >
                            <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center text-black font-bold text-xs">
                                DIV
                            </div>
                            {/* Guidelines */}
                            <div className="absolute top-1/2 w-full h-[1px] bg-blue-500/20" />
                            <div className="absolute left-1/2 h-full w-[1px] bg-blue-500/20" />
                        </motion.div>
                        <div className="mt-8 text-neutral-500 text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                            Center_Div_Final
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
