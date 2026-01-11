import type { CurrentWeather } from '../api/types';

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

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {locationName || weather.name}
          </h2>
          <p className="text-sm text-gray-500 capitalize">{weatherDescription}</p>
        </div>
        {weatherIcon && (
          <img
            src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`}
            alt={weatherDescription}
            className="w-20 h-20"
          />
        )}
      </div>

      <div className="mb-4">
        <div className="text-5xl font-bold text-gray-800 mb-2">{temp}°</div>
        <div className="flex gap-4 text-sm text-gray-600">
          <span>최고: {tempMax}°</span>
          <span>최저: {tempMin}°</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-500">체감온도</span>
          <p className="font-semibold">{Math.round(weather.main.feels_like)}°</p>
        </div>
        <div>
          <span className="text-gray-500">습도</span>
          <p className="font-semibold">{weather.main.humidity}%</p>
        </div>
        <div>
          <span className="text-gray-500">풍속</span>
          <p className="font-semibold">{weather.wind.speed} m/s</p>
        </div>
        <div>
          <span className="text-gray-500">기압</span>
          <p className="font-semibold">{weather.main.pressure} hPa</p>
        </div>
      </div>
    </div>
  );
};
