import type { Phase } from "./types";

// 根据婚礼日期判断当前阶段
export function computePhase(weddingDateISO: string, now: Date = new Date()): Phase {
  const wedding = new Date(weddingDateISO).getTime();
  const current = now.getTime();
  const oneDay = 24 * 60 * 60 * 1000;
  const sevenDaysBefore = wedding - 7 * oneDay;
  // 婚礼当天：婚礼日起 24 小时内
  if (current >= wedding && current < wedding + oneDay) return "weddingDay";
  if (current >= sevenDaysBefore && current < wedding) return "weekBefore";
  return "invitation";
}

export const phaseMeta: Record<
  Phase,
  { label: string; subtitle: string; tag: string }
> = {
  invitation: {
    label: "请柬期",
    subtitle: "请柬已送达 · 静候佳期",
    tag: "Invitation",
  },
  weekBefore: {
    label: "倒计时",
    subtitle: "婚礼将至 · 时光为证",
    tag: "Countdown",
  },
  weddingDay: {
    label: "婚礼当天",
    subtitle: "感谢赴约 · 山海可期",
    tag: "The Day",
  },
};

// 距婚礼的剩余时间
export function timeLeft(weddingDateISO: string, now: Date = new Date()) {
  const wedding = new Date(weddingDateISO).getTime();
  const diff = wedding - now.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const days = Math.floor(diff / (24 * 60 * 60 * 1000));
  const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
  const seconds = Math.floor((diff % (60 * 1000)) / 1000);
  return { days, hours, minutes, seconds, passed: false };
}

// 是否当天
export function isWeddingDay(weddingDateISO: string, now: Date = new Date()) {
  return computePhase(weddingDateISO, now) === "weddingDay";
}
