import type { ForecastItem } from '../api/types';

interface HourlyForecastProps {
  forecast: ForecastItem[];
}

export const HourlyForecast = ({ forecast }: HourlyForecastProps) => {
  // 오늘 날짜의 시간대별 예보만 필터링 (최대 24시간)
  const today = new Date().toDateString();
  const hourlyData = forecast
    .filter((item) => {
      const itemDate = new Date(item.dt * 1000).toDateString();
      return itemDate === today;
    })
    .slice(0, 8); // 최대 8개 (24시간)

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (hourlyData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">시간대별 기온</h3>
        <p className="text-gray-500">오늘의 시간대별 예보 정보가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">시간대별 기온</h3>
      <div className="overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          {hourlyData.map((item) => {
            const weatherIcon = item.weather[0]?.icon;
            const temp = Math.round(item.main.temp);
            const time = formatTime(item.dt);

            return (
              <div
                key={item.dt}
                className="flex flex-col items-center min-w-[80px]"
              >
                <p className="text-sm text-gray-600 mb-2">{time}</p>
                {weatherIcon && (
                  <img
                    src={`https://openweathermap.org/img/wn/${weatherIcon}.png`}
                    alt={item.weather[0]?.description}
                    className="w-10 h-10 mb-2"
                  />
                )}
                <p className="text-lg font-semibold">{temp}°</p>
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
