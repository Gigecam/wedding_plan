import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useWeddingStore } from "@/lib/store";

// 记录页面访问
export function useVisitTracker(label: string) {
  const location = useLocation();
  const recordVisit = useWeddingStore((s) => s.recordVisit);

  useEffect(() => {
    recordVisit(location.pathname, label);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
}
