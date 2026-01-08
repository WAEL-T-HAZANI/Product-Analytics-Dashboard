import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "../common/Card";
import { Button } from "../common/Button";
import { Badge } from "../common/Badge";
import { Skeleton } from "../common/Skeleton";
import { ErrorState } from "../common/ErrorState";
import {
  useUser,
  useSuspendUser,
  useReactivateUser,
} from "../../api/endpoints";
import { useUIStore } from "../../state/uiStore";
import { formatDateTime } from "../../utils/formatDate";

interface UserDrawerProps {
  userId: string | null;
  onClose: () => void;
}

export function UserDrawer({ userId, onClose }: UserDrawerProps) {
  const { data: user, isLoading, error } = useUser(userId || "");
  const suspendUser = useSuspendUser();
  const reactivateUser = useReactivateUser();
  const { addToast } = useUIStore();

  const handleSuspend = async () => {
    if (!userId) return;
    try {
      await suspendUser.mutateAsync(userId);
      addToast({ type: "success", message: "User suspended successfully" });
    } catch (err) {
      addToast({ type: "error", message: "Failed to suspend user" });
    }
  };

  const handleReactivate = async () => {
    if (!userId) return;
    try {
      await reactivateUser.mutateAsync(userId);
      addToast({ type: "success", message: "User reactivated successfully" });
    } catch (err) {
      addToast({ type: "error", message: "Failed to reactivate user" });
    }
  };

  if (!userId) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex"
        onClick={onClose}
      >
        <div
          className="w-80 bg-black/50 flex-1"
          onClick={(e) => e.stopPropagation()}
        />
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-surface border-l border-border overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-surface border-b border-border p-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text">User Details</h2>
            <button
              onClick={onClose}
              className="text-muted hover:text-text transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-6">
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
            ) : error ? (
              <ErrorState onRetry={() => {}} />
            ) : user ? (
              <>
                <Card>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-white text-2xl font-medium">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text">
                        {user.name}
                      </h3>
                      <p className="text-sm text-muted">{user.email}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-muted mb-1">Plan</p>
                      <Badge variant="default">{user.plan}</Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted mb-1">Status</p>
                      <Badge
                        variant={
                          user.status === "active"
                            ? "success"
                            : user.status === "suspended"
                            ? "error"
                            : "warning"
                        }
                      >
                        {user.status}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted mb-1">Created</p>
                      <p className="text-sm text-text">
                        {formatDateTime(user.createdAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted mb-1">Last Active</p>
                      <p className="text-sm text-text">
                        {formatDateTime(user.lastActiveAt)}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h4 className="text-sm font-semibold text-text mb-4">
                    Activity Timeline
                  </h4>
                  <div className="space-y-3">
                    <div className="text-sm text-muted">
                      Recent activity will appear here
                    </div>
                  </div>
                </Card>

                <div className="flex gap-2">
                  {user.status === "active" ? (
                    <Button
                      variant="danger"
                      onClick={handleSuspend}
                      disabled={suspendUser.isPending}
                      className="flex-1"
                    >
                      Suspend User
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={handleReactivate}
                      disabled={reactivateUser.isPending}
                      className="flex-1"
                    >
                      Reactivate User
                    </Button>
                  )}
                </div>
              </>
            ) : null}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
