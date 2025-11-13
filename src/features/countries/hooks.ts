import { useQuery } from "@tanstack/react-query";
import { countryApi } from "./api";

export function useAllCountries() {
  return useQuery({
    queryKey: ["countries"],
    queryFn: () => countryApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}
