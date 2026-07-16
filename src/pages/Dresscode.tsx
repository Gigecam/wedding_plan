import { motion } from "motion/react";
import { Shirt, Palette, Sparkles } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";

const palette = [
  { name: "奶油白", hex: "#FAF6F0", note: "底色" },
  { name: "雾粉", hex: "#E8C4B8", note: "推荐" },
  { name: "鼠尾草绿", hex: "#A8B5A0", note: "推荐" },
  { name: "暖金", hex: "#C9A96E", note: "点缀" },
  { name: "大地棕", hex: "#8B7355", note: "中性" },
];

const tips = [
  { icon: Sparkles, title: "推荐色系", desc: "大地色、雾粉、鼠尾草绿、暖金，呼应婚礼的自然质感。" },
  { icon: Shirt, title: "男士着装", desc: "商务休闲西装，米色 / 灰绿 / 驼色为佳，无需打领带。" },
  { icon: Palette, title: "女士着装", desc: "连衣裙或套装均可，避开纯白与正红——把这两色留给新娘。" },
];

export default function Dresscode() {
  useVisitTracker("Dresscode");
  const settings = useWeddingStore((s) => s.settings);

  return (
    <div className="container py-6">
      <Section
        eyebrow="Dress Code"
        title="着装指南"
        subtitle="与我们一起，融入这场秋日的色彩"
      />

      {/* 色系卡 */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-8 max-w-3xl"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
          {palette.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="h-16 w-16 rounded-full border border-cream-300 shadow-soft md:h-20 md:w-20"
                style={{ backgroundColor: c.hex }}
              />
              <span className="font-display text-xs font-medium text-ink-900">
                {c.name}
              </span>
              <span className="font-display text-[10px] uppercase tracking-widest2 text-gold-400">
                {c.note}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 着装建议 */}
      <div className="mx-auto mt-12 grid max-w-3xl gap-4 md:grid-cols-3">
        {tips.map((tip, i) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="rounded-3xl border border-cream-300/70 bg-cream-50/70 p-6 text-center shadow-card backdrop-blur-sm"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage-200/30 text-sage-400">
              <tip.icon size={22} />
            </div>
            <h3 className="font-display text-base font-medium text-ink-900">
              {tip.title}
            </h3>
            <p className="mt-2 font-serif text-xs leading-relaxed text-ink-700">
              {tip.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* 个性化提示 */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-8 max-w-2xl rounded-3xl border border-gold-300/40 bg-gold-300/5 p-6 text-center"
      >
        <p className="font-display text-sm italic text-ink-700">
          {settings.dresscode}
        </p>
      </motion.div>
    </div>
  );
}
