import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { Input } from "postcss"; // Wait, I need an Input component or just use standard input. I'll use standard input with classnames.
import { ArrowRight, Twitter, Github, Linkedin } from "lucide-react";

export default function EarlyAccess() {
    return (
        <footer className="py-24 bg-slate-950 border-t border-slate-900 relative">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl mx-auto mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Join the Early Access Program
                    </h2>
                    <p className="text-slate-400 text-lg mb-8">
                        We’re working with forward-thinking engineering teams to redefine how application security is tested.
                        Request early access and help shape the future of AI-driven security testing.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex h-12 w-full rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                        <Button variant="default" size="lg" className="shrink-0 bg-blue-600 hover:bg-blue-500 text-white">
                            Request Access
                        </Button>
                    </form>
                    <p className="mt-4 text-xs text-slate-500">
                        Limited spots available for Q1 2026.
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-slate-900 mt-12 text-slate-600 text-sm">
                    <p>&copy; 2026 AI Security Platform. All rights reserved.</p>
                    <div className="flex items-center gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-blue-500 transition-colors"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
