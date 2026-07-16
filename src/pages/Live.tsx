import { useState } from "react";
import { motion } from "motion/react";
import { Camera, Upload, Sparkles } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";
import Masonry from "@/components/ui/Masonry";

const samplePrompts = [
  { caption: "今日花艺", prompt: "wedding floral arrangement of blush peonies and sage eucalyptus on a round table, candlelit, warm", size: "landscape_4_3" as const },
  { caption: "迎宾签到", prompt: "wedding welcome sign in table with guest book and blush flowers, cream linen, soft light", size: "portrait_4_3" as const },
  { caption: "仪式现场", prompt: "wedding ceremony aisle with blush petals and sage greenery, golden hour, romantic", size: "landscape_16_9" as const },
  { caption: "新人入场", prompt: "bride and groom walking down the aisle hand in hand, guests standing, film grain", size: "landscape_4_3" as const },
  { caption: "幸福瞬间", prompt: "wedding couple laughing under a shower of blush petals, candid, dreamy", size: "portrait_4_3" as const },
  { caption: "甜蜜细节", prompt: "wedding cake three tiers with gold leaf and fresh blush flowers, marble table", size: "square" as const },
];

const img = (prompt: string, size: string) =>
  `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt,
  )}&image_size=${size}`;

export default function Live() {
  useVisitTracker("实时照片");
  const photos = useWeddingStore((s) => s.photos);
  const addPhoto = useWeddingStore((s) => s.addPhoto);
  const [uploading, setUploading] = useState(false);

  // 模拟上传：随机取一条示例 prompt 生成
  const handleSimulateUpload = () => {
    setUploading(true);
    const sample = samplePrompts[Math.floor(Math.random() * samplePrompts.length)];
    setTimeout(() => {
      addPhoto(img(sample.prompt, sample.size), sample.caption);
      setUploading(false);
    }, 800);
  };

  // 实时照片倒序（最新在前）
  const livePhotos = [...photos].reverse();

  return (
    <div className="container py-6">
      <Section
        eyebrow="Live Photos"
        title="实时照片"
        subtitle="婚礼此刻 · 与未到场的朋友共享"
      />

      {/* 上传区 */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-6 max-w-2xl"
      >
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-gold-300/50 bg-cream-50/50 p-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blush-200/30 text-blush-400">
              <Camera size={22} />
            </div>
            <div>
              <p className="font-display text-base font-medium text-ink-900">
                上传你拍到的瞬间
              </p>
              <p className="font-serif text-xs text-ink-700/70">
                让新人看到宾客视角的婚礼
              </p>
            </div>
          </div>
          <button
            onClick={handleSimulateUpload}
            disabled={uploading}
            className="btn-primary"
          >
            <Upload size={15} className={uploading ? "animate-bounce" : ""} />
            {uploading ? "上传中…" : "上传照片"}
          </button>
        </div>
      </motion.div>

      {/* 实时照片流 */}
      <div className="mt-10">
        <div className="mb-4 flex items-center justify-center gap-2">
          <motion.span
            className="h-2 w-2 rounded-full bg-blush-400"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="font-display text-xs uppercase tracking-widest2 text-blush-400">
            Live · {livePhotos.length} 张
          </span>
        </div>
        {livePhotos.length > 0 ? (
          <Masonry photos={livePhotos} />
        ) : (
          <div className="py-16 text-center">
            <Sparkles size={32} className="mx-auto text-gold-300" />
            <p className="mt-3 font-display text-sm text-ink-700">
              还没有照片，快来上传第一张吧
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
