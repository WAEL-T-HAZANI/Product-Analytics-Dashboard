import { useState, useMemo } from "react";
import { ArrowUpDown, Search, Filter } from "lucide-react";
import { Card } from "../common/Card";
import { Input } from "../common/Input";
import { Select } from "../common/Select";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { Skeleton } from "../common/Skeleton";
import { EmptyState } from "../common/EmptyState";
import { ErrorState } from "../common/ErrorState";
import { useUsers } from "../../api/endpoints";
import { useDebounce } from "../../hooks/useDebounce";
import { formatDate } from "../../utils/formatDate";
import { useUIStore } from "../../state/uiStore";
import type { User, UserStatus, UserPlan } from "../../mock/types";

interface UsersTableProps {
  onUserClick: (user: User) => void;
}

export function UsersTable({ onUserClick }: UsersTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "">("");
  const [planFilter, setPlanFilter] = useState<UserPlan | "">("");
  const [sort, setSort] = useState<string>("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 300);
  const usersTablePageSize = useUIStore((state) => state.usersTablePageSize);

  const { data, isLoading, error, refetch } = useUsers({
    page,
    pageSize: usersTablePageSize,
    search: debouncedSearch || undefined,
    status: statusFilter || undefined,
    plan: planFilter || undefined,
    sort,
    order,
  });

  const handleSort = (field: string) => {
    if (sort === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSort(field);
      setOrder("asc");
    }
  };

  const SortButton = ({
    field,
    children,
  }: {
    field: string;
    children: React.ReactNode;
  }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 hover:text-accent transition-colors"
    >
      {children}
      <ArrowUpDown className="w-3 h-3" />
    </button>
  );

  if (error) {
    return (
      <Card>
        <ErrorState onRetry={() => refetch()} />
      </Card>
    );
  }

  return (
    <Card padding="none">
      {/* Filters */}
      <div className="p-4 border-b border-border space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <Input
                type="search"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as UserStatus | "")}
            options={[
              { value: "", label: "All Status" },
              { value: "active", label: "Active" },
              { value: "invited", label: "Invited" },
              { value: "suspended", label: "Suspended" },
            ]}
            className="w-full md:w-48"
          />
          <Select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value as UserPlan | "")}
            options={[
              { value: "", label: "All Plans" },
              { value: "free", label: "Free" },
              { value: "pro", label: "Pro" },
              { value: "business", label: "Business" },
            ]}
            className="w-full md:w-48"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : !data || data.users.length === 0 ? (
          <EmptyState
            title="No users found"
            description="Try adjusting your filters to see more results."
          />
        ) : (
          <table className="w-full">
            <thead className="bg-surface-elevated">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <SortButton field="name">Name</SortButton>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <SortButton field="email">Email</SortButton>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <SortButton field="createdAt">Created</SortButton>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <SortButton field="lastActiveAt">Last Active</SortButton>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.users.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => onUserClick(user)}
                  className="hover:bg-surface-elevated cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-sm font-medium">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-text">
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-muted">
                    {user.email}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge variant="default">{user.plan}</Badge>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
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
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-muted">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-muted">
                    {formatDate(user.lastActiveAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {data && data.total > 0 && (
        <div className="p-4 border-t border-border flex items-center justify-between">
          <p className="text-sm text-muted">
            Showing {(page - 1) * usersTablePageSize + 1} to{" "}
            {Math.min(page * usersTablePageSize, data.total)} of {data.total}{" "}
            users
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPage((p) => p + 1)}
              disabled={page * usersTablePageSize >= data.total}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
