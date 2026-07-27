import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/mock';

type HeaderProps = {
  active: string;
  onNavigate: (id: string) => void;
};

export default function Header({ active, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-black/70 px-4 py-3 shadow-2xl backdrop-blur-xl sm:px-6"
        >
          <button
            type="button"
            onClick={() => onNavigate('vue')}
            className="group flex items-center gap-3"
          >
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#C62828]">
              <motion.span
                className="absolute inset-0 bg-[#0D47A1]"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.35 }}
              />
              <span className="relative font-[Orbitron] text-sm font-bold text-white">VO</span>
            </span>
            <div className="text-left">
              <p className="font-[Orbitron] text-sm font-semibold tracking-wide text-white sm:text-base">
                OccaFleet
              </p>
              <p className="hidden text-[10px] uppercase tracking-[0.2em] text-[#B0B0B0] sm:block">
                Pilotage achats VO
              </p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="relative px-3 py-2 text-sm text-[#B0B0B0] transition-colors hover:text-white"
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hidden rounded-xl bg-[#C62828] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-red-900/40 sm:inline-flex"
            >
              Nouvelle fiche
            </motion.button>
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 md:hidden"
            >
              <span className={`h-0.5 w-5 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-5 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-black/90 p-3 backdrop-blur-xl md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.id}
                type="button"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => {
                  onNavigate(link.id);
                  setOpen(false);
                }}
                className={`mb-1 block w-full rounded-xl px-4 py-3 text-left text-sm ${
                  active === link.id ? 'bg-[#0D47A1] text-white' : 'text-[#B0B0B0]'
                }`}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
