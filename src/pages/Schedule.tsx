import { motion } from "motion/react";
import { Clock, MapPin } from "lucide-react";
import { useWeddingStore, resolvePhase } from "@/lib/store";
import { seedScheduleDay } from "@/lib/seed";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";

export default function Schedule() {
  useVisitTracker("流程时间表");
  const settings = useWeddingStore((s) => s.settings);
  const schedule = useWeddingStore((s) => s.schedule);
  const phase = resolvePhase(settings);

  // 当天使用精简流程
  const items = phase === "weddingDay" ? seedScheduleDay : schedule;

  // 当天高亮当前环节
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const activeIdx = items.findIndex((it) => {
    const [h, m] = it.time.split(":").map(Number);
    return h * 60 + m >= currentMinutes;
  });

  return (
    <div className="container py-6">
      <Section
        eyebrow={phase === "weddingDay" ? "Today's Flow" : "Schedule"}
        title={phase === "weddingDay" ? "当日流程" : "流程时间表"}
        subtitle="愿每一刻都被温柔以待"
      />

      <div className="mx-auto mt-8 max-w-2xl">
        <div className="relative">
          {/* 时间轴竖线 */}
          <div className="absolute left-[22px] top-2 h-full w-px bg-gradient-to-b from-gold-300 via-cream-300 to-transparent md:left-[26px]" />

          <div className="space-y-4">
            {items.map((item, i) => {
              const isActive = phase === "weddingDay" && i === activeIdx;
              const isPast =
                phase === "weddingDay" && activeIdx !== -1 && i < activeIdx;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className={`relative flex gap-4 rounded-2xl border p-4 transition md:gap-6 md:p-5 ${
                    isActive
                      ? "border-gold-300 bg-gold-300/10 shadow-soft"
                      : "border-cream-300/60 bg-cream-50/60"
                  } ${isPast ? "opacity-50" : ""}`}
                >
                  {/* 节点圆 */}
                  <div
                    className={`relative z-10 mt-0.5 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border md:h-14 md:w-14 ${
                      isActive
                        ? "border-gold-300 bg-gold-300 text-cream-50 shadow-glow"
                        : "border-cream-300 bg-cream-50 text-gold-400"
                    }`}
                  >
                    <span className="font-num text-xs font-medium md:text-sm">
                      {item.time}
                    </span>
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-lg font-medium text-ink-900">
                        {item.title}
                      </h3>
                      {isActive && (
                        <span className="rounded-full bg-blush-300/30 px-2 py-0.5 font-display text-[10px] uppercase tracking-widest2 text-blush-400">
                          Now
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-ink-700">
                      <MapPin size={13} className="text-sage-300" />
                      <span className="font-serif text-sm">{item.location}</span>
                    </div>
                    {item.note && (
                      <p className="mt-1.5 flex items-center gap-1.5 font-serif text-xs text-ink-700/70">
                        <Clock size={12} className="text-gold-300" />
                        {item.note}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
