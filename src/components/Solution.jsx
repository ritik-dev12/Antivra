import { motion } from "framer-motion";
import { CheckCircle2, Cpu, Crosshair, Shield } from "lucide-react";

export default function Solution() {
    return (
        <section className="py-32 bg-slate-950 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 mb-6"
                    >
                        <span className="h-px w-8 bg-blue-500" />
                        <span className="text-blue-500 font-medium tracking-wider uppercase text-sm">The Solution</span>
                        <span className="h-px w-8 bg-blue-500" />
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        End-to-End Security Testing, <br />
                        <span className="text-blue-500">Powered by AI</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-slate-400"
                    >
                        Our platform behaves like a real user — and then like an attacker.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {[
                        {
                            icon: Cpu,
                            title: "User Simulation",
                            desc: "It logs in with different roles, executes real application flows, and understands business logic."
                        },
                        {
                            icon: Crosshair,
                            title: "Active Attacks",
                            desc: "Attempts permission violations, IDOR, and logic exploits within valid user sessions."
                        },
                        {
                            icon: Shield,
                            title: "Verified Reports",
                            desc: "Generates developer-ready reports with proof. Not theoretical vulnerabilities, but confirmed risks."
                        }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
                            className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all group"
                        >
                            <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="font-semibold">0% False Positives. 100% Confirmed Exploits.</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
