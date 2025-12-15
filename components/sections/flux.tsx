"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Flux() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        // Particle System
        const particles: Particle[] = [];
        const particleCount = 400; // Dense field
        const flowFieldResolution = 20;
        let rows = Math.floor(height / flowFieldResolution);
        let cols = Math.floor(width / flowFieldResolution);
        let zOff = 0; // Time dimension for noise

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            history: { x: number, y: number }[];
            maxLength: number;
            speed: number;
            color: string;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = 0;
                this.vy = 0;
                this.history = [];
                this.maxLength = Math.random() * 20 + 10;
                this.speed = Math.random() * 2 + 1;
                // Cyberpunk / Future palette
                const colors = ["#FFFFFF", "#3B82F6", "#8B5CF6", "#10B981"];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }

            update(flowField: number[]) {
                // Find grid position
                const xGrid = Math.floor(this.x / flowFieldResolution);
                const yGrid = Math.floor(this.y / flowFieldResolution);
                const index = xGrid + yGrid * cols;

                // Get angle from flow field
                const angle = flowField[index] || 0;

                // Apply force
                this.vx += Math.cos(angle) * 0.1;
                this.vy += Math.sin(angle) * 0.1;

                // Limit speed
                const currSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
                if (currSpeed > this.speed) {
                    this.vx = (this.vx / currSpeed) * this.speed;
                    this.vy = (this.vy / currSpeed) * this.speed;
                }

                this.x += this.vx;
                this.y += this.vy;

                // Wrap around
                if (this.x > width) { this.x = 0; this.history = []; }
                if (this.x < 0) { this.x = width; this.history = []; }
                if (this.y > height) { this.y = 0; this.history = []; }
                if (this.y < 0) { this.y = height; this.history = []; }

                // Save history for trails
                this.history.push({ x: this.x, y: this.y });
                if (this.history.length > this.maxLength) {
                    this.history.shift();
                }
            }

            draw(ctx: CanvasRenderingContext2D) {
                if (this.history.length < 2) return;
                ctx.beginPath();
                ctx.moveTo(this.history[0].x, this.history[0].y);
                for (let i = 1; i < this.history.length; i++) {
                    ctx.lineTo(this.history[i].x, this.history[i].y);
                }
                ctx.strokeStyle = this.color;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }

        // Initialize Particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Simple pseudo-noise function since we don't have a library
        // Based on sine waves for organic flow
        const getNoise = (x: number, y: number, z: number) => {
            return (Math.sin(x * 0.01 + z) + Math.cos(y * 0.01 + z)) * Math.PI;
        };

        const animate = () => {
            // Fade out effect for trails
            ctx.fillStyle = "rgba(0, 0, 0, 0.1)"; // Slight transparency for trails
            ctx.fillRect(0, 0, width, height);

            // Calculate Flow Field
            const flowField: number[] = [];
            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const angle = getNoise(x * flowFieldResolution, y * flowFieldResolution, zOff);
                    flowField.push(angle);
                }
            }
            zOff += 0.005; // Move time forward

            // Update and Draw Particles
            particles.forEach(p => {
                p.update(flowField);
                p.draw(ctx);
            });

            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            rows = Math.floor(height / flowFieldResolution);
            cols = Math.floor(width / flowFieldResolution);
        };

        window.addEventListener("resize", handleResize);

        // GSAP ScrollTrigger for Entering Text
        const st = ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top center",
            onEnter: () => {
                gsap.to(".flux-text", { opacity: 1, y: 0, duration: 1, stagger: 0.2 });
            },
            onLeaveBack: () => {
                gsap.to(".flux-text", { opacity: 0, y: 50, duration: 1 });
            }
        });

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationId);
            st.kill();
        };
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center">

            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-50" />

            <div className="relative z-10 text-center pointer-events-none mix-blend-difference px-6">
                <h2 className="flux-text opacity-0 translate-y-12 text-[clamp(3rem,7vw,7rem)] font-bold tracking-tighter leading-none text-white">
                    Imagine this applied <br /> <span className="text-blue-500">to your product.</span>
                </h2>
                <p className="flux-text opacity-0 translate-y-12 text-xl md:text-2xl text-neutral-400 mt-8 font-light max-w-lg mx-auto">
                    Static is dead. The future flows.
                </p>
            </div>

        </section>
    );
}
