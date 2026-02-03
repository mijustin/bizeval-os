import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const navItems = [
  { path: "/", label: "Dashboard", icon: "\u{1F4CA}" },
  { path: "/compare", label: "Compare", icon: "\u2696\uFE0F" },
  { path: "/archive", label: "Archive", icon: "\u{1F4E6}" },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r bg-[var(--color-card)] flex flex-col flex-shrink-0">
        <div className="p-6 border-b">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold">BizEval OS</span>
          </Link>
          <p className="text-xs text-[var(--color-muted-foreground)] mt-1">Business Opportunity Evaluator</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                location.pathname === item.path
                  ? "bg-[var(--color-accent)] text-[var(--color-accent-foreground)]"
                  : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)]"
              )}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t text-xs text-[var(--color-muted-foreground)]">
          Powered by Claude Code
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
