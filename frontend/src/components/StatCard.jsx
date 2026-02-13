import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value, delay = 0, color = 'primary', glow = 'shadow-glow-violet' }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/30 backdrop-blur-glass shadow-glass p-6 hover:${glow} transition-all`}
    >
        <div className="flex items-center justify-between">
            <div>
                <p className="text-xs font-medium text-textMuted uppercase tracking-wider">{label}</p>
                <p className="mt-2 text-3xl font-bold text-white">{value}</p>
            </div>
            <div className={`rounded-xl bg-${color}/20 p-3 ${glow}`}>
                <Icon className={`h-6 w-6 text-${color}`} />
            </div>
        </div>
        <div className={`absolute inset-0 bg-gradient-to-br from-${color}/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
    </motion.div>
);

export default StatCard;
