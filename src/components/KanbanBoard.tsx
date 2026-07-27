import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { kanbanColumns } from '../data/mock';

const prioriteStyle: Record<string, string> = {
  urgente: 'bg-[#C62828] text-white',
  haute: 'bg-[#0D47A1] text-white',
  normale: 'bg-white/10 text-[#B0B0B0]',
};

export default function KanbanBoard() {
  const [focus, setFocus] = useState<string | null>(null);

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-[Orbitron] text-sm text-white sm:text-base">Pipeline Kanban</h3>
          <p className="mt-1 text-xs text-[#B0B0B0]">Flux achat · transport · atelier · validation</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {kanbanColumns.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => setFocus(focus === col.id ? null : col.id)}
              className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-wider transition ${
                focus === col.id ? 'bg-white text-black' : 'bg-white/5 text-[#B0B0B0]'
              }`}
            >
              {col.title}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
        <AnimatePresence mode="popLayout">
          {kanbanColumns
            .filter((col) => !focus || col.id === focus)
            .map((col) => (
              <motion.div
                key={col.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`min-w-[240px] flex-1 snap-start rounded-2xl border border-white/10 bg-black/40 p-3 ${
                  focus ? 'max-w-none' : 'max-w-xs'
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: col.color }} />
                    <p className="text-xs font-medium text-white">{col.title}</p>
                  </div>
                  <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-[#B0B0B0]">
                    {col.cards.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {col.cards.map((card, i) => (
                    <motion.article
                      key={card.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.02, x: 2 }}
                      className="cursor-pointer rounded-xl border border-white/5 bg-gradient-to-br from-white/[0.06] to-transparent p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-[Orbitron] text-xs text-white">{card.plaque}</p>
                        <span className={`rounded-full px-2 py-0.5 text-[9px] uppercase ${prioriteStyle[card.priorite]}`}>
                          {card.priorite}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-white/90">{card.modele}</p>
                      <p className="mt-1 text-xs text-[#B0B0B0]">{card.ville}</p>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
