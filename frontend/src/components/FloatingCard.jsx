import { motion } from 'framer-motion';

const FloatingCard = ({ icon: Icon, label, value, subtitle, position, duration = 3, delay = 0, color = 'primary', glow = 'shadow-glow-violet' }) => (
    <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
        className={`absolute ${position} w-56 rounded-2xl border border-white/10 bg-surface/40 backdrop-blur-glass shadow-glass p-5`}
    >
        <div className="flex items-center gap-3 mb-3">
            <div className={`rounded-lg bg-${color}/20 p-2 ${glow}`}>
                <Icon className={`h-5 w-5 text-${color}`} />
            </div>
            <span className="text-sm font-medium text-textMuted uppercase tracking-wide">{label}</span>
        </div>
        <p className="text-3xl font-bold text-white">{value}</p>
        <p className="text-xs text-textMuted mt-1">{subtitle}</p>
    </motion.div>
);

export default FloatingCard;
