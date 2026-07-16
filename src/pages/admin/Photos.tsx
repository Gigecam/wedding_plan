import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Upload,
  Trash2,
  Pencil,
  Check,
  X,
  ArrowUp,
  ArrowDown,
  ImageIcon,
  XCircle,
} from "lucide-react";
import { useWeddingStore } from "@/lib/store";

// 上传图片转 base64（无后端，直接存 localStorage）
function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Photos() {
  const photos = useWeddingStore((s) => s.photos);
  const addPhoto = useWeddingStore((s) => s.addPhoto);
  const updatePhoto = useWeddingStore((s) => s.updatePhoto);
  const removePhoto = useWeddingStore((s) => s.removePhoto);
  const reorderPhotos = useWeddingStore((s) => s.reorderPhotos);

  const fileRef = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [draftCaption, setDraftCaption] = useState("");
  const [uploading, setUploading] = useState(false);

  // 上传处理：支持多选
  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        if (!file.type.startsWith("image/")) continue;
        const url = await readFileAsDataURL(file);
        // 用文件名（去后缀）作为默认文字
        const caption = file.name.replace(/\.[^.]+$/, "").slice(0, 24);
        addPhoto(url, caption);
      }
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const startEdit = (id: string, caption: string) => {
    setEditing(id);
    setDraftCaption(caption);
  };
  const saveEdit = () => {
    if (editing) updatePhoto(editing, { caption: draftCaption });
    setEditing(null);
    setDraftCaption("");
  };

  // 排序：上移/下移
  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= photos.length) return;
    const ids = photos.map((p) => p.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    reorderPhotos(ids);
  };

  return (
    <div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-medium text-ink-900 md:text-3xl">
            照片墙管理
          </h1>
          <p className="mt-1 font-serif text-sm text-ink-700">
            共 {photos.length} 张 · 上传、编辑文字、调整展示顺序
          </p>
        </div>
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="btn-primary py-2 text-xs"
        >
          <Upload size={14} />
          {uploading ? "上传中…" : "上传照片"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </header>

      {photos.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-cream-300 bg-cream-50/60 px-6 py-16 text-center">
          <ImageIcon size={32} className="mx-auto text-ink-700/30" />
          <p className="mt-3 font-display text-sm text-ink-700/70">
            还没有照片，点击上方"上传照片"添加
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-2xl border border-cream-300/70 bg-cream-50 shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
                <img
                  src={p.url}
                  alt={p.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                {/* 序号徽标 */}
                <span className="absolute left-2 top-2 rounded-full bg-ink-900/70 px-2 py-0.5 font-num text-[10px] text-cream-50">
                  #{i + 1}
                </span>
                {/* 悬浮操作 */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-ink-900/80 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex gap-1">
                    <button
                      onClick={() => move(i, -1)}
                      disabled={i === 0}
                      title="上移"
                      className="rounded-full bg-cream-50/90 p-1.5 text-ink-700 transition hover:bg-cream-50 disabled:opacity-30"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      onClick={() => move(i, 1)}
                      disabled={i === photos.length - 1}
                      title="下移"
                      className="rounded-full bg-cream-50/90 p-1.5 text-ink-700 transition hover:bg-cream-50 disabled:opacity-30"
                    >
                      <ArrowDown size={13} />
                    </button>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => startEdit(p.id, p.caption)}
                      title="编辑文字"
                      className="rounded-full bg-cream-50/90 p-1.5 text-ink-700 transition hover:bg-gold-300/30 hover:text-gold-400"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => removePhoto(p.id)}
                      title="删除"
                      className="rounded-full bg-cream-50/90 p-1.5 text-ink-700 transition hover:bg-blush-300/40 hover:text-blush-400"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
              {/* 文字展示/编辑 */}
              <div className="p-3">
                {editing === p.id ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      autoFocus
                      value={draftCaption}
                      onChange={(e) => setDraftCaption(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit();
                        if (e.key === "Escape") setEditing(null);
                      }}
                      placeholder="照片文字"
                      className="w-full rounded-lg border border-cream-300 bg-cream-100/50 px-2.5 py-1.5 font-serif text-xs text-ink-900 outline-none focus:border-gold-300"
                    />
                    <button
                      onClick={saveEdit}
                      className="rounded-lg bg-sage-300/30 p-1.5 text-sage-400 transition hover:bg-sage-300/50"
                    >
                      <Check size={13} />
                    </button>
                    <button
                      onClick={() => setEditing(null)}
                      className="rounded-lg bg-cream-200 p-1.5 text-ink-700 transition hover:bg-cream-300"
                    >
                      <X size={13} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => startEdit(p.id, p.caption)}
                    className="block w-full text-left font-display text-sm italic text-ink-900 transition hover:text-gold-400"
                  >
                    {p.caption || (
                      <span className="text-ink-700/40">点击添加文字…</span>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* 大图预览模态框（点击图片放大） */}
      <PreviewModal photos={photos} />
    </div>
  );
}

// 简易大图预览：点击图片放大查看
function PreviewModal({ photos }: { photos: ReturnType<typeof useWeddingStore.getState>["photos"] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = photos.find((p) => p.id === activeId);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/70 p-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveId(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-full max-w-3xl"
          >
            <img
              src={active.url}
              alt={active.caption}
              className="max-h-[80vh] w-auto rounded-2xl object-contain"
            />
            <button
              onClick={() => setActiveId(null)}
              className="absolute right-3 top-3 rounded-full bg-ink-900/60 p-2 text-cream-50 transition hover:bg-ink-900/80"
            >
              <XCircle size={18} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
