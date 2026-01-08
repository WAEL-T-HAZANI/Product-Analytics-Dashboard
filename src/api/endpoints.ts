import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import type {
  DateRange,
  MetricType,
  UsersParams,
  UsersResponse,
  Activity,
} from "../mock/types";
import * as api from "./mockServer";

// Helper to serialize dateRange for query keys
function serializeDateRange(dateRange: DateRange) {
  // Normalize dates and use timestamps to ensure unique keys
  const start =
    dateRange.start instanceof Date
      ? Math.floor(dateRange.start.getTime() / 1000) * 1000 // Round to seconds for consistency
      : Math.floor(new Date(dateRange.start).getTime() / 1000) * 1000;
  const end =
    dateRange.end instanceof Date
      ? Math.floor(dateRange.end.getTime() / 1000) * 1000
      : Math.floor(new Date(dateRange.end).getTime() / 1000) * 1000;
  return `${start}-${end}`;
}

// Query keys
export const queryKeys = {
  overview: (dateRange: DateRange) => [
    "overview",
    serializeDateRange(dateRange),
  ],
  timeseries: (metric: MetricType, dateRange: DateRange) => [
    "timeseries",
    metric,
    serializeDateRange(dateRange),
  ],
  funnel: (dateRange: DateRange) => ["funnel", serializeDateRange(dateRange)],
  channels: (dateRange: DateRange) => [
    "channels",
    serializeDateRange(dateRange),
  ],
  activities: (type?: string, cursor?: string) => ["activities", type, cursor],
  users: (params: UsersParams) => ["users", params],
  user: (id: string) => ["user", id],
};

// Hooks
export function useOverviewMetrics(dateRange: DateRange) {
  return useQuery({
    queryKey: queryKeys.overview(dateRange),
    queryFn: () => api.getOverviewMetrics(dateRange),
    staleTime: 0,
    gcTime: 0, // Don't cache, always fetch fresh (v5 uses gcTime instead of cacheTime)
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.start && !!dateRange?.end,
  });
}

export function useTimeseries(metric: MetricType, dateRange: DateRange) {
  return useQuery({
    queryKey: queryKeys.timeseries(metric, dateRange),
    queryFn: () => api.getTimeseries(metric, dateRange),
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.start && !!dateRange?.end,
  });
}

export function useFunnel(dateRange: DateRange) {
  return useQuery({
    queryKey: queryKeys.funnel(dateRange),
    queryFn: () => api.getFunnel(dateRange),
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.start && !!dateRange?.end,
  });
}

export function useChannels(dateRange: DateRange) {
  return useQuery({
    queryKey: queryKeys.channels(dateRange),
    queryFn: () => api.getChannels(dateRange),
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    enabled: !!dateRange?.start && !!dateRange?.end,
  });
}

export function useActivities(type?: string) {
  return useInfiniteQuery<
    { activities: Activity[]; nextCursor?: string },
    Error
  >({
    queryKey: queryKeys.activities(type),
    queryFn: ({ pageParam }) =>
      api.getActivity({
        type: type as any,
        cursor: pageParam as string | undefined,
        limit: 20,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 30000,
  });
}

export function useUsers(params: UsersParams) {
  return useQuery<UsersResponse, Error>({
    queryKey: queryKeys.users(params),
    queryFn: () => api.getUsers(params),
    staleTime: 30000,
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: () => api.getUserById(id),
    enabled: !!id,
    staleTime: 30000,
  });
}

export function useSuspendUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.suspendUser,
    onMutate: async (userId) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: queryKeys.user(userId) });

      // Snapshot previous value
      const previousUser = queryClient.getQueryData(queryKeys.user(userId));

      // Optimistically update
      queryClient.setQueryData(queryKeys.user(userId), (old: any) => {
        if (!old) return old;
        return { ...old, status: "suspended" };
      });

      // Also update in users list
      queryClient.setQueriesData({ queryKey: ["users"] }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          users: old.users.map((u: any) =>
            u.id === userId ? { ...u, status: "suspended" } : u
          ),
        };
      });

      return { previousUser };
    },
    onError: (err, userId, context) => {
      void err;
      // Rollback on error
      if (context?.previousUser) {
        queryClient.setQueryData(queryKeys.user(userId), context.previousUser);
      }
    },
    onSettled: (data, error, userId) => {
      void data;
      void error;
      queryClient.invalidateQueries({ queryKey: queryKeys.user(userId) });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useReactivateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.reactivateUser,
    onMutate: async (userId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.user(userId) });

      const previousUser = queryClient.getQueryData(queryKeys.user(userId));

      queryClient.setQueryData(queryKeys.user(userId), (old: any) => {
        if (!old) return old;
        return { ...old, status: "active" };
      });

      queryClient.setQueriesData({ queryKey: ["users"] }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          users: old.users.map((u: any) =>
            u.id === userId ? { ...u, status: "active" } : u
          ),
        };
      });

      return { previousUser };
    },
    onError: (err, userId, context) => {
      void err;
      if (context?.previousUser) {
        queryClient.setQueryData(queryKeys.user(userId), context.previousUser);
      }
    },
    onSettled: (data, error, userId) => {
      void data;
      void error;
      queryClient.invalidateQueries({ queryKey: queryKeys.user(userId) });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useSaveSettings() {
  return useMutation({
    mutationFn: api.saveSettings,
  });
}
