import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { margeSeries, volumeSeries } from '../data/mock';

const pieColors = ['#0D47A1', '#C62828', '#B0B0B0', '#FFFFFF'];

export default function ChartsSection() {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <motion.section
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 lg:col-span-3"
      >
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h3 className="font-[Orbitron] text-sm text-white sm:text-base">Volume opérationnel</h3>
            <p className="mt-1 text-xs text-[#B0B0B0]">Fiches d&apos;achat vs reventes</p>
          </div>
          <span className="rounded-full bg-[#0D47A1]/30 px-3 py-1 text-[10px] uppercase tracking-wider text-white">
            Temps réel
          </span>
        </div>
        <div className="h-56 w-full sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={volumeSeries}>
              <defs>
                <linearGradient id="gFiches" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D47A1" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#0D47A1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gReventes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C62828" stopOpacity={0.75} />
                  <stop offset="100%" stopColor="#C62828" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="mois" tick={{ fill: '#B0B0B0', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#B0B0B0', fontSize: 11 }} axisLine={false} tickLine={false} width={32} />
              <Tooltip
                contentStyle={{
                  background: '#111',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 12,
                  color: '#fff',
                }}
              />
              <Area type="monotone" dataKey="fiches" stroke="#0D47A1" fill="url(#gFiches)" strokeWidth={2.5} />
              <Area type="monotone" dataKey="reventes" stroke="#C62828" fill="url(#gReventes)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 lg:col-span-2"
      >
        <h3 className="font-[Orbitron] text-sm text-white sm:text-base">Répartition des coûts</h3>
        <p className="mt-1 text-xs text-[#B0B0B0]">Chaîne achat → revente</p>
        <div className="mt-2 h-52 sm:h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={margeSeries}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={4}
                stroke="none"
              >
                {margeSeries.map((_, idx) => (
                  <Cell key={idx} fill={pieColors[idx % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#111',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 12,
                  color: '#fff',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {margeSeries.map((item, idx) => (
            <div key={item.name} className="flex items-center gap-2 text-xs text-[#B0B0B0]">
              <span className="h-2 w-2 rounded-full" style={{ background: pieColors[idx] }} />
              {item.name} · {item.value}%
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
