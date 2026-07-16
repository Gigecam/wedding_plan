import { useMemo } from "react";
import { motion } from "motion/react";
import { BarChart3, Eye, Users, Heart, TrendingUp } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import type { VisitStat } from "@/lib/types";

export default function Stats() {
  const stats = useWeddingStore((s) => s.stats);
  const guests = useWeddingStore((s) => s.guests);
  const wishes = useWeddingStore((s) => s.wishes);
  const whispers = useWeddingStore((s) => s.whispers);

  const total = useMemo(() => {
    const pv = stats.reduce((s, st) => s + st.pv, 0);
    const uv = stats.reduce((s, st) => s + st.uv, 0);
    return { pv, uv };
  }, [stats]);

  const maxPv = useMemo(
    () => Math.max(1, ...stats.map((s) => s.pv)),
    [stats],
  );

  const rsvpRate = useMemo(() => {
    const decided = guests.filter((g) => g.rsvpStatus !== "pending").length;
    return guests.length ? Math.round((decided / guests.length) * 100) : 0;
  }, [guests]);

  const cards = [
    { icon: Eye, label: "总访问 PV", value: total.pv, chip: "bg-ink-900/5 text-ink-900" },
    { icon: Users, label: "独立访客 UV", value: total.uv, chip: "bg-sage-200/20 text-sage-400" },
    { icon: Heart, label: "祝福留言", value: wishes.length, chip: "bg-blush-200/25 text-blush-400" },
    { icon: TrendingUp, label: "RSVP 完成率", value: `${rsvpRate}%`, chip: "bg-gold-300/15 text-gold-400" },
  ];

  return (
    <div>
      <header className="mb-6">
        <h1 className="font-display text-2xl font-medium text-ink-900 md:text-3xl">
          访问统计
        </h1>
        <p className="mt-1 font-serif text-sm text-ink-700">
          实时数据看板 · 悄悄话 {whispers.length} 条待查看
        </p>
      </header>

      {/* 数据卡片 */}
      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-3xl border border-cream-300/60 bg-cream-50/60 p-5 shadow-card"
          >
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-full ${c.chip}`}>
              <c.icon size={18} />
            </div>
            <p className="font-num text-3xl font-medium text-ink-900">{c.value}</p>
            <p className="mt-1 font-display text-[10px] uppercase tracking-widest2 text-ink-700/70">
              {c.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* 模块访问热度 */}
      <div className="rounded-3xl border border-cream-300/70 bg-cream-50/60 p-6 shadow-card md:p-8">
        <div className="mb-5 flex items-center gap-2">
          <BarChart3 size={16} className="text-gold-400" />
          <h2 className="font-display text-base font-medium text-ink-900">模块访问热度</h2>
        </div>
        <div className="space-y-3">
          {stats
            .slice()
            .sort((a, b) => b.pv - a.pv)
            .map((st) => (
              <StatRow key={st.path} stat={st} max={maxPv} />
            ))}
        </div>
        <p className="mt-6 font-display text-[10px] italic text-ink-700/50">
          * 访问数据基于本地浏览器统计，仅作演示参考
        </p>
      </div>
    </div>
  );
}

function StatRow({ stat, max }: { stat: VisitStat; max: number }) {
  const pct = Math.round((stat.pv / max) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 flex-shrink-0 font-display text-xs text-ink-700">
        {stat.label}
      </span>
      <div className="h-7 flex-1 overflow-hidden rounded-full bg-cream-200/60">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-full items-center justify-end rounded-full bg-gradient-to-r from-sage-200 to-gold-300 pr-3"
        >
          <span className="font-num text-[10px] font-medium text-ink-900">{stat.pv}</span>
        </motion.div>
      </div>
      <span className="w-12 flex-shrink-0 text-right font-num text-xs text-ink-700/70">
        UV {stat.uv}
      </span>
    </div>
  );
}
