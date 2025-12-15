import { useRecruiterMode } from "@/components/sections/recruiter-mode";
import { motion } from "framer-motion";

export default function Exit() {
    const openRecruiterMode = useRecruiterMode((state) => state.open);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="h-screen w-full flex flex-col items-center justify-center bg-black text-white relative overflow-hidden">
            <div className="z-10 text-center max-w-2xl px-6">

                <h2 className="text-4xl md:text-5xl font-light mb-8">
                    Good design doesn&apos;t demand attention. <br />
                    <span className="text-neutral-500">It earns trust.</span>
                </h2>

                <p className="text-neutral-400 mb-12 font-light">
                    If this experience made you feel understood, <br />
                    I&apos;d love to build for your users.
                </p>

                <div className="flex flex-col md:flex-row items-center gap-6 justify-center">
                    <button
                        onClick={openRecruiterMode}
                        className="px-8 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform"
                    >
                        View Recruiter Mode
                    </button>

                    <button
                        onClick={scrollToTop}
                        className="px-8 py-4 border border-white/20 rounded-full font-medium hover:bg-white/10 transition-colors"
                    >
                        Start Over
                    </button>
                </div>

                <div className="mt-16">
                    <motion.a
                        href="https://github.com/Dedsecwatch-ally"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 group cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-transparent transition-all duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-300 group-hover:text-black transition-colors">
                                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                                <path d="M9 18c-4.51 2-5-2-7-2" />
                            </svg>
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 group-hover:text-white transition-colors">
                                Source Code
                            </span>
                            <span className="text-xs font-light text-neutral-600 group-hover:text-neutral-400 transition-colors">
                                @Dedsecwatch-ally
                            </span>
                        </div>
                    </motion.a>
                </div>

                <div className="mt-24 text-sm text-neutral-600 font-mono">
                    Built by Ayushman Singh
                </div>
            </div>

            {/* Subtle background glow */}
            <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-white/[0.03] blur-[100px] rounded-full pointer-events-none" />
        </footer>
    );
}
