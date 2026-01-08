import { useState } from "react";
import { PageShell } from "../components/layout/PageShell";
import { UsersTable } from "../components/users/UsersTable";
import { UserDrawer } from "../components/users/UserDrawer";
import { SegmentsBar } from "../components/users/SegmentsBar";
import type { User } from "../mock/types";

export function Users() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const handleUserClick = (user: User) => {
    setSelectedUserId(user.id);
  };

  const handleCloseDrawer = () => {
    setSelectedUserId(null);
  };

  return (
    <PageShell title="Users" description="Manage and view all users">
      <div className="space-y-6">
        <SegmentsBar />
        <UsersTable onUserClick={handleUserClick} />
      </div>

      <UserDrawer userId={selectedUserId} onClose={handleCloseDrawer} />
    </PageShell>
  );
}
