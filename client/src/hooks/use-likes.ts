import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useLikes() {
  return useQuery({
    queryKey: [api.likes.get.path],
    queryFn: async () => {
      const res = await fetch(api.likes.get.path);
      if (!res.ok) throw new Error("Failed to fetch likes");
      return api.likes.get.responses[200].parse(await res.json());
    },
  });
}

export function useIncrementLike() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.likes.increment.path, {
        method: api.likes.increment.method,
      });
      if (!res.ok) throw new Error("Failed to increment like");
      return api.likes.increment.responses[200].parse(await res.json());
    },
    // Optimistic update could go here, but for simplicity we invalidate
    onSuccess: (data) => {
      queryClient.setQueryData([api.likes.get.path], data);
    },
  });
}
