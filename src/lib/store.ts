import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Settings,
  Guest,
  Wish,
  Whisper,
  SeatTable,
  Photo,
  MenuItem,
  ScheduleItem,
  VisitStat,
  RsvpStatus,
  Phase,
} from "./types";
import {
  seedSettings,
  seedGuests,
  seedWishes,
  seedWhispers,
  seedTables,
  seedPhotos,
  seedMenu,
  seedSchedule,
} from "./seed";
import { computePhase } from "./phase";

export const id = () => Math.random().toString(36).slice(2, 10);

interface WeddingState {
  settings: Settings;
  guests: Guest[];
  wishes: Wish[];
  whispers: Whisper[];
  tables: SeatTable[];
  photos: Photo[];
  menu: MenuItem[];
  schedule: ScheduleItem[];
  stats: VisitStat[];
  // 管理员会话
  adminAuthed: boolean;
  // 已记录访问的访客指纹（用于 UV）
  visitor: string;

  // actions
  updateSettings: (patch: Partial<Settings>) => void;
  addGuest: (g: Omit<Guest, "id">) => void;
  updateGuest: (id: string, patch: Partial<Guest>) => void;
  removeGuest: (id: string) => void;
  setGuestRsvp: (
    name: string,
    phone: string,
    attendees: number,
    diet: string,
  ) => void;
  assignTable: (guestId: string, tableId: string | null) => void;
  addTable: (t: Omit<SeatTable, "id">) => void;
  updateTable: (id: string, patch: Partial<SeatTable>) => void;
  removeTable: (id: string) => void;
  addWish: (name: string, avatar: string, content: string) => void;
  likeWish: (id: string) => void;
  addWhisper: (content: string) => void;
  markWhisperRead: (id: string) => void;
  addPhoto: (url: string, caption: string) => void;
  updatePhoto: (id: string, patch: Partial<Pick<Photo, "caption" | "url">>) => void;
  removePhoto: (id: string) => void;
  reorderPhotos: (ids: string[]) => void;
  // 修改照片日期（ISO 字符串）；改日期后会自动归到对应日期组，order 设为该日期组末尾
  setPhotoDate: (id: string, dateISO: string) => void;
  // 同日期内重排：传入该日期组的照片 id 顺序
  reorderPhotosInDate: (dateKey: string, ids: string[]) => void;
  recordVisit: (path: string, label: string) => void;
  login: (password: string) => boolean;
  logout: () => void;
  resetAll: () => void;
}

const labelMap: Record<string, string> = {
  "/": "婚礼请柬",
  "/rsvp": "出席登记",
  "/gallery": "照片墙",
  "/schedule": "流程时间表",
  "/dresscode": "Dresscode",
  "/location": "地址导航",
  "/wishes": "祝福留言板",
  "/seat": "座位查询",
  "/menu": "婚礼菜单",
  "/live": "实时照片",
  "/whisper": "悄悄话",
};

// 从 ISO 字符串提取 "YYYY-MM-DD" 日期键
export function photoDateKey(iso: string): string {
  if (!iso) return "";
  // 兼容只含日期 "YYYY-MM-DD" 或完整 ISO "YYYY-MM-DDTHH:mm:ss..."
  return iso.slice(0, 10);
}

