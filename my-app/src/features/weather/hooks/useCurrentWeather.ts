import { useQuery } from "@tanstack/react-query";
import { getCurrentWeather } from "@/shared/api";

/** 현재 위치 기준 */
export const useCurrentWeather = (lat: number | null, lon: number | null) => {
  return useQuery({
    queryKey: ["currentWeather", lat, lon],
    queryFn: () => {
      if (lat === null || lon === null) {
        throw new Error("위치 정보가 없습니다.");
      }
      return getCurrentWeather(lat, lon);
    },
    enabled: lat !== null && lon !== null,
    staleTime: 5 * 60 * 1000,
  });
};
