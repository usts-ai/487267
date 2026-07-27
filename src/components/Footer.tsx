import { motion } from 'framer-motion';

const links = ['Mentions légales', 'Confidentialité', 'Support interne', 'Documentation'];
const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'X', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(198,40,40,0.25),_transparent_55%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-[Orbitron] text-xl font-semibold text-white">OccaFleet</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#B0B0B0]">
            Plateforme interne de pilotage des achats et reventes de véhicules d&apos;occasion.
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Navigation</p>
          <ul className="space-y-2">
            {links.map((item) => (
              <li key={item}>
                <motion.a
                  href="#"
                  whileHover={{ x: 6, color: '#FFFFFF' }}
                  className="inline-block text-sm text-[#B0B0B0]"
                >
                  {item}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Réseaux</p>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-wider text-[#B0B0B0] hover:border-[#C62828] hover:text-white"
              >
                {s.label}
              </motion.a>
            ))}
          </div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#C62828] via-[#0D47A1] to-[#B0B0B0]"
          />
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-[#B0B0B0]">
        © 2026 OccaFleet — Démo visuelle interne
      </div>
    </footer>
  );
}
