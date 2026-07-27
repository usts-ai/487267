import { motion } from 'framer-motion';
import { kpis } from '../data/mock';

const tones: Record<string, string> = {
  blue: 'from-[#0D47A1]/to-[#1565C0]',
  red: 'from-[#C62828]/to-[#E53935]',
  dark: 'from-[#111111]/to-[#333333]',
  gray: 'from-[#5A5A5A]/to-[#8A8A8A]',
};

export default function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {kpis.map((kpi, i) => (
        <motion.article
          key={kpi.id}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: i * 0.08, duration: 0.55 }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
        >
          <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${tones[kpi.tone]} opacity-30 blur-2xl transition group-hover:opacity-60`} />
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#B0B0B0]">{kpi.label}</p>
          <p className="mt-3 font-[Orbitron] text-2xl font-bold text-white sm:text-3xl">{kpi.value}</p>
          <p className="mt-2 inline-flex rounded-full bg-white/5 px-2.5 py-1 text-xs text-[#B0B0B0]">
            {kpi.delta}
          </p>
        </motion.article>
      ))}
    </div>
  );
}
