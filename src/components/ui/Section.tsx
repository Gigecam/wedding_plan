import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
  children?: React.ReactNode;
}

// 区块标题：英文小标 + 中文大标 + 装饰线
export default function Section({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  children,
}: SectionProps) {
  const isCenter = align === "center";
  return (
    <section className={cn("relative py-10 md:py-14", className)}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(isCenter ? "mx-auto text-center" : "text-left", "max-w-2xl")}
      >
        {eyebrow && (
          <p className="mb-3 font-display text-xs uppercase tracking-widest2 text-gold-400">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl font-medium text-ink-900 md:text-4xl">
          {title}
        </h2>
        {isCenter && <div className="deco-line my-5" />}
        {subtitle && (
          <p className="mt-4 font-serif text-sm leading-relaxed text-ink-700">
            {subtitle}
          </p>
        )}
        {children}
      </motion.div>
    </section>
  );
}
