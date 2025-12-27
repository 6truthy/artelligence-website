"use client";

import { motion } from "framer-motion";

export function Philosophy() {
    return (
        <section id="about" className="py-32 bg-white/5 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center space-y-8"
                >
                    <h2 className="text-4xl font-bold tracking-tighter">Compensate & Augment</h2>
                    <p className="text-xl text-white/80 leading-relaxed">
                        Humanity faces a dual challenge: the desire to transcend limitations and the inevitability of decline.
                        Artelligence builds technology to bridge both.
                    </p>
                </motion.div>

                <div className="mt-20 grid gap-8 md:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-8 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                        <h3 className="text-2xl font-bold mb-4 text-accent">Compensate</h3>
                        <p className="text-white/70">
                            AI that helps the elderly remember, the sleepless rest, and the isolated connect.
                            Restoring capabilities lost to time or illness.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="p-8 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                        <h3 className="text-2xl font-bold mb-4 text-primary">Augment</h3>
                        <p className="text-white/70">
                            AI that grants creative superpowers and expanded cognition.
                            Pushing the boundaries of what is possible for the human mind.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
