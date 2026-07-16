import { motion } from "motion/react";
import { UtensilsCrossed } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";

const categoryEmoji: Record<string, string> = {
  凉菜: "🥗",
  热菜: "🍲",
  主食: "🍜",
  甜点: "🍰",
};

export default function Menu() {
  useVisitTracker("婚礼菜单");
  const menu = useWeddingStore((s) => s.menu);
  const settings = useWeddingStore((s) => s.settings);

  const categories = [...new Set(menu.map((m) => m.category))];

  return (
    <div className="container py-6">
      <Section
        eyebrow="Wedding Menu"
        title="婚礼菜单"
        subtitle={`共贺佳期 · ${settings.venue}`}
      />

      <div className="mx-auto mt-8 max-w-2xl space-y-8">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: ci * 0.1 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="text-2xl">{categoryEmoji[cat] ?? "🍽️"}</span>
              <h3 className="font-display text-xl font-medium text-ink-900">
                {cat}
              </h3>
              <div className="h-px flex-1 bg-gradient-to-r from-cream-300 to-transparent" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {menu
                .filter((m) => m.category === cat)
                .map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="group flex items-start gap-3 rounded-2xl border border-cream-300/60 bg-cream-50/60 p-4 transition hover:border-gold-300/50 hover:bg-cream-50"
                  >
                    <UtensilsCrossed
                      size={16}
                      className="mt-0.5 text-gold-300 transition group-hover:text-gold-400"
                    />
                    <div>
                      <p className="font-display text-sm font-medium text-ink-900">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-serif text-xs text-ink-700/70">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 text-center font-display text-xs italic text-gold-400"
      >
        慢食慢饮 · 愿你尽兴而归
      </motion.p>
    </div>
  );
}
