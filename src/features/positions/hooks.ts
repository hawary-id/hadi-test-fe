import { useQuery } from "@tanstack/react-query";
import { PositionApi } from "./api";

export function useAllPositions() {
  return useQuery({
    queryKey: ["position"],
    queryFn: () => PositionApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}
