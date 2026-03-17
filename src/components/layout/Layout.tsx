import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/": {
    title: "Dashboard",
    subtitle: "Welcome back, John. Here's what's happening today.",
  },
  "/analytics": {
    title: "Analytics",
    subtitle: "Detailed insights and performance metrics.",
  },
  "/projects": {
    title: "Projects",
    subtitle: "Manage and track your active projects.",
  },
  "/team": {
    title: "Team",
    subtitle: "Collaborate with your team members.",
  },
  "/settings": {
    title: "Settings",
    subtitle: "Manage your account preferences.",
  },
};

export default function Layout() {
  const location = useLocation();
  const page = pageTitles[location.pathname] ?? {
    title: "Nexus",
    subtitle: "",
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden md:flex md:shrink-0">
        <Sidebar />
      </div>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={page.title} subtitle={page.subtitle} />
        <main className="flex-1 overflow-y-auto">
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
