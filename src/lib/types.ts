// 婚礼数据类型定义

export type RsvpStatus = "pending" | "attending" | "declined";
export type Phase = "invitation" | "weekBefore" | "weddingDay";

export interface Settings {
  coupleNames: string;
  groomName: string;
  brideName: string;
  weddingDate: string; // ISO
  venue: string;
  address: string;
  latLng: string;
  adminPassword: string;
  themeColor: string;
  phaseOverride: Phase | "auto";
  story: string;
  dresscode: string;
}

export interface Guest {
  id: string;
  name: string;
  phone: string;
  attendees: number;
  diet: string;
  rsvpStatus: RsvpStatus;
  tableId: string | null;
  group: string;
}

export interface Wish {
  id: string;
  name: string;
  avatar: string;
  content: string;
  createdAt: string; // ISO
  likes: number;
}

export interface Whisper {
  id: string;
  content: string;
  createdAt: string; // ISO
  read: boolean;
}

export interface SeatTable {
  id: string;
  name: string;
  capacity: number;
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
  createdAt: string; // ISO
  width: number;
  height: number;
  order: number; // 同日期内的排序权重，越小越靠前
}

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  desc: string;
}

export interface ScheduleItem {
  id: string;
  time: string; // HH:mm
  title: string;
  location: string;
  note: string;
}

export interface VisitStat {
  path: string;
  label: string;
  pv: number;
  uv: number;
}
