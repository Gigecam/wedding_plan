import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

// localStorage 持久化键：宾客打开专属链接后，刷新仍保留姓名
const STORAGE_KEY = "wedding-invite-guest";

/**
 * 个性化请柬：从 URL ?guest=姓名 读取宾客名，
 * 支持本地修改并同步回 URL 与 localStorage，
 * 便于生成"每位宾客独一份"的专属请柬链接。
 */
export function useGuestName() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [guestName, setGuestName] = useState<string>("");

  // 初始化：优先取 URL，其次取 localStorage
  useEffect(() => {
    const fromUrl = searchParams.get("guest")?.trim() ?? "";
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
  const buildShareLink = useCallback((name?: string) => {
    const target = (name ?? guestName).trim();
    const { origin, pathname } = window.location;
    const url = new URL(pathname, origin);
    if (target) url.searchParams.set("guest", target);
    return url.toString();
  }, [guestName]);

  return {
    guestName,
    updateGuestName,
    buildShareLink,
  };
}
