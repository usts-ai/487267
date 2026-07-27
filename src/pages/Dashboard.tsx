import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCards from '../components/StatCards';
import ChartsSection from '../components/ChartsSection';
import KanbanBoard from '../components/KanbanBoard';
import VehicleFeed from '../components/VehicleFeed';
import OpsPanels from '../components/OpsPanels';

const heroImage =
  'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1600&q=80';

export default function Dashboard() {
  const [section, setSection] = useState('vue');
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, 120]);
  const opacity = useTransform(scrollY, [0, 280], [1, 0.35]);

  const go = (id: string) => {
    setSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const ids = ['vue', 'pipeline', 'flotte', 'missions'];
    const onScroll = () => {
      let current = 'vue';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header active={section} onNavigate={go} />

      <section className="relative h-[70vh] min-h-[420px] overflow-hidden sm:h-[78vh]">
        <motion.div style={{ y }} className="absolute inset-0">
          <img src={heroImage} alt={"Véhicule d'occasion"} className="h-[120%] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-[#050505]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(13,71,161,0.35),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(198,40,40,0.3),transparent_35%)]" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-3 text-[11px] uppercase tracking-[0.35em] text-[#B0B0B0]"
          >
            Application interne · Web & mobile
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl font-[Orbitron] text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            OccaFleet
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[#B0B0B0] sm:text-base"
          >
            Pilotez l&apos;achat, le transport et la remise en état des véhicules d&apos;occasion depuis un
            cockpit unique.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => go('pipeline')}
              className="rounded-xl bg-[#C62828] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Ouvrir le pipeline
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => go('missions')}
              className="rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur"
            >
              Voir les missions
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      <main className="relative z-10 mx-auto max-w-7xl space-y-8 px-4 pb-8 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-8"
        >
          <div id="vue" className="scroll-mt-28 space-y-8">
            <StatCards />
            <ChartsSection />
          </div>
          <div id="pipeline" className="scroll-mt-28">
            <KanbanBoard />
          </div>
          <div id="flotte" className="scroll-mt-28">
            <VehicleFeed />
          </div>
          <div id="missions" className="scroll-mt-28">
            <OpsPanels />
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
