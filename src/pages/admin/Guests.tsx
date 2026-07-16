import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Search, Plus, Trash2, Pencil, Check, X, Users, CheckCircle2, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import type { Guest } from "@/lib/types";

export default function Guests() {
  const guests = useWeddingStore((s) => s.guests);
  const tables = useWeddingStore((s) => s.tables);
  const addGuest = useWeddingStore((s) => s.addGuest);
  const updateGuest = useWeddingStore((s) => s.updateGuest);
  const removeGuest = useWeddingStore((s) => s.removeGuest);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "attending" | "declined" | "pending">("all");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<Guest>>({});
  const [showAdd, setShowAdd] = useState(false);

  const filtered = useMemo(() => {
    return guests.filter((g) => {
      if (query && !g.name.includes(query) && !g.phone.includes(query)) return false;
      if (filter !== "all" && g.rsvpStatus !== filter) return false;
      return true;
    });
  }, [guests, query, filter]);

  const stats = useMemo(
    () => ({
      total: guests.length,
      attending: guests.filter((g) => g.rsvpStatus === "attending").length,
      declined: guests.filter((g) => g.rsvpStatus === "declined").length,
      pending: guests.filter((g) => g.rsvpStatus === "pending").length,
      attendees: guests
        .filter((g) => g.rsvpStatus === "attending")
        .reduce((sum, g) => sum + g.attendees, 0),
    }),
    [guests],
  );

  const tableName = (id: string | null) =>
    id ? tables.find((t) => t.id === id)?.name ?? "—" : "—";

  const startEdit = (g: Guest) => {
    setEditing(g.id);
    setDraft(g);
  };

  const saveEdit = () => {
    if (editing && draft.name) {
      updateGuest(editing, draft);
    }
    setEditing(null);
    setDraft({});
  };

  return (
    <div>
      <header className="mb-6">
        <h1 className="font-display text-2xl font-medium text-ink-900 md:text-3xl">
          宾客管理
        </h1>
        <p className="mt-1 font-serif text-sm text-ink-700">
          共 {stats.total} 位宾客 · 出席 {stats.attending} · 缺席 {stats.declined} · 待回复 {stats.pending}
        </p>
      </header>

      {/* 统计卡片 */}
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard icon={Users} label="总人数" value={stats.total} tone="ink" />
        <StatCard icon={CheckCircle2} label="将出席" value={stats.attending} tone="sage" />
        <StatCard icon={Users} label="出席人数" value={stats.attendees} tone="gold" />
        <StatCard icon={XCircle} label="待回复" value={stats.pending} tone="blush" />
      </div>

      {/* 工具栏 */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-700/40" />
          <input
            className="input-base py-2 pl-10 text-sm"
            placeholder="搜索姓名 / 手机"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-1 rounded-full border border-cream-300 bg-cream-50/60 p-1">
          {([
            ["all", "全部"],
            ["attending", "出席"],
            ["pending", "待回"],
            ["declined", "缺席"],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              onClick={() => setFilter(val)}
              className={`rounded-full px-3 py-1.5 font-display text-xs transition ${
                filter === val
                  ? "bg-ink-900 text-cream-100"
                  : "text-ink-700 hover:bg-cream-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary py-2 text-xs">
          <Plus size={14} />
          新增
        </button>
      </div>

      {/* 宾客列表 */}
      <div className="overflow-hidden rounded-3xl border border-cream-300/70 bg-cream-50/60 shadow-card">
        <div className="hidden grid-cols-[1.5fr_1.5fr_1fr_1fr_1fr_0.8fr] gap-4 border-b border-cream-300/60 px-5 py-3 font-display text-[10px] uppercase tracking-widest2 text-ink-700/70 md:grid">
          <span>姓名</span>
          <span>电话</span>
          <span>人数</span>
          <span>桌位</span>
          <span>状态</span>
          <span className="text-right">操作</span>
        </div>
        <div className="divide-y divide-cream-300/40">
          {filtered.map((g) => (
            <div
              key={g.id}
              className="grid grid-cols-2 gap-2 px-5 py-3 md:grid-cols-[1.5fr_1.5fr_1fr_1fr_1fr_0.8fr] md:items-center md:gap-4"
            >
              {editing === g.id ? (
                <>
                  <input
                    className="input-base py-1.5 text-sm"
                    value={draft.name ?? ""}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  />
                  <input
                    className="input-base py-1.5 text-sm"
                    value={draft.phone ?? ""}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  />
                  <input
                    type="number"
                    className="input-base py-1.5 text-sm"
                    value={draft.attendees ?? 0}
                    onChange={(e) => setDraft({ ...draft, attendees: Number(e.target.value) })}
                  />
                  <select
                    className="input-base py-1.5 text-sm"
                    value={draft.tableId ?? ""}
                    onChange={(e) => setDraft({ ...draft, tableId: e.target.value || null })}
                  >
                    <option value="">未安排</option>
                    {tables.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  <select
                    className="input-base py-1.5 text-sm"
                    value={draft.rsvpStatus}
                    onChange={(e) =>
                      setDraft({ ...draft, rsvpStatus: e.target.value as Guest["rsvpStatus"] })
                    }
                  >
                    <option value="pending">待回复</option>
                    <option value="attending">出席</option>
                    <option value="declined">缺席</option>
                  </select>
                  <div className="flex justify-end gap-1">
                    <button onClick={saveEdit} className="rounded-full bg-sage-300/20 p-2 text-sage-400 transition hover:bg-sage-300/40">
                      <Check size={14} />
                    </button>
                    <button onClick={() => setEditing(null)} className="rounded-full bg-cream-200 p-2 text-ink-700 transition hover:bg-cream-300">
                      <X size={14} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className="font-display text-sm font-medium text-ink-900">{g.name}</p>
                    <p className="font-display text-[10px] text-ink-700/60 md:hidden">{g.phone}</p>
                  </div>
                  <p className="hidden font-num text-sm text-ink-700 md:block">{g.phone}</p>
                  <p className="font-num text-sm text-ink-700">{g.attendees}</p>
                  <p className="font-display text-xs text-ink-700">{tableName(g.tableId)}</p>
                  <RsvpBadge status={g.rsvpStatus} />
                  <div className="flex justify-end gap-1">
                    <button onClick={() => startEdit(g)} className="rounded-full bg-cream-200 p-2 text-ink-700 transition hover:bg-gold-300/20 hover:text-gold-400">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => removeGuest(g.id)} className="rounded-full bg-cream-200 p-2 text-ink-700 transition hover:bg-blush-300/30 hover:text-blush-400">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-5 py-10 text-center">
              <p className="font-display text-sm text-ink-700/70">没有符合条件的宾客</p>
            </div>
          )}
        </div>
      </div>

      {/* 新增表单 */}
      {showAdd && (
        <AddGuestModal
          tables={tables}
          onClose={() => setShowAdd(false)}
          onAdd={(g) => {
            addGuest(g);
            setShowAdd(false);
          }}
        />
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  tone: "ink" | "sage" | "gold" | "blush";
}) {
  const tones = {
    ink: "bg-ink-900/5 text-ink-900",
    sage: "bg-sage-200/20 text-sage-400",
    gold: "bg-gold-300/15 text-gold-400",
    blush: "bg-blush-200/25 text-blush-400",
  };
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-cream-300/60 bg-cream-50/60 p-4">
      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tones[tone]}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="font-num text-2xl font-medium text-ink-900">{value}</p>
        <p className="font-display text-[10px] uppercase tracking-widest2 text-ink-700/70">{label}</p>
      </div>
    </div>
  );
}

function RsvpBadge({ status }: { status: Guest["rsvpStatus"] }) {
  const map = {
    attending: { label: "出席", cls: "bg-sage-200/30 text-sage-400" },
    declined: { label: "缺席", cls: "bg-blush-300/20 text-blush-400" },
    pending: { label: "待回复", cls: "bg-cream-300/50 text-ink-700" },
  };
  const item = map[status];
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 font-display text-[10px] ${item.cls}`}>
      {item.label}
    </span>
  );
}

function AddGuestModal({
  tables,
  onClose,
  onAdd,
}: {
  tables: { id: string; name: string }[];
  onClose: () => void;
  onAdd: (g: Omit<Guest, "id">) => void;
}) {
  const [form, setForm] = useState<Omit<Guest, "id">>({
    name: "",
    phone: "",
    attendees: 1,
    diet: "无",
    rsvpStatus: "pending",
    tableId: null,
    group: "其他",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-cream-300/70 bg-cream-50 p-6 shadow-card"
      >
        <h3 className="mb-4 font-display text-xl font-medium text-ink-900">新增宾客</h3>
        <div className="space-y-3">
          <input
            className="input-base text-sm"
            placeholder="姓名"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input-base text-sm"
            placeholder="手机号"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              className="input-base text-sm"
              placeholder="人数"
              value={form.attendees}
              onChange={(e) => setForm({ ...form, attendees: Number(e.target.value) })}
            />
            <input
              className="input-base text-sm"
              placeholder="分组"
              value={form.group}
              onChange={(e) => setForm({ ...form, group: e.target.value })}
            />
          </div>
          <input
            className="input-base text-sm"
            placeholder="饮食偏好"
            value={form.diet}
            onChange={(e) => setForm({ ...form, diet: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              className="input-base text-sm"
              value={form.tableId ?? ""}
              onChange={(e) => setForm({ ...form, tableId: e.target.value || null })}
            >
              <option value="">未安排桌位</option>
              {tables.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <select
              className="input-base text-sm"
              value={form.rsvpStatus}
              onChange={(e) => setForm({ ...form, rsvpStatus: e.target.value as Guest["rsvpStatus"] })}
            >
              <option value="pending">待回复</option>
              <option value="attending">出席</option>
              <option value="declined">缺席</option>
            </select>
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="btn-ghost py-2 text-xs">取消</button>
          <button
            onClick={() => form.name && onAdd(form)}
            className="btn-primary py-2 text-xs"
            disabled={!form.name}
          >
            保存
          </button>
        </div>
      </motion.div>
    </div>
  );
}
