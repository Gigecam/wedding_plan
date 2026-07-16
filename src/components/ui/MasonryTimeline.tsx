import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { Photo } from "@/lib/types";
import { cn } from "@/lib/utils";
import Lightbox from "./Lightbox";

interface MasonryTimelineProps {
  photos: Photo[];
  className?: string;
}

// 时间线分组：按 createdAt 的"年-月"聚合，组内按时间升序，组间按时间降序（最新在前）
function groupByTimeline(photos: Photo[]) {
  const groups = new Map<string, Photo[]>();
  for (const p of photos) {
    const d = new Date(p.createdAt);
    if (isNaN(d.getTime())) continue;
    const key = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}`;
    const arr = groups.get(key) ?? [];
    arr.push(p);
    groups.set(key, arr);
  }
  // 组内升序
  for (const arr of groups.values()) {
    arr.sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }
  // 组间降序（最新月份在前）
  return Array.from(groups.entries()).sort((a, b) =>
    b[0].localeCompare(a[0]),
  );
}

// 中文月份展示
function formatMonthLabel(key: string) {
  const [y, m] = key.split(".");
  return `${y} · ${m} 月`;
}

export default function MasonryTimeline({
  photos,
  className,
}: MasonryTimelineProps) {
  // 所有照片扁平列表，供 Lightbox 全局导航使用
  const flat = useMemo(() => photos, [photos]);
  const [active, setActive] = useState<number | null>(null);

  const groups = useMemo(() => groupByTimeline(photos), [photos]);

  // 计算每张照片在扁平列表中的全局索引
  const globalIndex = useMemo(() => {
    const map = new Map<string, number>();
    flat.forEach((p, i) => map.set(p.id, i));
    return map;
  }, [flat]);

  return (
    <>
      <div className={cn("space-y-10 md:space-y-14", className)}>
        {groups.map(([key, items], gi) => (
          <section key={key}>
            {/* 时间线节点 */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300/60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-gold-400" />
              </span>
              <span className="font-display text-sm font-medium tracking-widest2 text-gold-500 md:text-base">
                {formatMonthLabel(key)}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-gold-300/40 to-transparent" />
              <span className="font-num text-xs text-ink-700/60">
                {items.length} 张
              </span>
            </motion.div>

            {/* 瀑布流：每组用 key 隔离，避免跨组列填充错位 */}
            <div className="columns-2 gap-3 [column-fill:_balance] md:columns-3 lg:columns-4">
              {items.map((p, i) => {
                const idx = globalIndex.get(p.id) ?? 0;
                return (
                  <motion.button
                    key={p.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.5,
                      delay: (i % 6) * 0.05 + gi * 0.04,
                    }}
                    onClick={() => setActive(idx)}
                    className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl"
                  >
                    <img
                      src={p.url}
                      alt={p.caption}
                      loading="lazy"
                      className="w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <p className="pointer-events-none absolute bottom-3 left-3 right-3 translate-y-2 font-display text-sm italic text-cream-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {p.caption}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </section>
        ))}

        {photos.length === 0 && (
          <div className="rounded-3xl border border-dashed border-cream-300 bg-cream-50/60 px-6 py-16 text-center">
            <p className="font-display text-sm text-ink-700/70">
              还没有照片
            </p>
          </div>
        )}
      </div>

      <Lightbox
        photos={flat}
        index={active}
        onClose={() => setActive(null)}
        onNavigate={setActive}
      />
    </>
  );
}
