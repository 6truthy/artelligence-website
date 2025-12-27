"use client";

import { motion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";
import Link from "next/link";

export function ProductShowcase() {
    return (
        <section id="product" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold tracking-tighter sm:text-5xl"
                    >
                        Sleep Totem
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg text-muted-foreground"
                    >
                        Your AI guardian for better rest.
                    </motion.p>
                </div>

                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-bold text-primary">The First Step.</h3>
                        <p className="text-lg leading-relaxed text-white/80">
                            Sleep Totem uses advanced generative AI to create personalized bedtime stories and soothing soundscapes.
                            It&apos;s not just a sleep app; it&apos;s a companion that understands your need for rest.
                        </p>
                        <ul className="space-y-3 text-white/70">
                            <li className="flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                                AI-Generated Bedtime Stories
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                                Adaptive Soundscapes
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                                Privacy-First Design
                            </li>
                        </ul>

                        <div className="flex flex-col gap-4 sm:flex-row pt-6">
                            <Link href="#" className="flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black transition-transform hover:scale-105">
                                <Smartphone className="h-5 w-5" />
                                App Store
                            </Link>
                            <Link href="#" className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10">
                                <Download className="h-5 w-5" />
                                Google Play
                            </Link>
                        </div>
                    </motion.div>

                    {/* Placeholder for App Screenshot */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="relative mx-auto aspect-[9/19] w-full max-w-[300px] rounded-[3rem] border-8 border-white/10 bg-black/50 shadow-2xl overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-accent/20" />
                        <div className="absolute inset-0 flex items-center justify-center text-white/20">
                            <span className="text-sm uppercase tracking-widest">App Interface</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
