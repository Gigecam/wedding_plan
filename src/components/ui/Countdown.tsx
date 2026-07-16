import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { timeLeft } from "@/lib/phase";
import { cn } from "@/lib/utils";

interface CountdownProps {
  weddingDate: string;
  className?: string;
  compact?: boolean;
}

// 倒计时翻牌
function FlipUnit({ value, label }: { value: number; label: string }) {
  const [display, setDisplay] = useState(value);
  const [flipping, setFlipping] = useState(false);
  useEffect(() => {
    if (value !== display) {
      setFlipping(true);
      const t = setTimeout(() => {
        setDisplay(value);
        setFlipping(false);
      }, 220);
      return () => clearTimeout(t);
    }
  }, [value, display]);
  return (
    <div className="flex flex-col items-center">
      <div className="flip-3d">
        <motion.div
          animate={flipping ? { rotateX: -90 } : { rotateX: 0 }}
          transition={{ duration: 0.22, ease: "easeIn" }}
          className={cn(
            "flex h-16 w-14 items-center justify-center rounded-2xl border border-blush-200 bg-cream-50 shadow-soft md:h-20 md:w-20",
          )}
        >
          <span className="font-num text-3xl font-medium text-ink-900 md:text-5xl">
            {String(display).padStart(2, "0")}
          </span>
        </motion.div>
      </div>
      <span className="mt-2 font-display text-[10px] uppercase tracking-widest2 text-ink-700 md:text-xs">
        {label}
      </span>
    </div>
  );
}

export default function Countdown({
  weddingDate,
  className,
  compact = false,
}: CountdownProps) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = timeLeft(weddingDate, now);

  if (compact) {
    return (
      <div className={cn("font-num text-sm text-ink-700", className)}>
        {left.passed ? (
          <span>婚礼进行中</span>
        ) : (
          <span>
            {left.days}天 {left.hours}时 {left.minutes}分 {left.seconds}秒
          </span>
        )}
      </div>
    );
  }

  if (left.passed) {
    return (
      <div className={cn("text-center font-display text-lg text-ink-700", className)}>
        感谢您的见证
      </div>
    );
  }

  return (
    <div className={cn("flex items-end justify-center gap-3 md:gap-5", className)}>
      <FlipUnit value={left.days} label="Days 天" />
      <span className="pb-6 font-num text-2xl text-gold-300 md:pb-8 md:text-3xl">:</span>
      <FlipUnit value={left.hours} label="Hours 时" />
      <span className="pb-6 font-num text-2xl text-gold-300 md:pb-8 md:text-3xl">:</span>
      <FlipUnit value={left.minutes} label="Min 分" />
      <span className="pb-6 font-num text-2xl text-gold-300 md:pb-8 md:text-3xl">:</span>
      <FlipUnit value={left.seconds} label="Sec 秒" />
    </div>
  );
}
