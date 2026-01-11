import { useState, useEffect } from "react";
import { useGeolocation } from "@/features/geolocation";
import { useCurrentWeather, useWeatherForecast } from "@/features/weather";
import { WeatherCard, HourlyForecast, LoadingSpinner, ErrorMessage } from "@/shared/ui";
import { reverseGeocode } from "@/shared/api";

export const HomePage = () => {
  const { latitude, longitude, error: geoError, loading: geoLoading } = useGeolocation();

  const { data: currentWeather, isLoading: weatherLoading, error: weatherError } = useCurrentWeather(latitude, longitude);

  const { data: forecast, isLoading: forecastLoading } = useWeatherForecast(latitude, longitude);

  // 위치 이름 가져오기
  const [locationName, setLocationName] = useState<string>("");

  useEffect(() => {
    if (latitude && longitude && !locationName) {
      reverseGeocode(latitude, longitude)
        .then((results) => {
          if (results.length > 0) {
            const result = results[0];
            // 한국어 이름 우선, 없으면 영어 이름
            const name = result.local_names?.ko || result.name;
            setLocationName(name);
          }
        })
        .catch(() => {
          // 에러 무시
        });
    }
  }, [latitude, longitude, locationName]);

  // 위치 정보 로딩 중
  if (geoLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <LoadingSpinner />
        <p className="text-center text-gray-600 mt-4">위치 정보를 가져오는 중...</p>
      </div>
    );
  }

  // 위치 정보 에러
  if (geoError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message={geoError} />
      </div>
    );
  }

  // 날씨 정보 로딩 중
  if (weatherLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <LoadingSpinner />
        <p className="text-center text-gray-600 mt-4">날씨 정보를 가져오는 중...</p>
      </div>
    );
  }

  // 날씨 정보 에러
  if (weatherError) {
    const errorMessage = weatherError instanceof Error ? weatherError.message : "날씨 정보를 가져올 수 없습니다. API 키를 확인해주세요.";

    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message={errorMessage} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  // 날씨 정보 없음
  if (!currentWeather) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message="날씨 정보를 찾을 수 없습니다." />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">현재 날씨</h1>

        <WeatherCard weather={currentWeather} locationName={locationName || currentWeather.name} />

        {forecast && !forecastLoading && <HourlyForecast forecast={forecast.list} />}

        {forecastLoading && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <LoadingSpinner />
          </div>
        )}
      </div>
    </div>
  );
};
