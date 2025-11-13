import { useQuery } from "@tanstack/react-query";
import { employeeApi } from "./api";

export function useAllEmployees() {
  return useQuery({
    queryKey: ["employees"],
    queryFn: () => employeeApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}
