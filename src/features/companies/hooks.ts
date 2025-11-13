import { useQuery } from "@tanstack/react-query";
import { companyApi } from "./api";

export function useAllCompanies() {
  return useQuery({
    queryKey: ["companies"],
    queryFn: () => companyApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}
