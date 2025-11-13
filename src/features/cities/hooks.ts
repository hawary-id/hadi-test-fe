import { useQuery } from "@tanstack/react-query";
import { cityApi } from "./api";

export function useAllCities() {
  return useQuery({
    queryKey: ["cities"],
    queryFn: () => cityApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}
