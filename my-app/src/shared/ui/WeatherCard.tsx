import type { CurrentWeather } from "../api/types";

interface WeatherCardProps {
  weather: CurrentWeather;
  locationName?: string;
}

export const WeatherCard = ({ weather, locationName }: WeatherCardProps) => {
  const temp = Math.round(weather.main.temp);
  const tempMin = Math.round(weather.main.temp_min);
  const tempMax = Math.round(weather.main.temp_max);
  const weatherIcon = weather.weather[0]?.icon;
  const weatherDescription = weather.weather[0]?.description;

  // 날씨에 따른 배경 그라데이션
  const getWeatherGradient = () => {
    const main = weather.weather[0]?.main?.toLowerCase() || "";
    if (main.includes("clear") || main.includes("sun")) {
      return "from-yellow-400 via-orange-300 to-pink-300";
    } else if (main.includes("cloud")) {
      return "from-gray-400 via-gray-300 to-gray-200";
    } else if (main.includes("rain")) {
      return "from-blue-500 via-blue-400 to-indigo-400";
    } else if (main.includes("snow")) {
      return "from-blue-200 via-blue-100 to-white";
    }
    return "from-blue-400 via-blue-300 to-indigo-300";
  };

  return (
    <div className={`bg-gradient-to-br ${getWeatherGradient()} rounded-2xl shadow-xl p-6 md:p-8 text-white relative overflow-hidden`}>
      {/* 배경 장식 */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>

      <div className="relative z-10">
        {/* 위치 및 날씨 설명 */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-1 drop-shadow-lg">{locationName || weather.name}</h2>
            <p className="text-white/90 capitalize text-lg">{weatherDescription}</p>
          </div>
          {weatherIcon && (
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <img
                src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`}
                alt={weatherDescription}
                className="w-16 h-16 md:w-20 md:h-20"
              />
            </div>
          )}
        </div>

        {/* 온도 */}
        <div className="mb-6">
          <div className="text-7xl md:text-8xl font-bold mb-2 drop-shadow-lg">{temp}°</div>
          <div className="flex gap-4 text-lg text-white/90">
            <span className="flex items-center gap-1">
              <span>↑</span> 최고 {tempMax}°
            </span>
            <span className="flex items-center gap-1">
              <span>↓</span> 최저 {tempMin}°
            </span>
          </div>
        </div>

        {/* 상세 정보 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/20 backdrop-blur-sm rounded-xl p-4">
          <div className="text-center">
            <div className="text-white/80 text-sm mb-1">체감온도</div>
            <div className="text-xl font-bold">{Math.round(weather.main.feels_like)}°</div>
          </div>
          <div className="text-center">
            <div className="text-white/80 text-sm mb-1">습도</div>
            <div className="text-xl font-bold">{weather.main.humidity}%</div>
          </div>
          <div className="text-center">
            <div className="text-white/80 text-sm mb-1">풍속</div>
            <div className="text-xl font-bold">{weather.wind.speed} m/s</div>
          </div>
          <div className="text-center">
            <div className="text-white/80 text-sm mb-1">기압</div>
            <div className="text-xl font-bold">{weather.main.pressure} hPa</div>
          </div>
        </div>
      </div>
    </div>
  );
};
