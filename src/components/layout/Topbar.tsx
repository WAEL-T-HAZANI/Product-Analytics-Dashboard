import { useState } from "react";
import { Search, Bell, Moon, Sun, Menu, ChevronDown } from "lucide-react";
import { useUIStore } from "../../state/uiStore";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { DateRangePicker } from "../dashboard/DateRangePicker";

export function Topbar() {
  const { theme, toggleTheme, setSidebarMobileOpen } = useUIStore();
  const [searchValue, setSearchValue] = useState("");

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left: Mobile menu + Search */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={() => setSidebarMobileOpen(true)}
            className="lg:hidden text-muted hover:text-text"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <Input
                type="search"
                placeholder="Search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Right: Date range, Theme, Notifications, User */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <DateRangePicker />
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 text-muted hover:text-text transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <button
            className="relative p-2 text-muted hover:text-text transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
          </button>

          <div className="flex items-center gap-2 pl-3 border-l border-border">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
            <button className="hidden md:flex items-center gap-1 text-sm text-text">
              Admin
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
