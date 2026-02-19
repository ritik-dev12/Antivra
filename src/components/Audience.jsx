import { motion } from "framer-motion";
import { Check } from "lucide-react";

const audiences = [
    "SaaS Startups",
    "Multi-tenant Platforms",
    "API-First Applications",
    "Fast-moving CI/CD Teams",
];

export default function Audience() {
    return (
        <section className="py-24 bg-slate-900 border-y border-slate-800">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="md:w-1/2">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-4xl font-bold text-white mb-6"
                    >
                        Built for Modern <br /> Engineering Teams
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-slate-400 text-lg mb-8"
                    >
                        Security should run alongside your tests — not outside your workflow.
                    </motion.p>
                </div>

                <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {audiences.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className="flex items-center gap-3 p-4 rounded-lg bg-slate-800 border border-slate-700/50"
                        >
                            <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                                <Check className="w-3 h-3 text-cyan-400" />
                            </div>
                            <span className="text-slate-200 font-medium">{item}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
