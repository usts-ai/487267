import { motion } from 'framer-motion';
import { ateliers, missions } from '../data/mock';

export default function OpsPanels() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
      >
        <h3 className="font-[Orbitron] text-sm text-white sm:text-base">Missions chauffeurs</h3>
        <p className="mt-1 mb-4 text-xs text-[#B0B0B0]">Notifications et contrôles terrain</p>
        <ul className="space-y-3">
          {missions.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/30 px-3 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm text-white">{m.vehicule}</p>
                <p className="text-xs text-[#B0B0B0]">
                  {m.chauffeur} · {m.horaire}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#0D47A1]/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white">
                {m.etat}
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
      >
        <h3 className="font-[Orbitron] text-sm text-white sm:text-base">Ordres ateliers</h3>
        <p className="mt-1 mb-4 text-xs text-[#B0B0B0]">Photos avant/après et coût réel</p>
        <ul className="space-y-4">
          {ateliers.map((a, i) => (
            <motion.li
              key={a.id}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-white/5 bg-black/30 p-3"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-sm text-white">
                  {a.ot} · {a.modele}
                </p>
                <p className="font-[Orbitron] text-xs text-[#C62828]">{a.cout}</p>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${a.avancement}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#0D47A1] to-[#C62828]"
                />
              </div>
              <p className="mt-2 text-right text-[10px] text-[#B0B0B0]">{a.avancement}% terminé</p>
            </motion.li>
          ))}
        </ul>
      </motion.section>
    </div>
  );
}
