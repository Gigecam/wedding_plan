import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import MasonryTimeline from "@/components/ui/MasonryTimeline";
import Section from "@/components/ui/Section";

export default function Gallery() {
  useVisitTracker("照片墙");
  const photos = useWeddingStore((s) => s.photos);

  return (
    <div className="container py-6">
      <Section
        eyebrow="Photo Wall"
        title="我们的瞬间"
        subtitle="那些被光记住的日子，是走向你的每一步。"
      />
      <MasonryTimeline photos={photos} />
    </div>
  );
}
