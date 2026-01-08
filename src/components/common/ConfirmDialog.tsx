import { useEffect } from "react";
import { X } from "lucide-react";
import { useUIStore } from "../../state/uiStore";
import { Button } from "./Button";
import { Card } from "./Card";

export function ConfirmDialog() {
  const { confirmDialog, closeConfirmDialog } = useUIStore();

  useEffect(() => {
    if (!confirmDialog.isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeConfirmDialog();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [confirmDialog.isOpen, closeConfirmDialog]);

  if (!confirmDialog.isOpen) return null;

  const handleConfirm = () => {
    if (confirmDialog.onConfirm) {
      confirmDialog.onConfirm();
    }
    closeConfirmDialog();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={closeConfirmDialog}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div
        className="w-full max-w-md mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <Card>
          <div className="flex items-start justify-between mb-4">
            <h2
              id="confirm-dialog-title"
              className="text-lg font-semibold text-text"
            >
              {confirmDialog.title}
            </h2>
            <button
              onClick={closeConfirmDialog}
              className="text-muted hover:text-text transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-muted mb-6">{confirmDialog.message}</p>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={closeConfirmDialog}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirm}>
              Confirm
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
