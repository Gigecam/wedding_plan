import { useState } from "react";
import { motion } from "motion/react";
import type { Photo } from "@/lib/types";
import { cn } from "@/lib/utils";
import Lightbox from "./Lightbox";

interface MasonryProps {
  photos: Photo[];
  className?: string;
}

// 简易 CSS columns 瀑布流 + 灯箱
export default function Masonry({ photos, className }: MasonryProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div
        className={cn(
          "columns-2 gap-3 [column-fill:_balance] md:columns-3 lg:columns-4",
          className,
        )}
      >
        {photos.map((p, i) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 8) * 0.05 }}
            onClick={() => setActive(i)}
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
        ))}
      </div>
      <Lightbox
        photos={photos}
        index={active}
        onClose={() => setActive(null)}
        onNavigate={setActive}
      />
    </>
  );
}
