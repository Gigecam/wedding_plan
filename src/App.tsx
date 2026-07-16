import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useWeddingStore } from "@/lib/store";
import GuestLayout from "@/components/layout/GuestLayout";
import AdminLayout from "@/components/layout/AdminLayout";

import Home from "@/pages/Home";
import Gallery from "@/pages/Gallery";
import Rsvp from "@/pages/Rsvp";
import Schedule from "@/pages/Schedule";
import Dresscode from "@/pages/Dresscode";
import Location from "@/pages/Location";
import Wishes from "@/pages/Wishes";
import Seat from "@/pages/Seat";
import MenuPage from "@/pages/Menu";
import Live from "@/pages/Live";
import Whisper from "@/pages/Whisper";

import Login from "@/pages/admin/Login";
import Guests from "@/pages/admin/Guests";
import Seating from "@/pages/admin/Seating";
import Photos from "@/pages/admin/Photos";
import Stats from "@/pages/admin/Stats";
import Settings from "@/pages/admin/Settings";

// 管理端鉴权守卫：未登录则展示登录页
function RequireAuth({ children }: { children: React.ReactNode }) {
  const authed = useWeddingStore((s) => s.adminAuthed);
  if (!authed) return <Login />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 宾客端 */}
        <Route element={<GuestLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/rsvp" element={<Rsvp />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/dresscode" element={<Dresscode />} />
          <Route path="/location" element={<Location />} />
          <Route path="/wishes" element={<Wishes />} />
          <Route path="/seat" element={<Seat />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/live" element={<Live />} />
          <Route path="/whisper" element={<Whisper />} />
        </Route>

        {/* 管理后台：未登录显示登录页，登录后进入后台布局 */}
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/admin/guests" replace />} />
          <Route path="guests" element={<Guests />} />
          <Route path="seating" element={<Seating />} />
          <Route path="photos" element={<Photos />} />
          <Route path="stats" element={<Stats />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
