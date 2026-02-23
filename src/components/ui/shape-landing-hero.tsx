"use client";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import thugProfile from "@/assets/images/thug.jpg";
function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-white/[0.08]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{
                    y: [0, 15, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[2px] border-2 border-white/[0.15]",
                        "shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
                        "after:absolute after:inset-0 after:rounded-full",
                        "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
                    )}
                />
            </motion.div>
        </motion.div>
    );
}
function HeroGeometric({
    badge = "Creative Designer & Developer",
    title1 = "Trevour T.",
    title2 = "Chivhanga",
    description = "Crafting beautiful digital experiences with code and design. Based in Bindura, Zimbabwe.",
}: {
    badge?: string;
    title1?: string;
    title2?: string;
    description?: string;
}) {
    const fadeUpVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.25, 0.4, 0.25, 1],
            },
        }),
    };
    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f]">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.1] via-transparent to-cyan-500/[0.1] blur-3xl" />
            <div className="absolute inset-0 overflow-hidden">
                <ElegantShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-violet-500/[0.15]"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                />
                <ElegantShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-cyan-500/[0.15]"
                    className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                />
            </div>
            <div className="relative z-10 container mx-auto px-4 md:px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                        custom={0}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="mb-8 flex justify-center"
                    >
                            <div className="relative w-40 h-40 md:w-44 md:h-44">
                                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-cyan)] opacity-60 blur-2xl" />
                                <div className="relative inset-0 rounded-full bg-[rgba(255,255,255,0.02)] border-4 border-[rgba(139,92,246,0.25)] flex items-center justify-center shadow-glow-violet">
                                    <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                                        <img 
                                            src={thugProfile} 
                                            alt="Profile" 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                    </motion.div>
                    <motion.div
                        custom={0}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 md:mb-12"
                    >
                        <Circle className="h-2 w-2 fill-violet-500/80" />
                        <span className="text-sm text-white/60 tracking-wide">
                            {badge}
                        </span>
                    </motion.div>
                    <motion.div
                        custom={1}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tight">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-cyan)]">
                                {title1} {title2}
                            </span>
                        </h1>
                        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-6">
                            <span className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-400 hover:from-violet-300 hover:to-cyan-300 transition-all duration-300">
                                Creative Designer
                            </span>
                            <span className="text-[var(--text-secondary)] text-opacity-50">•</span>
                            <span className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all duration-300">
                                Visionary Thinker
                            </span>
                            <span className="text-[var(--text-secondary)] text-opacity-50">•</span>
                            <span className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400 hover:from-blue-300 hover:to-violet-300 transition-all duration-300">
                                Web Learner
                            </span>
                            <span className="text-[var(--text-secondary)] text-opacity-50">—</span>
                            <span className="text-sm text-[var(--text-secondary)]">Bindura, Zimbabwe</span>
                        </div>
                    </motion.div>
                    <motion.div
                        custom={2}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <p className="text-base sm:text-lg md:text-xl text-white/40 mb-8 leading-relaxed font-light tracking-wide max-w-xl mx-auto px-4">
                            {description}
                        </p>
                    </motion.div>
                    <motion.div
                        custom={3}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex gap-4 justify-center flex-wrap"
                    >
                        <a href="#projects" className="inline-flex items-center h-12 px-6 rounded-full bg-[rgba(255,255,255,0.06)] border border-[var(--card-border)] text-[var(--text-primary)] transform hover:scale-105 transition-all">
                            View Projects
                        </a>
                                                <a
                                                    href="/assets/CV/Chivhangat1.resume"
                                                    download="Chivhangat1.resume"
                                                    className="inline-flex items-center h-12 px-6 rounded-full bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-cyan)] text-white font-medium shadow-glow-violet transform hover:scale-105 transition-all"
                                                >
                                                    Download CV
                                                </a>
                    </motion.div>
                </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]/80 pointer-events-none" />
        </div>
    );
}
export { HeroGeometric };