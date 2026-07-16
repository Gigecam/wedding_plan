import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Home, Images, CalendarDays, Shirt, MapPin, Heart, Armchair, UtensilsCrossed, Camera, MessageCircleHeart, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useWeddingStore, resolvePhase } from "@/lib/store";
import { phaseMeta } from "@/lib/phase";
import Countdown from "@/components/ui/Countdown";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  phases: ("invitation" | "weekBefore" | "weddingDay")[];
}

const navItems: NavItem[] = [
  { to: "/", label: "请柬", icon: Home, phases: ["invitation", "weekBefore", "weddingDay"] },
  { to: "/gallery", label: "照片墙", icon: Images, phases: ["invitation", "weekBefore", "weddingDay"] },
  { to: "/rsvp", label: "出席登记", icon: Sparkles, phases: ["invitation", "weekBefore"] },
  { to: "/schedule", label: "流程", icon: CalendarDays, phases: ["weekBefore", "weddingDay"] },
  { to: "/dresscode", label: "着装", icon: Shirt, phases: ["weekBefore"] },
  { to: "/location", label: "导航", icon: MapPin, phases: ["weekBefore", "weddingDay"] },
  { to: "/wishes", label: "祝福", icon: Heart, phases: ["weekBefore", "weddingDay"] },
  { to: "/seat", label: "座位", icon: Armchair, phases: ["weddingDay"] },
  { to: "/menu", label: "菜单", icon: UtensilsCrossed, phases: ["weddingDay"] },
  { to: "/live", label: "实时", icon: Camera, phases: ["weddingDay"] },
  { to: "/whisper", label: "悄悄话", icon: MessageCircleHeart, phases: ["weddingDay"] },
];

export default function GuestLayout() {
  const settings = useWeddingStore((s) => s.settings);
  const phase = resolvePhase(settings);
  const meta = phaseMeta[phase];
  const location = useLocation();

  const visible = navItems.filter((n) => n.phases.includes(phase));

  return (
    <div className="flex min-h-screen flex-col">
      {/* 顶部品牌栏 */}
      <header className="sticky top-0 z-30 border-b border-cream-300/60 bg-cream-100/70 backdrop-blur-md">
        <div className="container flex items-center justify-between py-3">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-lg font-medium tracking-wide text-ink-900 md:text-xl">
              {settings.coupleNames}
            </span>
            <span className="hidden font-display text-xs italic text-gold-400 sm:inline">
              · Wedding
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-gold-300/50 px-3 py-1 font-display text-[10px] uppercase tracking-widest2 text-gold-400 sm:inline">
              {meta.tag}
            </span>
            <Link
              to="/admin"
              className="font-display text-xs text-ink-700 transition hover:text-gold-400"
            >
              管理
            </Link>
          </div>
        </div>
      </header>

      {/* 主体 */}
      <main className="flex-1 pb-28 md:pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 页脚 */}
      <footer className="border-t border-cream-300/60 py-6 text-center">
        <p className="font-display text-xs tracking-widest2 text-ink-700">
          WITH LOVE · {settings.coupleNames}
        </p>
        <p className="mt-1 font-display text-[10px] italic text-gold-400">
          {meta.subtitle}
        </p>
      </footer>

      {/* 倒计时浮窗（前一周 + 当天隐藏） */}
      <AnimatePresence>
        {phase === "weekBefore" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 z-20 -translate-x-1/2 md:bottom-6"
          >
            <div className="flex items-center gap-3 rounded-full border border-blush-200 bg-cream-50/90 px-4 py-2 shadow-soft backdrop-blur">
              <span className="font-display text-[10px] uppercase tracking-widest2 text-gold-400">
                Countdown
              </span>
              <Countdown weddingDate={settings.weddingDate} compact />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 移动端底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-cream-300/70 bg-cream-100/90 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-1 overflow-x-auto px-2 py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {visible.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex min-w-[56px] flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition",
                  isActive
                    ? "bg-ink-900 text-cream-100"
                    : "text-ink-700 hover:bg-cream-200",
                )
              }
            >
              <item.icon size={18} />
              <span className="font-display text-[10px]">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* 桌面端胶囊导航 */}
      <nav className="fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 md:block">
        <div className="flex items-center gap-1 rounded-full border border-cream-300/70 bg-cream-50/80 p-1.5 shadow-card backdrop-blur-md">
          {visible.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-2 transition",
                  isActive
                    ? "bg-ink-900 text-cream-100 shadow-soft"
                    : "text-ink-700 hover:bg-cream-200",
                )
              }
            >
              <item.icon size={16} />
              <span className="font-display text-xs">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
