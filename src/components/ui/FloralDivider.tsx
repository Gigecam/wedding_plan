import { cn } from "@/lib/utils";

// 植物藤蔓装饰分隔线
export default function FloralDivider({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-center gap-3 py-2", className)}>
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-300" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        className="text-gold-300"
        aria-hidden
      >
        <path
          d="M12 2c0 3-2 5-5 5 3 0 5 2 5 5 0-3 2-5 5-5-3 0-5-2-5-5z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M12 12v10M8 18c2-1 4-1 4-1s2 0 4 1"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-300" />
    </div>
  );
}
