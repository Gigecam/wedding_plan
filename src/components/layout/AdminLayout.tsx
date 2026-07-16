import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Users, Armchair, BarChart3, Settings, LogOut, Heart, Image } from "lucide-react";
import { useWeddingStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const adminNav = [
  { to: "/admin/guests", label: "宾客管理", icon: Users },
  { to: "/admin/seating", label: "席位安排", icon: Armchair },
  { to: "/admin/photos", label: "照片墙", icon: Image },
  { to: "/admin/stats", label: "访问统计", icon: BarChart3 },
  { to: "/admin/settings", label: "网站设置", icon: Settings },
];

export default function AdminLayout() {
  const settings = useWeddingStore((s) => s.settings);
  const logout = useWeddingStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* 侧边栏 */}
      <aside className="border-b border-cream-300/60 bg-cream-50/80 backdrop-blur md:w-60 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between p-4 md:block md:p-6">
          <div>
            <p className="flex items-center gap-2 font-display text-lg font-medium text-ink-900">
              <Heart size={16} className="text-blush-300" />
              婚礼后台
            </p>
            <p className="mt-1 font-display text-xs italic text-gold-400">
              {settings.coupleNames}
            </p>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:gap-1 md:overflow-visible md:p-3">
          {adminNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 font-display text-sm transition",
                  isActive
                    ? "bg-ink-900 text-cream-100 shadow-soft"
                    : "text-ink-700 hover:bg-cream-200",
                )
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 font-display text-sm text-ink-700 transition hover:bg-cream-200"
          >
            <LogOut size={16} />
            退出登录
          </button>
        </nav>
        <div className="hidden px-6 pb-6 md:block">
          <NavLink
            to="/"
            className="font-display text-xs text-gold-400 transition hover:text-gold-300"
          >
            ← 返回宾客页
          </NavLink>
        </div>
      </aside>

      {/* 内容区 */}
      <main className="flex-1 overflow-x-hidden p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
