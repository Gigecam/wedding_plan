import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircleHeart, Send, Lock } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";

export default function Whisper() {
  useVisitTracker("悄悄话");
  const addWhisper = useWeddingStore((s) => s.addWhisper);
  const settings = useWeddingStore((s) => s.settings);

  const [content, setContent] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    addWhisper(content.trim());
    setContent("");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="container py-6">
      <Section
        eyebrow="Whisper"
        title="悄悄话"
        subtitle="匿名留给新人的话 · 仅他们可见"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto mt-6 max-w-md"
      >
        {/* 背景光晕 */}
        <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blush-200/20 via-transparent to-sage-200/20 blur-2xl" />

        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-3xl border border-cream-300/70 bg-cream-50/80 p-6 shadow-card backdrop-blur md:p-8"
        >
          {/* 装饰信封图样 */}
          <div className="absolute right-4 top-4 text-blush-200/40">
            <MessageCircleHeart size={80} />
          </div>

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-ink-900/5 px-3 py-1">
              <Lock size={11} className="text-ink-700" />
              <span className="font-display text-[10px] uppercase tracking-widest2 text-ink-700">
                Anonymous
              </span>
            </div>

            <h3 className="font-display text-xl font-medium text-ink-900">
              想对新人说点什么？
            </h3>
            <p className="mt-2 font-serif text-xs leading-relaxed text-ink-700/80">
              可以是祝福、告白、玩笑，或一句来不及当面说的话。
              你的身份不会被记录。
            </p>

            <textarea
              className="input-base mt-5 min-h-[120px] resize-none"
              placeholder="在这里写下你的悄悄话…"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              maxLength={200}
            />
            <div className="mt-1 text-right">
              <span className="font-num text-[10px] text-ink-700/50">
                {content.length}/200
              </span>
            </div>

            <button
              type="submit"
              className="btn-primary mt-4 w-full"
              disabled={!content.trim()}
            >
              <Send size={15} />
              匿名送出
            </button>
          </div>

          {/* 发送成功提示 */}
          <AnimatePresence>
            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute inset-x-0 bottom-0 rounded-b-3xl bg-ink-900/95 py-3 text-center backdrop-blur"
              >
                <p className="font-display text-sm text-cream-100">
                  已悄悄送达 · 感谢你的心意
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <p className="mt-6 text-center font-display text-xs italic text-gold-400">
          — 仅 {settings.coupleNames} 可在后台查看这些悄悄话
        </p>
      </motion.div>
    </div>
  );
}
