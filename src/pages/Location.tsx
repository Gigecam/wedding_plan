import { motion } from "motion/react";
import { MapPin, Navigation, Clock, Phone } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { formatWeddingDate } from "@/lib/format";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";

export default function Location() {
  useVisitTracker("地址导航");
  const settings = useWeddingStore((s) => s.settings);

  // 地图跳转：优先高德，回退系统地图
  const [lat, lng] = settings.latLng.split(",");
  const amapUrl = `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(
    settings.venue,
  )}`;
  const baiduUrl = `https://api.map.baidu.com/marker?location=${lat},${lng}&title=${encodeURIComponent(
    settings.venue,
  )}&content=${encodeURIComponent(settings.address)}&output=html`;
  const sysUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className="container py-6">
      <Section
        eyebrow="Location"
        title="地址导航"
        subtitle="山海不远 · 愿你来时一路顺风"
      />

      <div className="mx-auto mt-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border border-cream-300/70 bg-cream-50/70 shadow-card backdrop-blur-sm"
        >
          {/* 装饰性地图视觉 */}
          <div className="relative h-48 overflow-hidden bg-sage-200/20 md:h-56">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(168,181,160,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(168,181,160,0.15) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            {/* 河流曲线 */}
            <svg
              className="absolute inset-0 h-full w-full opacity-40"
              viewBox="0 0 400 200"
              preserveAspectRatio="none"
            >
              <path
                d="M0,120 Q100,80 200,110 T400,90"
                stroke="#A8B5A0"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M50,160 Q150,140 250,150 T400,140"
                stroke="#C9A96E"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="4 6"
              />
            </svg>
            {/* 中心标记 */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-3 rounded-full bg-blush-300/40"
                  animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-blush-300 text-cream-50 shadow-card">
                  <MapPin size={20} />
                </div>
                <div className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 rotate-45 bg-blush-300" />
              </div>
            </motion.div>
          </div>

          {/* 地点信息 */}
          <div className="p-6 md:p-8">
            <h3 className="font-display text-2xl font-medium text-ink-900">
              {settings.venue}
            </h3>
            <p className="mt-2 font-serif text-sm leading-relaxed text-ink-700">
              {settings.address}
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-3 text-ink-700">
                <Clock size={15} className="text-gold-400" />
                <span className="font-serif text-sm">
                  {formatWeddingDate(settings.weddingDate)}
                </span>
              </div>
              <div className="flex items-center gap-3 text-ink-700">
                <Phone size={15} className="text-sage-300" />
                <span className="font-serif text-sm">如有疑问请联系新人</span>
              </div>
            </div>

            {/* 导航按钮 */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={amapUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Navigation size={16} />
                高德地图导航
              </a>
              <a
                href={baiduUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                百度地图
              </a>
              <a
                href={sysUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                系统地图
              </a>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center font-display text-xs italic text-gold-400"
        >
          点击导航按钮将跳转至对应地图 App
        </motion.p>
      </div>
    </div>
  );
}
