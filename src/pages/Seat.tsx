import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Armchair, Users } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";

export default function Seat() {
  useVisitTracker("座位查询");
  const guests = useWeddingStore((s) => s.guests);
  const tables = useWeddingStore((s) => s.tables);
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim();
    return guests.filter(
      (g) => g.name.includes(q) || g.phone.includes(q),
    );
  }, [query, guests]);

  const tableName = (tableId: string | null) =>
    tableId ? tables.find((t) => t.id === tableId)?.name ?? "未安排" : "未安排";

  const tablemates = (tableId: string | null, selfId: string) =>
    tableId
      ? guests.filter((g) => g.tableId === tableId && g.id !== selfId)
      : [];

  return (
    <div className="container py-6">
      <Section
        eyebrow="Seat Query"
        title="座位查询"
        subtitle="输入姓名，找到你的专属席位"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-6 max-w-lg"
      >
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-700/40"
            />
            <input
              className="input-base pl-11"
              placeholder="请输入姓名"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearched(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && setSearched(true)}
            />
          </div>
          <button
            onClick={() => setSearched(true)}
            className="btn-primary"
            disabled={!query.trim()}
          >
            查询
          </button>
        </div>
      </motion.div>

      {/* 查询结果 */}
      <div className="mx-auto mt-8 max-w-lg space-y-4">
        <AnimatePresence mode="wait">
          {searched && results.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-cream-300/70 bg-cream-50/60 p-8 text-center"
            >
              <p className="font-display text-sm text-ink-700">
                未找到对应宾客，可能尚未安排座位，请到签到处咨询。
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {results.map((g, i) => (
          <motion.div
            key={g.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="overflow-hidden rounded-3xl border border-cream-300/70 bg-cream-50/70 shadow-card backdrop-blur-sm"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-blush-100/50 to-transparent p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-900 font-display text-lg text-cream-100">
                  {g.name.charAt(0)}
                </div>
                <div>
                  <p className="font-display text-lg font-medium text-ink-900">
                    {g.name}
                  </p>
                  <p className="font-display text-xs text-ink-700/70">
                    共 {g.attendees} 人 · {g.group}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-display text-[10px] uppercase tracking-widest2 text-gold-400">
                  Table
                </span>
                <p className="font-num text-xl font-medium text-ink-900">
                  {tableName(g.tableId)}
                </p>
              </div>
            </div>
            {g.tableId && (
              <div className="border-t border-cream-300/60 p-5">
                <div className="mb-3 flex items-center gap-2 text-ink-700">
                  <Users size={14} className="text-sage-300" />
                  <span className="font-display text-xs tracking-widest2">
                    同桌宾客
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tablemates(g.tableId, g.id).map((m) => (
                    <span
                      key={m.id}
                      className="flex items-center gap-1.5 rounded-full bg-sage-200/20 px-3 py-1.5 font-display text-xs text-ink-700"
                    >
                      <Armchair size={12} className="text-sage-300" />
                      {m.name}
                    </span>
                  ))}
                  {tablemates(g.tableId, g.id).length === 0 && (
                    <span className="font-serif text-xs text-ink-700/60">
                      暂无其他同桌宾客信息
                    </span>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
