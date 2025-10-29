import { useState } from "react";
import AppCard from "./components/AppCard";
import AppHeader from "./components/AppHeader";
import AppSidebar from "./components/AppSidebar";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="font-[HelveticaNeue] overflow-x-hidden">
      <AppHeader onToggleSidebar={toggleSidebar} />
      <AppSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <main>
        <AppCard />
      </main>

      <footer className="flex justify-center py-6.5 text-xs font-medium text-neutral-500">
        © 2025 Nike, Inc. All Rights Reserved
      </footer>
    </div>
  );
}
