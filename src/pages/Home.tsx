import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  MapPin,
  Sparkles,
  Calendar,
  ChevronDown,
  Pencil,
  Share2,
  X,
  Check,
  Copy,
  User,
} from "lucide-react";
import { useWeddingStore, resolvePhase } from "@/lib/store";
import { phaseMeta } from "@/lib/phase";
import { formatWeddingDate } from "@/lib/format";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import { useGuestName } from "@/hooks/useGuestName";
import Countdown from "@/components/ui/Countdown";
import FloralDivider from "@/components/ui/FloralDivider";

// 拆解新人姓名用于视觉排版
function useCouple() {
  const settings = useWeddingStore((s) => s.settings);
  return {
    groom: settings.groomName,
    bride: settings.brideName,
    settings,
  };
}

export default function Home() {
  useVisitTracker("婚礼请柬");
  const { groom, bride, settings } = useCouple();
  const phase = resolvePhase(settings);
  const meta = phaseMeta[phase];
  const [opened, setOpened] = useState(false);

  // 个性化请柬：宾客姓名（来自 ?guest= 或本地编辑）
  const { guestName, updateGuestName, buildShareLink } = useGuestName();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [shareLink, setShareLink] = useState("");

  const openEditor = () => {
    setDraft(guestName);
    setEditing(true);
  };
  const saveDraft = () => {
    updateGuestName(draft);
    setEditing(false);
  };
  const copyShareLink = async () => {
    // 专属链接的目标宾客：优先用 input 里的草稿，其次当前请柬姓名
    const target = draft.trim() || guestName;
    if (!target) return;
    const link = buildShareLink(target);
    setShareLink(link);
    let ok = false;
    try {
      await navigator.clipboard.writeText(link);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = link;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    setCopied(ok);
    setTimeout(() => setCopied(false), 2200);
  };

  const [groomSurname, ...groomRest] = groom;
  const [brideSurname, ...brideRest] = bride;
  const date = new Date(settings.weddingDate);

  return (
    <div className="relative">
      {/* 请柬开屏：信封展开动画 */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-cream-100 px-6"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.button
              onClick={() => setOpened(true)}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col items-center"
            >
              {/* 信封 */}
              <div className="relative h-64 w-72 overflow-hidden rounded-2xl border border-gold-300/40 bg-cream-50 shadow-card md:h-72 md:w-80">
                <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-blush-100/60 to-transparent" />
                <div className="relative flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-full border border-gold-300/50 p-3 text-gold-400 shadow-glow"
                  >
                    <Mail size={26} />
                  </motion.div>
                  <p className="font-display text-[10px] uppercase tracking-widest2 text-gold-400">
                    Invitation
                  </p>
                  {guestName && (
                    <p className="font-display text-xs italic text-blush-400">
                      亲爱的 {guestName}
                    </p>
                  )}
                  <p className="font-display text-xl font-medium text-ink-900">
                    {groom} & {bride}
                  </p>
                  <p className="font-serif text-xs text-ink-700">
                    一封写给你的请柬 · 请轻触开启
                  </p>
                </div>
                {/* 信封封口三角 */}
                <div className="absolute inset-x-0 bottom-0 h-0 w-0 mx-auto border-x-[144px] border-t-[64px] border-x-transparent border-t-blush-200/40 md:border-x-[160px] md:border-t-[72px]" />
              </div>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="mt-6 flex flex-col items-center gap-1 text-gold-400"
              >
                <span className="font-display text-xs tracking-widest2">TAP TO OPEN</span>
                <ChevronDown size={18} />
              </motion.div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero 请柬主体 */}
      <section className="relative overflow-hidden">
        {/* 背景光晕 + 装饰 */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gold-300/20 blur-3xl" />
          <div className="absolute -left-20 top-40 h-60 w-60 rounded-full bg-blush-200/30 blur-3xl" />
          <div className="absolute -right-16 top-20 h-72 w-72 rounded-full bg-sage-200/30 blur-3xl" />
        </div>

        <div className="container relative pt-10 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            {/* 阶段标签 */}
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/50 bg-cream-50/70 px-4 py-1.5 font-display text-[10px] uppercase tracking-widest2 text-gold-400 backdrop-blur">
              <Sparkles size={12} />
              {meta.tag} · {meta.label}
            </span>

            {/* 个性化称呼：亲爱的 [宾客] */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <p className="font-display text-base italic text-ink-700 md:text-lg">
                {guestName ? (
                  <>
                    亲爱的 <span className="text-blush-400">{guestName}</span>
                  </>
                ) : (
                  "致 最珍贵的你"
                )}
              </p>
              <button
                onClick={openEditor}
                className="inline-flex items-center gap-1 rounded-full border border-gold-300/50 bg-cream-50/80 px-2.5 py-1 font-display text-[10px] uppercase tracking-widest2 text-gold-400 transition hover:bg-cream-100"
                title="编辑宾客姓名"
              >
                <Pencil size={11} />
                编辑
              </button>
            </div>
            <p className="mt-1.5 font-serif text-xs text-ink-700/70">
              我们诚挚地邀请你出席这场以爱为名的相聚
            </p>

            {/* 新人姓名：放大衬线排版 */}
            <div className="mt-6 flex flex-col items-center gap-3 md:gap-4">
              <div className="flex items-baseline gap-4 md:gap-6">
                <NameBlock surname={groomSurname} rest={groomRest.join("")} />
                <span className="font-display text-2xl italic text-blush-300 md:text-4xl">
                  &
                </span>
                <NameBlock surname={brideSurname} rest={brideRest.join("")} />
              </div>
              <FloralDivider className="mt-2" />
              <p className="font-display text-sm italic text-ink-700 md:text-base">
                {meta.subtitle}
              </p>
            </div>

            {/* 日期地点卡片 */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mx-auto mt-8 max-w-md rounded-3xl border border-cream-300/70 bg-cream-50/70 p-6 shadow-card backdrop-blur-sm"
            >
              <div className="flex items-center justify-center gap-2 text-gold-400">
                <Calendar size={14} />
                <span className="font-display text-[10px] uppercase tracking-widest2">
                  Wedding Date
                </span>
              </div>
              <p className="mt-2 font-num text-lg font-medium text-ink-900 md:text-xl">
                {date.getFullYear()}.{String(date.getMonth() + 1).padStart(2, "0")}.
                {String(date.getDate()).padStart(2, "0")}
              </p>
              <p className="mt-1 font-serif text-sm text-ink-700">
                {formatWeddingDate(settings.weddingDate).split(" ").slice(1).join(" ")}
              </p>
              <div className="my-3 h-px w-full bg-gradient-to-r from-transparent via-cream-300 to-transparent" />
              <div className="flex items-center justify-center gap-2 text-ink-700">
                <MapPin size={14} className="text-sage-300" />
                <span className="font-serif text-sm">{settings.venue}</span>
              </div>
              <p className="mt-1 font-serif text-xs text-ink-700/70">
                {settings.address}
              </p>
            </motion.div>

            {/* 倒计时（前一周 / 请柬期均可展示） */}
            {(phase === "weekBefore" || phase === "invitation") && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="mt-10"
              >
                <p className="mb-4 font-display text-[10px] uppercase tracking-widest2 text-gold-400">
                  Counting Down
                </p>
                <Countdown weddingDate={settings.weddingDate} />
              </motion.div>
            )}

            {/* 当天入口提示 */}
            {phase === "weddingDay" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                <Link to="/seat" className="btn-primary">
                  查询座位
                </Link>
                <Link to="/menu" className="btn-ghost">
                  婚礼菜单
                </Link>
                <Link to="/live" className="btn-ghost">
                  实时照片
                </Link>
              </motion.div>
            )}

            {/* 请柬期入口 */}
            {phase === "invitation" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                <Link to="/rsvp" className="btn-primary">
                  出席登记
                </Link>
                <Link to="/gallery" className="btn-ghost">
                  我们的照片
                </Link>
              </motion.div>
            )}

            {/* 前一周入口 */}
            {phase === "weekBefore" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                <Link to="/schedule" className="btn-primary">
                  流程时间表
                </Link>
                <Link to="/wishes" className="btn-ghost">
                  写下祝福
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* 我们的故事 */}
      <section className="container py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="font-display text-[10px] uppercase tracking-widest2 text-gold-400">
            Our Story
          </p>
          <h2 className="mt-2 font-display text-2xl font-medium text-ink-900 md:text-3xl">
            我们的故事
          </h2>
          <div className="deco-line my-5" />
          <p className="font-serif text-sm leading-loose text-ink-700 md:text-base">
            {settings.story}
          </p>
        </motion.div>
      </section>

      {/* 浮动：定制专属请柬 */}
      <motion.button
        onClick={openEditor}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-30 flex items-center gap-2 rounded-full border border-gold-300/60 bg-cream-50/90 px-4 py-2.5 font-display text-xs tracking-widest2 text-gold-500 shadow-card backdrop-blur transition hover:bg-cream-100 md:bottom-8 md:right-8"
      >
        <Share2 size={14} />
        定制专属请柬
      </motion.button>

      {/* 编辑宾客姓名模态框 */}
      <AnimatePresence>
        {editing && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/30 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditing(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md rounded-3xl border border-gold-300/40 bg-cream-50 p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gold-500">
                  <User size={16} />
                  <span className="font-display text-xs uppercase tracking-widest2">
                    专属请柬
                  </span>
                </div>
                <button
                  onClick={() => setEditing(false)}
                  className="text-ink-700/60 transition hover:text-ink-900"
                >
                  <X size={16} />
                </button>
              </div>

              <h3 className="mt-3 font-display text-xl font-medium text-ink-900">
                为这位宾客定制请柬
              </h3>
              <p className="mt-1 font-serif text-xs leading-relaxed text-ink-700/70">
                填写宾客姓名后保存，或复制专属链接分享给 Ta —— 每位朋友都将收到一份独属自己姓名的请柬。
              </p>

              <label className="mt-5 block font-display text-[10px] uppercase tracking-widest2 text-gold-400">
                Guest Name
              </label>
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveDraft();
                }}
                placeholder="例如：张伟 / Linda"
                className="mt-2 w-full rounded-2xl border border-cream-300 bg-cream-100/50 px-4 py-3 font-serif text-sm text-ink-900 outline-none transition focus:border-gold-300 focus:bg-cream-50"
              />

              <div className="mt-5 flex items-center gap-2">
                <button
                  onClick={saveDraft}
                  className="btn-primary flex flex-1 items-center justify-center gap-1.5"
                >
                  <Check size={14} />
                  保存
                </button>
                <button
                  onClick={copyShareLink}
                  className="btn-ghost flex flex-1 items-center justify-center gap-1.5"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "已复制" : "复制专属链接"}
                </button>
              </div>

              {shareLink && (
                <div className="mt-4">
                  <p className="mb-1.5 font-display text-[10px] uppercase tracking-widest2 text-gold-400">
                    专属链接
                  </p>
                  <div className="flex items-center gap-1.5">
                    <input
                      readOnly
                      value={shareLink}
                      onFocus={(e) => e.currentTarget.select()}
                      onClick={(e) => e.currentTarget.select()}
                      className="w-full rounded-xl border border-cream-300 bg-cream-100/50 px-3 py-2 font-num text-[11px] text-ink-700 outline-none focus:border-gold-300"
                    />
                    <button
                      onClick={() => {
                        setShareLink("");
                        setCopied(false);
                      }}
                      className="rounded-xl bg-cream-200 p-2 text-ink-700 transition hover:bg-cream-300"
                      title="收起"
                    >
                      <X size={13} />
                    </button>
                  </div>
                  <p className="mt-1.5 font-serif text-[10px] leading-relaxed text-ink-700/60">
                    · 点击上方链接可全选复制；手机端长按亦可选中复制
                    <br />· 若手机打开后未显示宾客姓名，请检查此链接是否以
                    http://localhost 或内网 IP 开头（手机无法访问电脑本机地址）
                  </p>
                </div>
              )}

              {guestName && !shareLink && (
                <p className="mt-4 text-center font-serif text-[11px] text-ink-700/60">
                  当前请柬专属：
                  <span className="text-blush-400">{guestName}</span>
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// 新人姓名排版：姓 + 名 分层
function NameBlock({ surname, rest }: { surname: string; rest: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display text-4xl font-medium text-gold-400 md:text-6xl">
        {surname}
      </span>
      <span className="font-display text-2xl font-light text-ink-900 md:text-4xl">
        {rest}
      </span>
    </div>
  );
}
