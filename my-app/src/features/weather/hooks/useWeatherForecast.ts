import { useQuery } from '@tanstack/react-query';
import { getWeatherForecast } from '@/shared/api';

export const useWeatherForecast = (lat: number | null, lon: number | null) => {
  return useQuery({
    queryKey: ['weatherForecast', lat, lon],
    queryFn: () => {
      if (lat === null || lon === null) {
        throw new Error('위치 정보가 없습니다.');
      }
      return getWeatherForecast(lat, lon);
    },
    enabled: lat !== null && lon !== null,
    staleTime: 5 * 60 * 1000, // 5분
  });
};
