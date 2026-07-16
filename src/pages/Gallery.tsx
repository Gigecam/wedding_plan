import { useMemo } from "react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Masonry from "@/components/ui/Masonry";
import Section from "@/components/ui/Section";

export default function Gallery() {
  useVisitTracker("照片墙");
  const photos = useWeddingStore((s) => s.photos);

  // 无限滚动：将照片重复以模拟无限瀑布流
  const infinite = useMemo(
    () => [...photos, ...photos.map((p) => ({ ...p, id: p.id + "_2" }))],
    [photos],
  );

  return (
    <div className="container py-6">
      <Section
        eyebrow="Photo Wall"
        title="我们的瞬间"
        subtitle="那些被光记住的日子，是走向你的每一步。"
      />
      <Masonry photos={infinite} />
    </div>
  );
}
