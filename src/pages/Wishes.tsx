import { useState } from "react";
import { motion } from "motion/react";
import { Heart, Send, ThumbsUp } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import { formatRelativeTime } from "@/lib/format";
import Section from "@/components/ui/Section";

const avatars = ["🌿", "🌸", "🕊️", "🦌", "🐻", "🎩", "🍄", "🪶"];

export default function Wishes() {
  useVisitTracker("祝福留言板");
  const wishes = useWeddingStore((s) => s.wishes);
  const addWish = useWeddingStore((s) => s.addWish);
  const likeWish = useWeddingStore((s) => s.likeWish);
  const settings = useWeddingStore((s) => s.settings);

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(avatars[0]);
  const [content, setContent] = useState("");
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    addWish(name.trim(), avatar, content.trim());
    setName("");
    setContent("");
  };

  const handleLike = (id: string) => {
    if (liked.has(id)) return;
    likeWish(id);
    setLiked((prev) => new Set(prev).add(id));
  };

  return (
    <div className="container py-6">
      <Section
        eyebrow="Wishes"
        title="祝福留言板"
        subtitle={`写下你的祝福 · 让爱在此汇聚 · 共 ${wishes.length} 条`}
      />

      {/* 留言输入 */}
      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={handleSubmit}
        className="mx-auto mt-6 max-w-2xl rounded-3xl border border-cream-300/70 bg-cream-50/70 p-5 shadow-card backdrop-blur-sm md:p-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex flex-wrap gap-1.5">
            {avatars.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAvatar(a)}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-lg transition ${
                  avatar === a
                    ? "bg-blush-200/40 ring-2 ring-blush-300"
                    : "bg-cream-200/60 hover:bg-cream-200"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
        <input
          className="input-base mt-3"
          placeholder="你的名字（可选）"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          className="input-base mt-3 min-h-[88px] resize-none"
          placeholder="写下对他们的祝福…"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            className="btn-primary"
            disabled={!content.trim()}
          >
            <Send size={15} />
            送出祝福
          </button>
        </div>
      </motion.form>

      {/* 留言瀑布 */}
      <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-2 lg:grid-cols-3">
        {wishes.map((w, i) => (
          <motion.div
            key={w.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
            className="relative rounded-3xl border border-cream-300/70 bg-cream-50/70 p-5 shadow-card backdrop-blur-sm transition hover:shadow-soft"
            style={{ transform: `rotate(${(i % 3) - 1}deg)` }}
          >
            {/* 装饰角 */}
            <div className="absolute -top-2 left-6 h-4 w-8 rounded-b-lg bg-blush-200/60" />
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-200/30 text-xl">
                {w.avatar}
              </div>
              <div>
                <p className="font-display text-sm font-medium text-ink-900">
                  {w.name}
                </p>
                <p className="font-display text-[10px] text-ink-700/60">
                  {formatRelativeTime(w.createdAt)}
                </p>
              </div>
            </div>
            <p className="mt-3 font-serif text-sm leading-relaxed text-ink-700">
              {w.content}
            </p>
            <button
              onClick={() => handleLike(w.id)}
              className={`mt-4 flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs transition ${
                liked.has(w.id)
                  ? "bg-blush-300/20 text-blush-400"
                  : "text-ink-700 hover:bg-cream-200"
              }`}
            >
              <ThumbsUp size={13} className={liked.has(w.id) ? "fill-blush-300" : ""} />
              {w.likes}
            </button>
          </motion.div>
        ))}
      </div>

      <p className="mt-10 text-center font-display text-xs italic text-gold-400">
        — {settings.coupleNames} 感谢每一份心意
      </p>
    </div>
  );
}
