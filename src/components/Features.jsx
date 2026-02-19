import { motion } from "framer-motion";
import { Users, Bot, ShieldCheck, GitMerge } from "lucide-react";

const features = [
    {
        icon: Users,
        title: "Role-Aware Testing",
        desc: "Automatically logs in as different users and validates access boundaries across your application.",
    },
    {
        icon: Bot,
        title: "Intelligent Attack Simulation",
        desc: "Uses AI to adaptively test common OWASP vulnerabilities inside real user flows.",
    },
    {
        icon: ShieldCheck,
        title: "Exploit Validation Engine",
        desc: "Only reports confirmed vulnerabilities after verifying unauthorized access or data exposure.",
    },
    {
        icon: GitMerge,
        title: "CI/CD Ready",
        desc: "Integrates into your development workflow so security testing runs continuously — not just before release.",
    },
];

export default function Features() {
    return (
        <section className="py-24 bg-slate-950 relative">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/30 transition-all hover:-translate-y-1 group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
                                <feature.icon className="w-6 h-6 text-slate-300 group-hover:text-blue-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
