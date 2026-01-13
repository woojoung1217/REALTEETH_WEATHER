// OpenWeatherMap API 설정
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "";

// API 키 검증
if (!API_KEY) {
  console.error("⚠️ VITE_WEATHER_API_KEY가 설정되지 않았습니다.");
}

export const API_CONFIG = {
  BASE_URL: "https://api.openweathermap.org/data/2.5",
  GEO_URL: "https://api.openweathermap.org/geo/1.0",
  API_KEY,
} as const;
