import { useParams, useNavigate } from "react-router-dom";
import { useFavorites } from "@/features/favorites";
import { useCurrentWeather, useWeatherForecast } from "@/features/weather";
import { WeatherCard, HourlyForecast, LoadingSpinner, ErrorMessage } from "@/shared/ui";

export const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  const favorite = favorites.find((fav) => fav.id === id);

  // Hooks는 항상 같은 순서로 호출되어야 하므로 early return 전에 호출
  const {
    data: currentWeather,
    isLoading: weatherLoading,
    error: weatherError,
  } = useCurrentWeather(favorite?.lat ?? null, favorite?.lon ?? null);

  const { data: forecast, isLoading: forecastLoading } = useWeatherForecast(favorite?.lat ?? null, favorite?.lon ?? null);

  if (!favorite) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <ErrorMessage message="즐겨찾기 장소를 찾을 수 없습니다." />
          <button onClick={() => navigate("/")} className="mt-4 w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            홈으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* 헤더 */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">{favorite.alias}</h1>
              <p className="text-gray-600">{favorite.fullName}</p>
            </div>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all text-gray-800 font-medium"
            >
              ← 홈으로
            </button>
          </div>

          {/* 날씨 정보 */}
          {weatherLoading ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
              <LoadingSpinner />
            </div>
          ) : weatherError ? (
            <ErrorMessage message={weatherError instanceof Error ? weatherError.message : "날씨 정보를 가져올 수 없습니다."} />
          ) : currentWeather ? (
            <div className="space-y-6">
              <WeatherCard weather={currentWeather} locationName={favorite.alias} />

              {forecast && !forecastLoading && <HourlyForecast forecast={forecast.list} />}

              {forecastLoading && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
                  <LoadingSpinner />
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
