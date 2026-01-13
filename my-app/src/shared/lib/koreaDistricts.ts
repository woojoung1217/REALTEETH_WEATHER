export type District = string;

// JSON 파일을 동적으로 로드
let koreaDistrictsCache: District[] | null = null;

/**
 * 한국 행정구역 데이터를 로드합니다.
 */
export const getKoreaDistricts = async (): Promise<District[]> => {
  if (koreaDistrictsCache) {
    return koreaDistrictsCache;
  }

  try {
    const response = await fetch("/korea_districts.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    koreaDistrictsCache = data as District[];
    console.log("✅ 한국 행정구역 데이터 로드 성공:", koreaDistrictsCache.length, "개");
    return koreaDistrictsCache;
  } catch (error) {
    console.error("❌ 한국 행정구역 데이터 로드 실패:", error);
    return [];
  }
};

/**
 * 동기 버전 (캐시된 데이터 사용)
 */
export const getKoreaDistrictsSync = (): District[] => {
  if (!koreaDistrictsCache) {
    console.warn("⚠️ 행정구역 데이터가 아직 로드되지 않았습니다.");
    return [];
  }
  return koreaDistrictsCache;
};

/**
 * 검색어로 매칭되는 행정구역을 검색합니다.
 * @param query 검색어 (시, 군, 구, 동 모두 검색 가능)
 * @param limit 최대 결과 개수 (기본값: 10)
 */
export const searchDistricts = (query: string, limit: number = 10): District[] => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  try {
    const districts = getKoreaDistrictsSync();
    if (districts.length === 0) {
      console.warn("⚠️ 행정구역 데이터가 비어있습니다. 데이터를 로드하는 중...");
      // 데이터가 없으면 빈 배열 반환 (나중에 로드되면 다시 검색)
      return [];
    }

    const normalizedQuery = query.trim().toLowerCase();
    console.log("🔍 검색어:", normalizedQuery, "전체 데이터 개수:", districts.length);

    // 검색어가 포함된 모든 행정구역 찾기
    const matches = districts.filter((district) => {
      const normalizedDistrict = district.toLowerCase();
      return normalizedDistrict.includes(normalizedQuery);
    });

    console.log("📋 검색 결과:", matches.length, "개");

    // 정렬: 정확히 일치하는 것 우선, 그 다음 부분 일치
    const sorted = matches.sort((a, b) => {
      const aLower = a.toLowerCase();
      const bLower = b.toLowerCase();

      // 정확히 일치하는 경우 우선
      if (aLower === normalizedQuery) return -1;
      if (bLower === normalizedQuery) return 1;

      // 시작 부분이 일치하는 경우 우선
      if (aLower.startsWith(normalizedQuery)) return -1;
      if (bLower.startsWith(normalizedQuery)) return 1;

      // 그 외는 알파벳 순
      return aLower.localeCompare(bLower);
    });

    const result = sorted.slice(0, limit);
    console.log("✅ 최종 검색 결과:", result.length, "개", result);
    return result;
  } catch (error) {
    console.error("❌ 검색 중 오류:", error);
    return [];
  }
};

/**
 * 행정구역 이름을 파싱하여 시/도, 구/군, 동 정보를 추출합니다.
 */
export const parseDistrict = (
  district: District
): {
  city?: string;
  district?: string;
  dong?: string;
  fullName: string;
} => {
  const parts = district.split("-");

  return {
    city: parts[0],
    district: parts[1],
    dong: parts[2],
    fullName: district,
  };
};
