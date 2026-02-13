import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description, delay = 0, color = 'primary', glow = 'shadow-glow-violet' }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        whileHover={{ scale: 1.02, y: -5 }}
        className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/30 backdrop-blur-glass shadow-glass p-8 hover:${glow} transition-all cursor-pointer`}
    >
        <div className={`inline-flex rounded-xl bg-${color}/20 p-3 mb-5 ${glow}`}>
            <Icon className={`h-6 w-6 text-${color}`} />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-textMuted leading-relaxed">{description}</p>
        <div className={`absolute inset-0 bg-gradient-to-br from-${color}/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
    </motion.div>
);

export default FeatureCard;
