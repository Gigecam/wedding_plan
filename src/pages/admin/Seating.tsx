import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Trash2, Armchair, Users } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import type { Guest, SeatTable } from "@/lib/types";

export default function Seating() {
  const guests = useWeddingStore((s) => s.guests);
  const tables = useWeddingStore((s) => s.tables);
  const assignTable = useWeddingStore((s) => s.assignTable);
  const addTable = useWeddingStore((s) => s.addTable);
  const updateTable = useWeddingStore((s) => s.updateTable);
  const removeTable = useWeddingStore((s) => s.removeTable);

  const [dragId, setDragId] = useState<string | null>(null);
  const [newTableName, setNewTableName] = useState("");
  const [newTableCap, setNewTableCap] = useState(10);

  const unassigned = guests.filter((g) => !g.tableId);
  const guestsOf = (tableId: string) => guests.filter((g) => g.tableId === tableId);

  const handleDrop = (tableId: string | null) => {
    if (dragId) assignTable(dragId, tableId);
    setDragId(null);
  };

  const handleAddTable = () => {
    if (!newTableName.trim()) return;
    addTable({ name: newTableName.trim(), capacity: newTableCap });
    setNewTableName("");
    setNewTableCap(10);
  };

  return (
    <div>
      <header className="mb-6">
        <h1 className="font-display text-2xl font-medium text-ink-900 md:text-3xl">
          席位安排
        </h1>
        <p className="mt-1 font-serif text-sm text-ink-700">
          拖拽宾客入座 · 已安排 {guests.length - unassigned.length} / {guests.length}
        </p>
      </header>

      {/* 新增桌位 */}
      <div className="mb-6 flex flex-wrap items-end gap-3 rounded-2xl border border-cream-300/60 bg-cream-50/60 p-4">
        <label className="flex-1 min-w-[140px]">
          <span className="mb-1 block font-display text-[10px] uppercase tracking-widest2 text-ink-700/70">桌位名称</span>
          <input
            className="input-base py-2 text-sm"
            placeholder="如 A1 · 同事"
            value={newTableName}
            onChange={(e) => setNewTableName(e.target.value)}
          />
        </label>
        <label className="w-24">
          <span className="mb-1 block font-display text-[10px] uppercase tracking-widest2 text-ink-700/70">容量</span>
          <input
            type="number"
            className="input-base py-2 text-sm"
            value={newTableCap}
            onChange={(e) => setNewTableCap(Number(e.target.value))}
          />
        </label>
        <button onClick={handleAddTable} className="btn-primary py-2 text-xs" disabled={!newTableName.trim()}>
          <Plus size={14} />
          添加桌位
        </button>
      </div>

      {/* 未入座宾客池 */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => handleDrop(null)}
        className="mb-6 rounded-3xl border border-dashed border-blush-300/50 bg-cream-50/40 p-4"
      >
        <div className="mb-3 flex items-center gap-2">
          <Users size={14} className="text-blush-400" />
          <span className="font-display text-xs uppercase tracking-widest2 text-blush-400">
            未入座 · {unassigned.length}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {unassigned.map((g) => (
            <GuestChip key={g.id} guest={g} onDragStart={() => setDragId(g.id)} />
          ))}
          {unassigned.length === 0 && (
            <p className="font-serif text-xs text-ink-700/60">全部宾客已入座</p>
          )}
        </div>
      </div>

      {/* 桌位网格 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tables.map((t) => (
          <TableCard
            key={t.id}
            table={t}
            guests={guestsOf(t.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(t.id)}
            onChipDragStart={(id) => setDragId(id)}
            onRename={(name) => updateTable(t.id, { name })}
            onResize={(cap) => updateTable(t.id, { capacity: cap })}
            onRemove={() => removeTable(t.id)}
          />
        ))}
      </div>
    </div>
  );
}

function GuestChip({
  guest,
  onDragStart,
}: {
  guest: Guest;
  onDragStart: () => void;
}) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="flex cursor-grab items-center gap-1.5 rounded-full border border-cream-300 bg-cream-50 px-3 py-1.5 font-display text-xs text-ink-900 shadow-soft transition hover:border-gold-300 active:cursor-grabbing"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink-900/10 text-[10px]">
        {guest.name.charAt(0)}
      </span>
      {guest.name}
      <span className="font-num text-[10px] text-ink-700/60">×{guest.attendees}</span>
    </div>
  );
}

function TableCard({
  table,
  guests,
  onDragOver,
  onDrop,
  onChipDragStart,
  onRename,
  onResize,
  onRemove,
}: {
  table: SeatTable;
  guests: Guest[];
  onDragOver: (e: React.DragEvent) => void;
  onDrop: () => void;
  onChipDragStart: (id: string) => void;
  onRename: (name: string) => void;
  onResize: (cap: number) => void;
  onRemove: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(table.name);
  const total = guests.reduce((s, g) => s + g.attendees, 0);
  const over = total > table.capacity;

  return (
    <div
      onDragOver={onDragOver}
      onDrop={onDrop}
      className={`rounded-3xl border bg-cream-50/70 p-4 shadow-card backdrop-blur-sm transition ${
        over ? "border-blush-400" : "border-cream-300/70"
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Armchair size={16} className="text-gold-400" />
          {editing ? (
            <input
              autoFocus
              className="input-base py-1 text-sm"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => {
                onRename(name);
                setEditing(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && setEditing(false)}
            />
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="font-display text-sm font-medium text-ink-900 hover:text-gold-400"
            >
              {table.name}
            </button>
          )}
        </div>
        <button onClick={onRemove} className="rounded-full p-1.5 text-ink-700/60 transition hover:bg-blush-300/20 hover:text-blush-400">
          <Trash2 size={13} />
        </button>
      </div>

      <div className="mb-3 flex items-center justify-between text-xs">
        <span className={`font-num ${over ? "text-blush-400" : "text-ink-700/70"}`}>
          {total} / {table.capacity}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onResize(Math.max(1, table.capacity - 1))}
            className="flex h-5 w-5 items-center justify-center rounded-full bg-cream-200 text-ink-700"
          >
            −
          </button>
          <button
            onClick={() => onResize(table.capacity + 1)}
            className="flex h-5 w-5 items-center justify-center rounded-full bg-cream-200 text-ink-700"
          >
            +
          </button>
        </div>
      </div>

      <div className="min-h-[60px] rounded-2xl border border-dashed border-cream-300/50 bg-cream-50/40 p-2">
        <div className="flex flex-wrap gap-1.5">
          {guests.map((g) => (
            <div
              key={g.id}
              draggable
              onDragStart={() => onChipDragStart(g.id)}
              className="flex items-center gap-1 rounded-full bg-sage-200/20 px-2.5 py-1 font-display text-[11px] text-ink-900"
            >
              {g.name}
              <span className="font-num text-[9px] text-ink-700/50">×{g.attendees}</span>
            </div>
          ))}
          {guests.length === 0 && (
            <p className="font-display text-[10px] text-ink-700/40">拖拽宾客到此处入座</p>
          )}
        </div>
      </div>
      {over && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2 font-display text-[10px] text-blush-400"
        >
          超出桌位容量
        </motion.p>
      )}
    </div>
  );
}
