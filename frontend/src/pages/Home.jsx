import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Zap, Brain, Eye, Tags, Share2, Upload, Cpu, BarChart3, Play, CheckCircle2, ArrowRight, Github, Twitter, Linkedin } from 'lucide-react';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import FeatureCard from '../components/FeatureCard';
import StatCard from '../components/StatCard';
import FloatingCard from '../components/FloatingCard';

const Home = () => {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const features = [
        { icon: Eye, title: 'Intelligent Object Detection', description: 'Identify and track objects across every frame with precision', color: 'primary', glow: 'shadow-glow-violet' },
        { icon: Brain, title: 'Scene Analysis', description: 'Automatic scene change detection and categorization', color: 'secondary', glow: 'shadow-glow-cyan' },
        { icon: Sparkles, title: 'Smart Highlights', description: 'AI-generated highlight reels of your best moments', color: 'primary', glow: 'shadow-glow-violet' },
        { icon: Tags, title: 'Automated Tagging', description: 'Intelligent content tagging for instant searchability', color: 'secondary', glow: 'shadow-glow-cyan' },
        { icon: Share2, title: 'Export & Share', description: 'Export insights in multiple formats or share instantly', color: 'primary', glow: 'shadow-glow-violet' },
        { icon: Zap, title: 'Real-time Processing', description: 'Lightning-fast analysis powered by advanced AI', color: 'secondary', glow: 'shadow-glow-cyan' }
    ];

    const trustStats = [
        { label: '1M+', sublabel: 'Videos Analyzed' },
        { label: '50K+', sublabel: 'Hours Processed' },
        { label: '10M+', sublabel: 'Objects Detected' },
        { label: '99.8%', sublabel: 'Accuracy' }
    ];

    const steps = [
        { number: '01', icon: Upload, title: 'Upload Your Video', description: 'Simply drag and drop your video file to get started' },
        { number: '02', icon: Cpu, title: 'AI Analyzes Content', description: 'Our advanced AI processes every frame in seconds' },
        { number: '03', icon: BarChart3, title: 'Get Actionable Insights', description: 'Receive detailed analytics and AI-generated reports' }
    ];

    const stats = [
        { value: '1M+', label: 'Videos Processed', color: 'primary' },
        { value: '99.8%', label: 'AI Accuracy', color: 'secondary' },
        { value: '10x', label: 'Faster Processing', color: 'primary' },
        { value: '500+', label: 'Teams Using', color: 'secondary' }
    ];

    const floatingCards = [
        { icon: Eye, label: 'Objects', value: '1,247', subtitle: 'Detected in real-time', position: 'top-20 -left-10', color: 'primary', glow: 'shadow-glow-violet' },
        { icon: Zap, label: 'Speed', value: '10x', subtitle: 'Faster processing', position: 'bottom-32 -left-5', duration: 2.5, delay: 0.5, color: 'secondary', glow: 'shadow-glow-cyan' },
        { icon: BarChart3, label: 'Accuracy', value: '99.8%', subtitle: 'AI precision', position: 'top-40 -right-10 w-48', duration: 3.5, delay: 1, color: 'green-500', glow: '' }
    ];

    const footerLinks = {
        Product: ['Features', 'Pricing', 'API', 'Documentation'],
        Company: ['About', 'Blog', 'Careers', 'Contact'],
        Resources: ['Help Center', 'Community', 'Partners', 'Status']
    };

    return (
        <div className="relative overflow-hidden">
            {/* Background Grid */}
            <div className="fixed inset-0 pointer-events-none opacity-20" style={{
                backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
            }} />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
                <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
                        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 text-sm text-primary">
                            <Sparkles className="h-4 w-4" />
                            Powered by Advanced AI
                        </div>
                        <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
                            Unlock <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">AI-Powered</span> Video Insights
                        </h1>
                        <p className="text-xl text-textMuted">Transform your video content with cutting-edge artificial intelligence. Detect objects, analyze scenes, and extract insights in seconds.</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate(user ? '/dashboard' : '/register')} className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/80 px-8 py-4 text-base font-semibold text-white shadow-glow-violet hover:shadow-glow-violet-lg transition-all">
                                Get Started Free <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center justify-center gap-2 rounded-xl border-2 border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white hover:bg-white/10 hover:border-primary/50 transition-all">
                                <Play className="h-5 w-5" /> Watch Demo
                            </motion.button>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-textMuted">
                            {['No credit card required', 'Free forever plan'].map(text => (
                                <div key={text} className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-green-400" /> {text}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative hidden lg:block h-[600px]">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-3xl border border-white/10 bg-surface/30 backdrop-blur-glass shadow-glass p-8 flex items-center justify-center">
                            <img src="https://pixabay.com/get/gf2c9d4b72ae908478f69d256366b605bf32668ff1ae934cc636194d52474ad16e01fdffa9c399e7e7baa39e5f124ef6a.svg" alt="AI Neural Network by GDJ" className="w-full h-full object-contain opacity-80" style={{ width: '100%', height: '100%' }} />
                        </div>
                        {floatingCards.map((card, idx) => <FloatingCard key={idx} {...card} />)}
                    </motion.div>
                </div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-20 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-20 pointer-events-none" />
            </section>

            {/* Trust Strip */}
            <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative py-12 px-6 border-y border-white/10 bg-surface/20 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto">
                    <p className="text-center text-sm text-textMuted mb-8 uppercase tracking-wider">Trusted by innovative teams</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
                        {trustStats.map((stat, idx) => (
                            <div key={idx} className="text-center">
                                <p className="text-3xl font-bold text-white mb-1">{stat.label}</p>
                                <p className="text-sm text-textMuted">{stat.sublabel}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* Features Bento */}
            <section className="relative py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Powerful AI Features</h2>
                        <p className="text-xl text-textMuted max-w-2xl mx-auto">Everything you need to unlock insights from your video content</p>
                    </motion.div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, idx) => <FeatureCard key={idx} {...feature} delay={idx * 0.1} />)}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="relative py-24 px-6 bg-surface/20">
                <div className="max-w-6xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">How It Works</h2>
                        <p className="text-xl text-textMuted">Three simple steps to unlock video insights</p>
                    </motion.div>
                    <div className="grid md:grid-cols-3 gap-8 relative">
                        <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-30" />
                        {steps.map((step, idx) => (
                            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.2 }} className="relative text-center">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm border border-white/10 shadow-glow-violet mb-6">
                                    <step.icon className="h-10 w-10 text-primary" />
                                </div>
                                <div className="absolute -top-4 -left-4 text-6xl font-display font-bold text-white/5">{step.number}</div>
                                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                                <p className="text-textMuted leading-relaxed">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="relative py-24 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-${stat.color}/10 to-transparent backdrop-blur-glass shadow-glass p-8 text-center`}>
                            <p className="text-5xl font-display font-bold text-white mb-2">{stat.value}</p>
                            <p className="text-textMuted uppercase tracking-wide text-sm">{stat.label}</p>
                            <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-${stat.color}/10 rounded-full blur-3xl`} />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="relative py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-primary/20 via-secondary/10 to-primary/20 backdrop-blur-glass shadow-glow-violet-lg p-12 md:p-16 text-center">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to unlock your video insights?</h2>
                        <p className="text-xl text-textMuted mb-8 max-w-2xl mx-auto">Join thousands of teams using AI to transform their video content</p>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate(user ? '/dashboard' : '/register')} className="inline-flex items-center gap-2 rounded-xl bg-white text-background px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all">
                            Start Analyzing Free <ArrowRight className="h-5 w-5" />
                        </motion.button>
                        <p className="text-sm text-textMuted/70 mt-4">No credit card required • Free forever plan available</p>
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative border-t border-white/10 bg-surface/20 backdrop-blur-sm px-6 py-12">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary shadow-glow-violet" />
                                <span className="text-xl font-display font-bold text-white">AI Video Analytics</span>
                            </div>
                            <p className="text-textMuted text-sm mb-6 max-w-sm">Transform your video content with cutting-edge artificial intelligence and unlock powerful insights.</p>
                            <div className="flex gap-4">
                                {[Twitter, Github, Linkedin].map((Icon, idx) => (
                                    <a key={idx} href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-textMuted hover:text-primary hover:border-primary/50 transition-all">
                                        <Icon className="h-5 w-5" />
                                    </a>
                                ))}
                            </div>
                        </div>
                        {Object.entries(footerLinks).map(([title, links]) => (
                            <div key={title}>
                                <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{title}</h3>
                                <ul className="space-y-3 text-sm">
                                    {links.map(link => <li key={link}><a href="#" className="text-textMuted hover:text-white transition-colors">{link}</a></li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-textMuted">© 2026 AI Video Analytics. All rights reserved.</p>
                        <div className="flex gap-6 text-sm text-textMuted">
                            {['Privacy', 'Terms', 'Security'].map(link => <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>)}
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
