"use client";

import { motion } from "framer-motion";
import { Brain, Mic } from "lucide-react";

export function FutureLab() {
    return (
        <section className="py-24 relative overflow-hidden bg-black/40">
            <div className="container mx-auto px-6">
                <div className="mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold tracking-tighter sm:text-5xl text-white"
                    >
                        Future Lab
                    </motion.h2>
                    <p className="mt-4 text-lg text-white/60">
                        Exploring the next frontier of human augmentation.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 hover:bg-white/10 transition-colors border border-white/10"
                    >
                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
                            <Brain className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Memory Palace</h3>
                        <p className="text-white/70">
                            AI-driven spatial memory retention systems. Building digital citadels for your most precious moments.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 hover:bg-white/10 transition-colors border border-white/10"
                    >
                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                            <Mic className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Voice Keeper</h3>
                        <p className="text-white/70">
                            Preserving the essence of voice for those at risk of losing it. Your voice, immortalized.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
