import { useEffect } from "react";
import { X } from "lucide-react";
import { useUIStore } from "../../state/uiStore";
import { cn } from "../../utils/cn";

export function ToastProvider() {
  const { toasts, removeToast } = useUIStore();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && toasts.length > 0) {
        removeToast(toasts[toasts.length - 1].id);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [toasts, removeToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
      {toasts.map((toast) => {
        const variantClasses = {
          success: "bg-green-500/10 border-green-500/20 text-green-400",
          error: "bg-red-500/10 border-red-500/20 text-red-400",
          info: "bg-blue-500/10 border-blue-500/20 text-blue-400",
          warning: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
        };

        return (
          <div
            key={toast.id}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg bg-surface",
              variantClasses[toast.type]
            )}
            role="alert"
          >
            <p className="flex-1 text-sm font-medium">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-muted hover:text-text transition-colors"
              aria-label="Close toast"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
