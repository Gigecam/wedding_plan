import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

// localStorage 持久化键：宾客打开专属链接后，刷新仍保留姓名
const STORAGE_KEY = "wedding-invite-guest";

/**
 * 从当前页面 URL 中读取 guest 参数。
 * 同时检查 search (?guest=) 和 hash (#guest= 或 #/?guest=) 两种形式，
 * 兼容部分手机 webview / 微信内置浏览器对 URL 的改写。
 */
function readGuestFromLocation(): string {
  if (typeof window === "undefined") return "";
  // 1. 直接读 location.search（最可靠，绕过 React Router 时机问题）
  try {
    const sp = new URLSearchParams(window.location.search);
    const g = sp.get("guest")?.trim();
    if (g) return g;
  } catch {
    /* ignore */
  }
  // 2. 读 hash 内可能携带的 guest（某些环境会把 query 移到 hash 里）
  try {
    const hash = window.location.hash || "";
    const qIndex = hash.indexOf("?");
    if (qIndex >= 0) {
      const sp = new URLSearchParams(hash.slice(qIndex + 1));
      const g = sp.get("guest")?.trim();
      if (g) return g;
    }
    // 形如 #guest=xxx
    const m = hash.match(/[#&]guest=([^&]+)/);
    if (m) {
      try {
        return decodeURIComponent(m[1]).trim();
      } catch {
        return m[1].trim();
      }
    }
  } catch {
    /* ignore */
  }
  return "";
}

/**
 * 个性化请柬：从 URL ?guest=姓名 读取宾客名，
 * 支持本地修改并同步回 URL 与 localStorage，
 * 便于生成"每位宾客独一份"的专属请柬链接。
 */
export function useGuestName() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [guestName, setGuestName] = useState<string>("");

  // 初始化：优先取 URL（search + hash），其次取 localStorage
  useEffect(() => {
    const fromUrl = readGuestFromLocation();
    if (fromUrl) {
      setGuestName(fromUrl);
      localStorage.setItem(STORAGE_KEY, fromUrl);
      return;
    }
    const fromStorage = localStorage.getItem(STORAGE_KEY) ?? "";
    if (fromStorage) setGuestName(fromStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 修改宾客名：同步 URL 与 localStorage
  const updateGuestName = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      setGuestName(trimmed);
      const next = new URLSearchParams(searchParams);
      if (trimmed) {
        next.set("guest", trimmed);
        localStorage.setItem(STORAGE_KEY, trimmed);
      } else {
        next.delete("guest");
        localStorage.removeItem(STORAGE_KEY);
      }
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  // 生成带 ?guest= 的专属分享链接
  // 使用干净的 origin + pathname，只附加 ?guest=目标姓名，
  // 避免把当前查看者的姓名或其它 URL 参数带进分享链接。
  // 双保险：同时在 hash 里放一份 guest，防止部分手机 webview / 微信
  // 内置浏览器在跳转时剥离 query string 导致参数丢失。
  const buildShareLink = useCallback((name?: string) => {
    const target = (name ?? guestName).trim();
    const { origin, pathname } = window.location;
    const url = new URL(pathname, origin);
    if (target) {
      url.searchParams.set("guest", target);
      url.hash = `guest=${encodeURIComponent(target)}`;
    }
    return url.toString();
  }, [guestName]);

  return {
    guestName,
    updateGuestName,
    buildShareLink,
  };
}
