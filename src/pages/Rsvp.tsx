import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Sparkles, Heart } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { useVisitTracker } from "@/hooks/useVisitTracker";
import Section from "@/components/ui/Section";

type Attend = "yes" | "no" | "";

export default function Rsvp() {
  useVisitTracker("出席登记");
  const setGuestRsvp = useWeddingStore((s) => s.setGuestRsvp);
  const settings = useWeddingStore((s) => s.settings);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [attend, setAttend] = useState<Attend>("");
  const [attendees, setAttendees] = useState(1);
  const [diet, setDiet] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || attend === "") return;
    setGuestRsvp(
      name.trim(),
      phone.trim(),
      attend === "yes" ? attendees : 0,
      diet.trim() || "无",
    );
    setDone(true);
  };

  if (done) {
    return (
      <div className="container py-6">
        <Section eyebrow="RSVP" title="出席登记" />
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-md rounded-3xl border border-cream-300/70 bg-cream-50/80 p-10 text-center shadow-card"
        >
          {/* 烟花/光晕动效 */}
          <div className="relative mx-auto mb-6 h-20 w-20">
            <motion.div
              className="absolute inset-0 rounded-full bg-blush-200/40 blur-xl"
              animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-ink-900 text-cream-100 shadow-glow"
            >
              <Check size={36} />
            </motion.div>
          </div>
          <h3 className="font-display text-2xl font-medium text-ink-900">
            {attend === "yes" ? "期待与你相见" : "已收到你的回复"}
          </h3>
          <p className="mt-3 font-serif text-sm leading-relaxed text-ink-700">
            {attend === "yes"
              ? `${name}，感谢你的回复。我们将在 ${settings.venue} 等你。`
              : `感谢你的告知，未能到场也没关系，心意已至。`}
          </p>
          <p className="mt-4 font-display text-xs italic text-gold-400">
            — {settings.coupleNames}
          </p>
          <button
            onClick={() => {
              setDone(false);
              setName("");
              setPhone("");
              setAttend("");
              setAttendees(1);
              setDiet("");
              setMessage("");
            }}
            className="mt-6 font-display text-xs text-ink-700 underline-offset-4 transition hover:text-gold-400 hover:underline"
          >
            重新填写
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container py-6">
      <Section
        eyebrow="RSVP"
        title="出席登记"
        subtitle={`请于婚礼前完成登记 · ${settings.venue}`}
      />
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-6 max-w-md space-y-5 rounded-3xl border border-cream-300/70 bg-cream-50/70 p-6 shadow-card backdrop-blur-sm md:p-8"
      >
        <Field label="您的姓名">
          <input
            className="input-base"
            placeholder="请输入姓名"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Field>

        <Field label="联系电话">
          <input
            className="input-base"
            placeholder="请输入手机号"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </Field>

        <Field label="是否出席">
          <div className="grid grid-cols-2 gap-3">
            <AttendOption
              active={attend === "yes"}
              onClick={() => setAttend("yes")}
              icon={<Sparkles size={16} />}
              label="欣然出席"
            />
            <AttendOption
              active={attend === "no"}
              onClick={() => setAttend("no")}
              icon={<Heart size={16} />}
              label="遗憾缺席"
            />
          </div>
        </Field>

        <AnimatePresence>
          {attend === "yes" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-5 overflow-hidden"
            >
              <Field label="出席人数">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAttendees((n) => Math.max(1, n - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 text-lg text-ink-700 transition hover:border-gold-300"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-num text-xl font-medium text-ink-900">
                    {attendees}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAttendees((n) => Math.min(10, n + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 text-lg text-ink-700 transition hover:border-gold-300"
                  >
                    +
                  </button>
                </div>
              </Field>

              <Field label="饮食偏好 / 忌口">
                <input
                  className="input-base"
                  placeholder="如：素食 / 海鲜过敏 / 无"
                  value={diet}
                  onChange={(e) => setDiet(e.target.value)}
                />
              </Field>
            </motion.div>
          )}
        </AnimatePresence>

        <Field label="对新人的寄语（可选）">
          <textarea
            className="input-base min-h-[96px] resize-none"
            placeholder="写下你想说的话…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </Field>

        <button
          type="submit"
          className="btn-primary w-full"
          disabled={!name.trim() || !phone.trim() || attend === ""}
        >
          提交登记
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-display text-xs tracking-widest2 text-ink-700">
        {label}
      </span>
      {children}
    </label>
  );
}

function AttendOption({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-display text-sm transition ${
        active
          ? "border-gold-300 bg-gold-300/15 text-ink-900 shadow-soft"
          : "border-cream-300 bg-cream-50/60 text-ink-700 hover:border-gold-300/50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
