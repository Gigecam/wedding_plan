import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Lock, Heart } from "lucide-react";
import { useWeddingStore } from "@/lib/store";

export default function Login() {
  const navigate = useNavigate();
  const adminAuthed = useWeddingStore((s) => s.adminAuthed);
  const login = useWeddingStore((s) => s.login);
  const coupleNames = useWeddingStore((s) => s.settings.coupleNames);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (adminAuthed) navigate("/admin/guests");
  }, [adminAuthed, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate("/admin/guests");
    } else {
      setError(true);
      setPassword("");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm"
      >
        <div className="relative overflow-hidden rounded-3xl border border-cream-300/70 bg-cream-50/80 p-8 shadow-card backdrop-blur">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blush-200/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-sage-200/20 blur-3xl" />

          <div className="relative text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-cream-100 shadow-glow">
              <Heart size={22} />
            </div>
            <p className="font-display text-[10px] uppercase tracking-widest2 text-gold-400">
              Admin
            </p>
            <h1 className="mt-1 font-display text-2xl font-medium text-ink-900">
              {coupleNames}
            </h1>
            <p className="mt-2 font-serif text-xs text-ink-700/70">
              请输入管理密码以进入后台
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative mt-6">
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-700/40"
              />
              <input
                type="password"
                className={`input-base pl-11 ${
                  error ? "border-blush-400 ring-2 ring-blush-300/30" : ""
                }`}
                placeholder="管理密码"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                autoFocus
              />
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 font-serif text-xs text-blush-400"
              >
                密码错误，请重试
              </motion.p>
            )}
            <button type="submit" className="btn-primary mt-4 w-full">
              进入后台
            </button>
          </form>

          <p className="relative mt-5 text-center">
            <button
              onClick={() => navigate("/")}
              className="font-display text-xs text-ink-700 transition hover:text-gold-400"
            >
              ← 返回宾客页
            </button>
          </p>

          <p className="relative mt-4 text-center font-display text-[10px] italic text-ink-700/40">
            默认密码：love2026（可在设置中修改）
          </p>
        </div>
      </motion.div>
    </div>
  );
}
