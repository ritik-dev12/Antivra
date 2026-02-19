import { motion } from "framer-motion";
import { AlertTriangle, Lock, ShieldAlert, Fingerprint, Terminal } from "lucide-react";

const problems = [
    { icon: Terminal, title: "Manual Pen-Testing", desc: "Too slow for modern CI/CD cycles." },
    { icon: ShieldAlert, title: "Rule-Based Scanners", desc: "Miss dynamic logic flaws." },
    { icon: Lock, title: "One-Time Audits", desc: "Outdated the moment you ship." },
    { icon: Fingerprint, title: "Static Analysis", desc: "Disconnected from runtime context." },
];

const vulnerabilities = [
    "Broken access control",
    "IDOR vulnerabilities",
    "Authentication flaws",
    "Privilege escalation",
    "Misconfigured APIs",
];

export default function Problem() {
    return (
        <section className="py-24 bg-slate-900 text-slate-50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-50" />

            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold mb-6 text-white"
                    >
                        Development Speed Has Changed. <br />
                        <span className="text-red-500">Security Hasn’t.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-slate-400 leading-relaxed"
                    >
                        AI tools now generate code, automate workflows, and dramatically reduce time to ship.
                        But security testing is still stuck in the past.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left: The Old Way */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid sm:grid-cols-2 gap-4"
                    >
                        {problems.map((item, idx) => (
                            <div key={idx} className="p-6 rounded-xl bg-slate-950 border border-slate-800 hover:border-red-500/30 transition-colors group">
                                <item.icon className="w-8 h-8 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
                                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-400">{item.desc}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* Right: The Consequences */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-[50px] rounded-full pointer-events-none" />
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <AlertTriangle className="text-red-500" />
                                Traditional Scanners Miss:
                            </h3>
                            <ul className="space-y-3">
                                {vulnerabilities.map((v, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-300">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                        {v}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <p className="text-xl font-medium text-slate-300 italic text-center">
                            “Security hasn’t evolved at the same pace as development.”
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
