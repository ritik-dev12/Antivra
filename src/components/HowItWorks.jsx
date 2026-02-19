import { motion } from "framer-motion";

const steps = [
    {
        step: "01",
        title: "Application Mapping",
        desc: "We analyze your application’s routes, APIs, and authentication flows.",
    },
    {
        step: "02",
        title: "Role Simulation",
        desc: "The system logs in as different roles and captures session context.",
    },
    {
        step: "03",
        title: "AI-Driven Attack Execution",
        desc: "We simulate access violations and privilege escalation attempts within real user journeys.",
    },
    {
        step: "04",
        title: "Verified Reporting",
        desc: "Only validated vulnerabilities are surfaced, with clear reproduction steps and remediation guidance.",
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        How It Works
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-slate-700 to-transparent -translate-y-1/2 pointer-events-none" />

                    {steps.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.2 }}
                            className="relative bg-slate-900 border border-slate-800 p-8 rounded-2xl z-10 hover:border-cyan-500/50 transition-colors"
                        >
                            <div className="text-4xl font-bold text-slate-800 mb-4 font-mono absolute top-4 right-4 opacity-50 select-none">
                                {item.step}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 mt-2">
                                {item.title}
                            </h3>
                            <p className="text-slate-400 text-sm">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
