// 위치 엔티티 타입 정의

export interface Location {
  id: string;
  name: string;
  alias?: string; // 즐겨찾기 별칭
  lat: number;
  lon: number;
  country: string;
  state?: string;
  isFavorite?: boolean;
}

export interface LocationSearchResult {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
  fullName: string; // 표시용 전체 이름
}
