import { useState } from "react";
import { motion } from "motion/react";
import { Save, Check, RotateCcw, Eye, EyeOff } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import type { Phase } from "@/lib/types";

export default function Settings() {
  const settings = useWeddingStore((s) => s.settings);
  const updateSettings = useWeddingStore((s) => s.updateSettings);
  const resetAll = useWeddingStore((s) => s.resetAll);

  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = () => {
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    resetAll();
    setForm(useWeddingStore.getState().settings);
    setConfirmReset(false);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <header className="mb-6">
        <h1 className="font-display text-2xl font-medium text-ink-900 md:text-3xl">
          网站设置
        </h1>
        <p className="mt-1 font-serif text-sm text-ink-700">
          修改后将实时生效 · 数据保存在本地浏览器
        </p>
      </header>

      <div className="space-y-5">
        {/* 新人信息 */}
        <SettingCard title="新人信息">
          <div className="grid grid-cols-2 gap-3">
            <Field label="新郎姓名">
              <input className="input-base py-2 text-sm" value={form.groomName} onChange={(e) => setForm({ ...form, groomName: e.target.value, coupleNames: `${e.target.value} · ${form.brideName}` })} />
            </Field>
            <Field label="新娘姓名">
              <input className="input-base py-2 text-sm" value={form.brideName} onChange={(e) => setForm({ ...form, brideName: e.target.value, coupleNames: `${form.groomName} · ${e.target.value}` })} />
            </Field>
          </div>
          <Field label="我们的故事">
            <textarea className="input-base min-h-[80px] resize-none py-2 text-sm" value={form.story} onChange={(e) => setForm({ ...form, story: e.target.value })} />
          </Field>
        </SettingCard>

        {/* 婚礼信息 */}
        <SettingCard title="婚礼信息">
          <div className="grid grid-cols-2 gap-3">
            <Field label="婚礼日期时间">
              <input
                type="datetime-local"
                className="input-base py-2 text-sm"
                value={toLocalInput(form.weddingDate)}
                onChange={(e) => setForm({ ...form, weddingDate: fromLocalInput(e.target.value) })}
              />
            </Field>
            <Field label="地点坐标 (lat,lng)">
              <input className="input-base py-2 text-sm" value={form.latLng} onChange={(e) => setForm({ ...form, latLng: e.target.value })} />
            </Field>
          </div>
          <Field label="场地名称">
            <input className="input-base py-2 text-sm" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
          </Field>
          <Field label="详细地址">
            <input className="input-base py-2 text-sm" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </Field>
          <Field label="Dresscode 着装提示">
            <textarea className="input-base min-h-[70px] resize-none py-2 text-sm" value={form.dresscode} onChange={(e) => setForm({ ...form, dresscode: e.target.value })} />
          </Field>
        </SettingCard>

        {/* 阶段与安全 */}
        <SettingCard title="阶段控制与安全">
          <Field label="当前展示阶段">
            <div className="grid grid-cols-4 gap-2">
              {([
                ["auto", "自动"],
                ["invitation", "请柬期"],
                ["weekBefore", "前一周"],
                ["weddingDay", "当天"],
              ] as const).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setForm({ ...form, phaseOverride: val })}
                  className={`rounded-2xl border px-2 py-2 font-display text-xs transition ${
                    form.phaseOverride === val
                      ? "border-gold-300 bg-gold-300/10 text-ink-900"
                      : "border-cream-300 bg-cream-50/60 text-ink-700 hover:border-gold-300/50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-2 font-serif text-[10px] text-ink-700/60">
              选择「自动」将依据婚礼日期自动切换；其他选项可强制预览对应阶段。
            </p>
          </Field>

          <Field label="管理密码">
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                className="input-base py-2 pr-11 text-sm"
                value={form.adminPassword}
                onChange={(e) => setForm({ ...form, adminPassword: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-700/50 transition hover:text-gold-400"
              >
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </Field>
        </SettingCard>

        {/* 操作按钮 */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cream-300/60 bg-cream-50/60 p-4">
          <button
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-2 rounded-full border border-blush-300/40 px-4 py-2 font-display text-xs text-blush-400 transition hover:bg-blush-300/10"
          >
            <RotateCcw size={13} />
            恢复初始数据
          </button>
          <button onClick={handleSave} className="btn-primary py-2.5 text-sm">
            {saved ? (
              <>
                <Check size={15} />
                已保存
              </>
            ) : (
              <>
                <Save size={15} />
                保存设置
              </>
            )}
          </button>
        </div>
      </div>

      {/* 重置确认 */}
      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4 backdrop-blur-sm" onClick={() => setConfirmReset(false)}>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-cream-300/70 bg-cream-50 p-6 text-center shadow-card"
          >
            <p className="font-display text-base font-medium text-ink-900">确认恢复初始数据？</p>
            <p className="mt-2 font-serif text-xs text-ink-700/70">
              这将清空所有宾客、留言、席位等修改，恢复到演示初始状态。
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button onClick={() => setConfirmReset(false)} className="btn-ghost py-2 text-xs">取消</button>
              <button onClick={handleReset} className="rounded-full bg-blush-400 px-5 py-2 font-display text-xs text-cream-50 transition hover:bg-blush-300">
                确认恢复
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function SettingCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-cream-300/70 bg-cream-50/60 p-5 shadow-card md:p-6">
      <h2 className="mb-4 font-display text-sm font-medium uppercase tracking-widest2 text-gold-400">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-display text-[11px] tracking-widest2 text-ink-700">{label}</span>
      {children}
    </label>
  );
}

// datetime-local 与 ISO 互转（保留本地时区）
function toLocalInput(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromLocalInput(local: string): string {
  if (!local) return new Date().toISOString();
  // 当作本地时间，附加 +08:00（Asia/Shanghai）
  return `${local}:00+08:00`;
}
