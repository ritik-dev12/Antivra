import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Philosophy() {
    return (
        <section className="py-32 bg-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-900/5 clip-path-slant" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <Quote className="w-12 h-12 text-slate-700 mx-auto mb-8 opacity-50" />
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-10 leading-tight">
                        AI-Accelerated Development Needs <br />
                        <span className="text-blue-500">AI-Powered Security</span>
                    </h2>
                    <div className="space-y-6 text-xl md:text-2xl text-slate-400 font-light leading-relaxed">
                        <p>
                            In this era, AI is writing code, reviewing pull requests, and speeding up delivery.
                        </p>
                        <p>
                            <span className="text-white font-normal">But attackers are evolving too.</span>
                        </p>
                        <p>
                            Security must become intelligent, adaptive, and continuous — not periodic and manual.
                        </p>
                        <p className="pt-8 text-white font-medium">
                            As development accelerates, security must move just as fast.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