export const useWeddingStore = create<WeddingState>()(
  persist(
    (set, get) => ({
      settings: seedSettings,
      guests: seedGuests,
      wishes: seedWishes,
      whispers: seedWhispers,
      tables: seedTables,
      photos: seedPhotos,
      menu: seedMenu,
      schedule: seedSchedule,
      stats: Object.entries(labelMap).map(([path, label]) => ({
        path,
        label,
        pv: 0,
        uv: 0,
      })),
      adminAuthed: false,
      visitor: Math.random().toString(36).slice(2),

      updateSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),

      addGuest: (g) =>
        set((s) => ({ guests: [...s.guests, { ...g, id: id() }] })),

      updateGuest: (gid, patch) =>
        set((s) => ({
          guests: s.guests.map((g) => (g.id === gid ? { ...g, ...patch } : g)),
        })),

      removeGuest: (gid) =>
        set((s) => ({ guests: s.guests.filter((g) => g.id !== gid) })),

      setGuestRsvp: (name, phone, attendees, diet) =>
        set((s) => {
          const existing = s.guests.find(
            (g) => g.name === name || g.phone === phone,
          );
          if (existing) {
            return {
              guests: s.guests.map((g) =>
                g.id === existing.id
                  ? {
                      ...g,
                      name,
                      phone,
                      attendees,
                      diet,
                      rsvpStatus: "attending" as RsvpStatus,
                    }
                  : g,
              ),
            };
          }
          return {
            guests: [
              ...s.guests,
              {
                id: id(),
                name,
                phone,
                attendees,
                diet,
                rsvpStatus: "attending" as RsvpStatus,
                tableId: null,
                group: "现场登记",
              },
            ],
          };
        }),

      assignTable: (guestId, tableId) =>
        set((s) => ({
          guests: s.guests.map((g) =>
            g.id === guestId ? { ...g, tableId } : g,
          ),
        })),

      addTable: (t) =>
        set((s) => ({ tables: [...s.tables, { ...t, id: id() }] })),

      updateTable: (tid, patch) =>
        set((s) => ({
          tables: s.tables.map((t) =>
            t.id === tid ? { ...t, ...patch } : t,
          ),
        })),

      removeTable: (tid) =>
        set((s) => ({
          tables: s.tables.filter((t) => t.id !== tid),
          guests: s.guests.map((g) =>
            g.tableId === tid ? { ...g, tableId: null } : g,
          ),
        })),

      addWish: (name, avatar, content) =>
        set((s) => ({
          wishes: [
            {
              id: id(),
              name: name || "匿名宾客",
              avatar: avatar || "🌿",
              content,
              createdAt: new Date().toISOString(),
              likes: 0,
            },
            ...s.wishes,
          ],
        })),

      likeWish: (wid) =>
        set((s) => ({
          wishes: s.wishes.map((w) =>
            w.id === wid ? { ...w, likes: w.likes + 1 } : w,
          ),
        })),

      addWhisper: (content) =>
        set((s) => ({
          whispers: [
            {
              id: id(),
              content,
              createdAt: new Date().toISOString(),
              read: false,
            },
            ...s.whispers,
          ],
        })),

      markWhisperRead: (wid) =>
        set((s) => ({
          whispers: s.whispers.map((w) =>
            w.id === wid ? { ...w, read: true } : w,
          ),
        })),

      addPhoto: (url, caption) =>
        set((s) => {
          // 新照片默认日期为今天，order 设为该日期组末尾
          const todayKey = photoDateKey(new Date().toISOString());
          const sameDateCount = s.photos.filter(
            (p) => photoDateKey(p.createdAt) === todayKey,
          ).length;
          return {
            photos: [
              {
                id: id(),
                url,
                caption,
                createdAt: new Date().toISOString(),
                width: 800,
                height: 600,
                order: sameDateCount,
              },
              ...s.photos,
            ],
          };
        }),

      updatePhoto: (pid, patch) =>
        set((s) => ({
          photos: s.photos.map((p) =>
            p.id === pid ? { ...p, ...patch } : p,
          ),
        })),

      removePhoto: (pid) =>
        set((s) => ({
          photos: s.photos.filter((p) => p.id !== pid),
        })),

      // 按给定 id 顺序重排照片墙（兼容旧调用，全局重排，并写入 order）
      reorderPhotos: (ids) =>
        set((s) => {
          const map = new Map(s.photos.map((p) => [p.id, p]));
          const next = ids
            .map((pid) => map.get(pid))
            .filter((p): p is Photo => Boolean(p));
          // 保留未在 ids 中的尾部
          const rest = s.photos.filter((p) => !ids.includes(p.id));
          return { photos: [...next, ...rest] };
        }),

      // 修改照片日期：归到目标日期组，order 设为该组末尾
      setPhotoDate: (pid, dateISO) =>
        set((s) => ({
          photos: s.photos.map((p) => {
            if (p.id !== pid) return p;
            const targetKey = photoDateKey(dateISO);
            const sameDateCount = s.photos.filter(
              (q) => q.id !== pid && photoDateKey(q.createdAt) === targetKey,
            ).length;
            return { ...p, createdAt: dateISO, order: sameDateCount };
          }),
        })),

      // 同日期内重排：按传入 ids 顺序重写 order（0,1,2...）
      reorderPhotosInDate: (dateKey, ids) =>
        set((s) => {
          const orderMap = new Map(ids.map((pid, i) => [pid, i]));
          return {
            photos: s.photos.map((p) =>
              photoDateKey(p.createdAt) === dateKey && orderMap.has(p.id)
                ? { ...p, order: orderMap.get(p.id)! }
                : p,
            ),
          };
        }),

      recordVisit: (path, label) =>
        set((s) => {
          const visitor = s.visitor;
          const idx = s.stats.findIndex((st) => st.path === path);
          if (idx === -1) {
            return {
              stats: [
                ...s.stats,
                { path, label, pv: 1, uv: 1 },
              ],
            };
          }
          const stat = s.stats[idx];
          // 同一访客只计一次 UV
          const seenKey = `__seen_${path}_${visitor}`;
          const seen = localStorage.getItem(seenKey);
          const newStats = s.stats.slice();
          newStats[idx] = {
            ...stat,
            pv: stat.pv + 1,
            uv: seen ? stat.uv : stat.uv + 1,
          };
          if (!seen) localStorage.setItem(seenKey, "1");
          return { stats: newStats };
        }),

      login: (password) => {
        const ok = password === get().settings.adminPassword;
        if (ok) set({ adminAuthed: true });
        return ok;
      },

      logout: () => set({ adminAuthed: false }),

      resetAll: () =>
        set({
          settings: seedSettings,
          guests: seedGuests,
          wishes: seedWishes,
          whispers: seedWhispers,
          tables: seedTables,
          photos: seedPhotos,
          menu: seedMenu,
          schedule: seedSchedule,
          adminAuthed: false,
        }),
    }),
    {
      name: "wedding-store-v1",
      version: 2,
      // 迁移：为旧版本中缺失 order 字段的照片补默认值
      migrate: (persisted: any, version: number) => {
        if (!persisted) return persisted;
        if (version < 2 && Array.isArray(persisted.photos)) {
          persisted.photos = persisted.photos.map((p: any) => ({
            ...p,
            order: typeof p.order === "number" ? p.order : 0,
          }));
        }
        return persisted;
      },
      partialize: (state) => ({
        settings: state.settings,
        guests: state.guests,
        wishes: state.wishes,
        whispers: state.whispers,
        tables: state.tables,
        photos: state.photos,
        menu: state.menu,
        schedule: state.schedule,
        stats: state.stats,
        visitor: state.visitor,
      }),
    },
  ),
);

// 解析当前生效阶段（考虑 override）
export function resolvePhase(settings: Settings, now: Date = new Date()): Phase {
  if (settings.phaseOverride !== "auto") return settings.phaseOverride;
  return computePhase(settings.weddingDate, now);
}
