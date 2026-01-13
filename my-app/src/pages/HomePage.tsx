import { useState, useEffect, useMemo } from "react";
import { useGeolocation } from "@/features/geolocation";
import { useCurrentWeather, useWeatherForecast } from "@/features/weather";
import { useLocationSearch } from "@/features/search";
import { useFavorites } from "@/features/favorites";
import { WeatherCard, HourlyForecast, LoadingSpinner, ErrorMessage, SearchBar, FavoriteCard } from "@/shared/ui";
import { reverseGeocode } from "@/shared/api";
import { getKoreaDistricts } from "@/shared/lib";

export const HomePage = () => {
  const { latitude, longitude, error: geoError, loading: geoLoading } = useGeolocation();

  // 한국 행정구역 데이터 초기 로드
  useEffect(() => {
    getKoreaDistricts().catch((error) => {
      console.error("행정구역 데이터 로드 실패:", error);
    });
  }, []);

  // 검색 기능
  const {
    query,
    setQuery,
    districtResults,
    selectedLocation,
    isSearching: isSearchingLocation,
    error: searchError,
    selectLocation,
  } = useLocationSearch();

  // 즐겨찾기 기능
  const { favorites, addFavorite, removeFavorite, updateFavoriteAlias, isFavorite, canAddMore } = useFavorites();

  // 검색된 장소 또는 현재 위치 사용
  const currentLat = selectedLocation?.lat ?? latitude;
  const currentLon = selectedLocation?.lon ?? longitude;

  const { data: currentWeather, isLoading: weatherLoading, error: weatherError } = useCurrentWeather(currentLat, currentLon);

  const { data: forecast, isLoading: forecastLoading } = useWeatherForecast(currentLat, currentLon);

  // 위치 이름 가져오기
  const [locationName, setLocationName] = useState<string>("");

  // 검색된 장소가 있으면 검색된 장소명 사용, 없으면 현재 위치명 사용
  const displayLocationName = useMemo(() => {
    return selectedLocation?.fullName || locationName;
  }, [selectedLocation, locationName]);

  // 현재 위치의 이름 가져오기 (검색된 장소가 없을 때만)
  useEffect(() => {
    if (!selectedLocation && latitude && longitude && !locationName) {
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
  }, [latitude, longitude, selectedLocation, locationName]);

  // 위치 정보 로딩 중
  if (geoLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  // 위치 정보 에러
  if (geoError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <ErrorMessage message={geoError} />
        </div>
      </div>
    );
  }

  // 날씨 정보 로딩 중
  if (weatherLoading && !selectedLocation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">🌤️ 날씨 정보</h1>
              <p className="text-gray-600">REALTEETH 채용 과제</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
              <LoadingSpinner />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 날씨 정보 에러
  if (weatherError && !selectedLocation) {
    const errorMessage = weatherError instanceof Error ? weatherError.message : "날씨 정보를 가져올 수 없습니다. API 키를 확인해주세요.";

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <ErrorMessage message={errorMessage} onRetry={() => window.location.reload()} />
        </div>
      </div>
    );
  }

  // 날씨 정보 없음
  if (!currentWeather && !selectedLocation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <ErrorMessage message="날씨 정보를 찾을 수 없습니다." />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* 헤더 */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">🌤️ 날씨 정보</h1>
            <p className="text-gray-600">REALTEETH 채용과제</p>
          </div>

          {/* 검색 바 */}
          <div className="mb-6">
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              results={districtResults}
              onSelect={selectLocation}
              isLoading={isSearchingLocation}
            />
            {searchError && (
              <div className="mt-3">
                <ErrorMessage message={searchError} />
              </div>
            )}
          </div>

          {/* 즐겨찾기 목록 */}
          {favorites.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
                <span>⭐</span> 즐겨찾기
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favorites.map((favorite) => (
                  <FavoriteCard key={favorite.id} favorite={favorite} onRemove={removeFavorite} onUpdateAlias={updateFavoriteAlias} />
                ))}
              </div>
            </div>
          )}

          {/* 날씨 정보 표시 */}
          {currentWeather ? (
            <div className="space-y-6">
              <div className="relative">
                <WeatherCard weather={currentWeather} locationName={displayLocationName || currentWeather.name} />
                {/* 즐겨찾기 추가 버튼 */}
                {selectedLocation && (
                  <div className="absolute top-4 right-4">
                    {isFavorite(selectedLocation.lat, selectedLocation.lon) ? (
                      <div className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-medium flex items-center gap-2">
                        <span>⭐</span> 즐겨찾기에 추가됨
                      </div>
                    ) : canAddMore ? (
                      <button
                        onClick={() => {
                          try {
                            addFavorite({
                              name: selectedLocation.name,
                              alias: selectedLocation.fullName,
                              lat: selectedLocation.lat,
                              lon: selectedLocation.lon,
                              country: selectedLocation.country,
                              state: selectedLocation.state,
                              fullName: selectedLocation.fullName,
                            });
                            alert("즐겨찾기에 추가되었습니다!");
                          } catch (error) {
                            alert(error instanceof Error ? error.message : "즐겨찾기 추가에 실패했습니다.");
                          }
                        }}
                        className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                      >
                        <span>⭐</span> 즐겨찾기 추가
                      </button>
                    ) : (
                      <div className="px-4 py-2 bg-gray-200 text-gray-600 rounded-lg font-medium">즐겨찾기 최대 개수 도달</div>
                    )}
                  </div>
                )}
              </div>

              {forecast && !forecastLoading && <HourlyForecast forecast={forecast.list} />}

              {forecastLoading && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
                  <LoadingSpinner />
                </div>
              )}
            </div>
          ) : selectedLocation && !weatherLoading && !weatherError ? (
            <div className="mt-6">
              <ErrorMessage message="해당 장소의 정보가 제공되지 않습니다." />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
