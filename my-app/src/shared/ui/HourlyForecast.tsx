import { useMemo } from "react";
import type { ForecastItem } from "../api/types";

interface HourlyForecastProps {
  forecast: ForecastItem[];
}

export const HourlyForecast = ({ forecast }: HourlyForecastProps) => {
  // OpenWeatherMap API는 이미 현재 시간 이후의 예보만 제공하므로
  // 첫 8개 항목만 표시 (약 24시간, 3시간 간격)
  const hourlyData = useMemo(() => {
    if (!forecast || forecast.length === 0) {
      return [];
    }

    console.log("📊 HourlyForecast - 전체 forecast 개수:", forecast.length);
    console.log("📊 HourlyForecast - 첫 번째 항목:", {
      dt: forecast[0].dt,
      dt_txt: forecast[0].dt_txt,
      date: new Date(forecast[0].dt * 1000).toLocaleString("ko-KR"),
    });

    // 첫 8개 항목만 가져오기 (약 24시간)
    const filtered = forecast.slice(0, 8);

    console.log("📊 HourlyForecast - 필터링 후 개수:", filtered.length);
    if (filtered.length > 0) {
      console.log("📊 HourlyForecast - 첫 번째 필터링된 항목:", {
        dt: filtered[0].dt,
        dt_txt: filtered[0].dt_txt,
        date: new Date(filtered[0].dt * 1000).toLocaleString("ko-KR"),
      });
    }

    return filtered;
  }, [forecast]);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!forecast || forecast.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span>⏰</span> 시간대별 기온
        </h3>
        <p className="text-gray-500">예보 정보가 없습니다.</p>
      </div>
    );
  }

  if (hourlyData.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span>⏰</span> 시간대별 기온
        </h3>
        <p className="text-gray-500">오늘의 시간대별 예보 정보가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8">
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>⏰</span> 시간대별 기온
      </h3>
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-4 min-w-max">
          {hourlyData.map((item) => {
            const weatherIcon = item.weather[0]?.icon;
            const temp = Math.round(item.main.temp);
            const time = formatTime(item.dt);

            return (
              <div
                key={item.dt}
                className="flex flex-col items-center min-w-[90px] bg-gradient-to-b from-blue-50 to-white rounded-xl p-4 border border-blue-100 hover:shadow-md transition-shadow"
              >
                <p className="text-sm font-medium text-gray-600 mb-3">{time}</p>
                {weatherIcon && (
                  <div className="mb-2">
                    <img
                      src={`https://openweathermap.org/img/wn/${weatherIcon}.png`}
                      alt={item.weather[0]?.description}
                      className="w-12 h-12"
                    />
                  </div>
                )}
                <p className="text-2xl font-bold text-gray-800 mb-1">{temp}°</p>
                <p className="text-xs text-gray-500">
                  {Math.round(item.main.temp_min)}° / {Math.round(item.main.temp_max)}°
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
