import { useState, useMemo } from "react";
import { searchDistricts, parseDistrict } from "@/shared/lib";
import { searchLocation } from "@/shared/api";
import type { LocationSearchResult } from "@/entities/location/types";

export const useLocationSearch = () => {
  const [query, setQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<LocationSearchResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 한국 행정구역 검색 결과
  const districtResults = useMemo(() => {
    if (!query || query.trim().length === 0) {
      return [];
    }
    const results = searchDistricts(query, 50); // 검색 결과를 50개로 증가
    console.log("🔍 useLocationSearch - 검색어:", query, "결과:", results.length, "개");
    return results;
  }, [query]);

  // 장소 선택 시 OpenWeatherMap API로 좌표 조회
  const selectLocation = async (district: string) => {
    setIsSearching(true);
    setError(null);

    try {
      const parsed = parseDistrict(district);

      // OpenWeatherMap API로 좌표 검색
      // 여러 형식으로 검색 시도 (동 -> 구 -> 시 순서로 fallback)
      let results: Awaited<ReturnType<typeof searchLocation>> = [];
      let searchQueries: string[] = [];

      // 1. 전체 주소로 검색 (동이 있는 경우)
      if (parsed.dong && parsed.district && parsed.city) {
        // 형식: "청운동, 종로구, 서울특별시, South Korea"
        searchQueries.push(`${parsed.dong}, ${parsed.district}, ${parsed.city}, South Korea`);
        // 형식: "청운동, 종로구, 서울, South Korea" (특별시/광역시 제거)
        const cityName = parsed.city.replace(/특별시|광역시|특별자치시|특별자치도/g, "").trim();
        if (cityName !== parsed.city) {
          searchQueries.push(`${parsed.dong}, ${parsed.district}, ${cityName}, South Korea`);
        }
      }

      // 2. 구/군 + 시/도로 검색 (구가 있는 경우)
      if (parsed.district && parsed.city) {
        searchQueries.push(`${parsed.district}, ${parsed.city}, South Korea`);
        const cityName = parsed.city.replace(/특별시|광역시|특별자치시|특별자치도/g, "").trim();
        if (cityName !== parsed.city) {
          searchQueries.push(`${parsed.district}, ${cityName}, South Korea`);
        }
      }

      // 3. 시/도만으로 검색
      if (parsed.city) {
        searchQueries.push(`${parsed.city}, South Korea`);
        const cityName = parsed.city.replace(/특별시|광역시|특별자치시|특별자치도/g, "").trim();
        if (cityName !== parsed.city) {
          searchQueries.push(`${cityName}, South Korea`);
        }
      }

      // 4. 원본 형식도 시도 (하이픈 포함)
      searchQueries.push(`${parsed.fullName}, South Korea`);

      // 중복 제거
      searchQueries = [...new Set(searchQueries)];

      console.log("🔍 검색 쿼리 목록:", searchQueries);

      // 각 쿼리로 순차적으로 검색 시도
      for (const query of searchQueries) {
        try {
          const queryResults = await searchLocation(query);
          if (queryResults.length > 0) {
            // 한국(KR) 결과만 필터링
            const koreaResults = queryResults.filter((r) => r.country === "KR" || r.country === "South Korea");
            if (koreaResults.length > 0) {
              results = koreaResults;
              console.log("✅ 검색 성공:", query, "결과:", results.length, "개");
              break;
            }
          }
        } catch (err) {
          console.warn("검색 쿼리 실패:", query, err);
          continue;
        }
      }

      if (results.length === 0) {
        setError("해당 장소의 정보가 제공되지 않습니다.");
        setSelectedLocation(null);
        return;
      }

      // 첫 번째 결과 사용
      const result = results[0];
      const locationResult: LocationSearchResult = {
        name: parsed.fullName,
        lat: result.lat,
        lon: result.lon,
        country: result.country,
        state: result.state,
        fullName: parsed.fullName,
      };

      setSelectedLocation(locationResult);
      setQuery(parsed.fullName); // 검색어를 선택한 장소명으로 업데이트
    } catch (err) {
      console.error("장소 검색 실패:", err);
      setError("장소 검색 중 오류가 발생했습니다.");
      setSelectedLocation(null);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setSelectedLocation(null);
    setError(null);
  };

  return {
    query,
    setQuery,
    districtResults,
    selectedLocation,
    isSearching,
    error,
    selectLocation,
    clearSearch,
  };
};
