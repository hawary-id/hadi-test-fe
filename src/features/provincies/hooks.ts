import { useQuery } from "@tanstack/react-query";
import { provinceApi } from "./api";

export function useAllProvinces() {
  return useQuery({
    queryKey: ["provincies"],
    queryFn: () => provinceApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}
