"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
            {/* Background Effect */}
            <div className="absolute inset-0 z-0">
                <div className="absolute -top-1/2 left-1/2 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
                <div className="absolute top-0 right-0 h-[800px] w-[800px] bg-accent/10 blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-4xl space-y-8">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl font-bold tracking-tighter sm:text-7xl bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent"
                >
                    Empowering Humanity through Artificial Intelligence.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl"
                >
                    From restoring lost abilities to unlocking new potential. <br className="hidden sm:inline" />
                    We build the future of human connection.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col gap-4 sm:flex-row sm:justify-center"
                >
                    <Link
                        href="/#product"
                        className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-black transition-transform hover:scale-105"
                    >
                        Experience Sleep Totem
                    </Link>
                    <Link
                        href="/about"
                        className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                    >
                        Our Vision
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
