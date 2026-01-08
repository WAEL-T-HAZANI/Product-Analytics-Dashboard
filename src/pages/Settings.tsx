import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageShell } from "../components/layout/PageShell";
import { Card } from "../components/common/Card";
import { Button } from "../components/common/Button";
import { Input } from "../components/common/Input";
import { Select } from "../components/common/Select";
import { useSaveSettings } from "../api/endpoints";
import { useUIStore } from "../state/uiStore";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
});

const securitySchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ProfileFormData = z.infer<typeof profileSchema>;
type SecurityFormData = z.infer<typeof securitySchema>;

export function Settings() {
  const { addToast, openConfirmDialog } = useUIStore();
  const saveSettings = useSaveSettings();

  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "Admin User",
      email: "admin@pulsemetrics.com",
    },
  });

  const securityForm = useForm<SecurityFormData>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weeklyReport: false,
  });

  const [billingPlan, setBillingPlan] = useState("pro");

  const handleProfileSubmit = async (data: ProfileFormData) => {
    try {
      await saveSettings.mutateAsync({ profile: data });
      addToast({ type: "success", message: "Profile updated successfully" });
    } catch (err) {
      addToast({ type: "error", message: "Failed to update profile" });
    }
  };

  const handleSecuritySubmit = async (data: SecurityFormData) => {
    try {
      await saveSettings.mutateAsync({ security: data });
      addToast({ type: "success", message: "Password changed successfully" });
      securityForm.reset();
    } catch (err) {
      addToast({ type: "error", message: "Failed to change password" });
    }
  };

  const handleDeleteWorkspace = () => {
    openConfirmDialog(
      "Delete Workspace",
      "Are you sure you want to delete this workspace? This action cannot be undone.",
      () => {
        addToast({
          type: "error",
          message: "Workspace deletion is not implemented in this demo.",
        });
      }
    );
  };

  return (
    <PageShell
      title="Settings"
      description="Manage your account and preferences"
    >
      <div className="space-y-6 max-w-3xl">
        {/* Profile */}
        <Card>
          <h2 className="text-lg font-semibold text-text mb-4">Profile</h2>
          <form
            onSubmit={profileForm.handleSubmit(handleProfileSubmit)}
            className="space-y-4"
          >
            <Input
              label="Name"
              {...profileForm.register("name")}
              error={profileForm.formState.errors.name?.message}
            />
            <Input
              label="Email"
              type="email"
              {...profileForm.register("email")}
              error={profileForm.formState.errors.email?.message}
            />
            <div className="flex gap-3">
              <Button
                type="submit"
                variant="primary"
                disabled={
                  saveSettings.isPending || !profileForm.formState.isDirty
                }
              >
                Save Changes
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => profileForm.reset()}
                disabled={!profileForm.formState.isDirty}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>

        {/* Security */}
        <Card>
          <h2 className="text-lg font-semibold text-text mb-4">Security</h2>
          <form
            onSubmit={securityForm.handleSubmit(handleSecuritySubmit)}
            className="space-y-4"
          >
            <Input
              label="Current Password"
              type="password"
              {...securityForm.register("currentPassword")}
              error={securityForm.formState.errors.currentPassword?.message}
            />
            <Input
              label="New Password"
              type="password"
              {...securityForm.register("newPassword")}
              error={securityForm.formState.errors.newPassword?.message}
            />
            <Input
              label="Confirm New Password"
              type="password"
              {...securityForm.register("confirmPassword")}
              error={securityForm.formState.errors.confirmPassword?.message}
            />
            <Button
              type="submit"
              variant="primary"
              disabled={saveSettings.isPending}
            >
              Change Password
            </Button>
          </form>
        </Card>

        {/* Notifications */}
        <Card>
          <h2 className="text-lg font-semibold text-text mb-4">
            Notifications
          </h2>
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text capitalize">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    {key === "email" && "Receive email notifications"}
                    {key === "push" && "Receive push notifications"}
                    {key === "weeklyReport" && "Get weekly summary reports"}
                  </p>
                </div>
                <button
                  onClick={() =>
                    setNotifications((prev) => ({ ...prev, [key]: !value }))
                  }
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    value ? "bg-accent" : "bg-surface-elevated"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      value ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* Billing */}
        <Card>
          <h2 className="text-lg font-semibold text-text mb-4">Billing Plan</h2>
          <Select
            label="Current Plan"
            value={billingPlan}
            onChange={(e) => setBillingPlan(e.target.value)}
            options={[
              { value: "free", label: "Free" },
              { value: "pro", label: "Pro" },
              { value: "business", label: "Business" },
            ]}
          />
          <p className="text-sm text-muted mt-2">
            Plan changes are for display only in this demo.
          </p>
        </Card>

        {/* Danger Zone */}
        <Card>
          <h2 className="text-lg font-semibold text-error mb-4">Danger Zone</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface-elevated rounded-md">
              <div>
                <p className="text-sm font-medium text-text">
                  Delete Workspace
                </p>
                <p className="text-xs text-muted mt-1">
                  Permanently delete this workspace and all associated data.
                </p>
              </div>
              <Button variant="danger" onClick={handleDeleteWorkspace}>
                Delete Workspace
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
