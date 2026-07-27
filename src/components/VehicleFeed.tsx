import { motion } from 'framer-motion';
import { vehicules } from '../data/mock';

const statutTone: Record<string, string> = {
  'En mission': 'bg-[#C62828]',
  Atelier: 'bg-[#B0B0B0] text-black',
  Validation: 'bg-[#0D47A1]',
  Saisie: 'bg-white/20',
};

export default function VehicleFeed() {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <div className="mb-5">
        <h3 className="font-[Orbitron] text-sm text-white sm:text-base">Flotte en cours</h3>
        <p className="mt-1 text-xs text-[#B0B0B0]">Dernières fiches d&apos;achat suivies</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {vehicules.map((v, i) => (
          <motion.article
            key={v.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-black/50"
          >
            <div className="relative h-40 overflow-hidden">
              <motion.img
                src={v.image}
                alt={v.modele}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wider text-white ${statutTone[v.statut]}`}>
                {v.statut}
              </span>
            </div>
            <div className="p-4">
              <p className="font-[Orbitron] text-sm text-white">{v.modele}</p>
              <p className="mt-1 text-xs text-[#B0B0B0]">
                {v.annee} · {v.km}
              </p>
              <p className="mt-3 text-lg font-semibold text-white">{v.prix}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
