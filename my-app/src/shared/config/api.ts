// OpenWeatherMap API 설정
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "";

// 디버깅: 환경 변수 확인
console.log("🔍 환경 변수 확인:");
console.log("VITE_WEATHER_API_KEY:", import.meta.env.VITE_WEATHER_API_KEY ? "✅ 설정됨" : "❌ 없음");
console.log("API_KEY 길이:", API_KEY.length);
console.log("API_KEY 앞 8자리:", API_KEY.substring(0, 8) + "...");
console.log("API_KEY 전체:", API_KEY); // 전체 키 확인 (디버깅용)
console.log("API_KEY에 공백 포함:", API_KEY.includes(" "));
console.log("API_KEY에 따옴표 포함:", API_KEY.includes('"') || API_KEY.includes("'"));
console.log("API_KEY trim 후 길이:", API_KEY.trim().length);

// API 키 검증
if (!API_KEY) {
  console.error("⚠️ VITE_WEATHER_API_KEY가 설정되지 않았습니다.");
  console.error("프로젝트 루트에 .env 파일을 생성하고 다음을 추가하세요:");
  console.error("VITE_WEATHER_API_KEY=your_api_key_here");
  console.error("⚠️ .env 파일 수정 후 개발 서버를 재시작해야 합니다!");
} else if (API_KEY.length < 20) {
  console.warn("⚠️ API 키가 너무 짧습니다. 올바른 API 키인지 확인해주세요.");
}

export const API_CONFIG = {
  BASE_URL: "https://api.openweathermap.org/data/2.5",
  GEO_URL: "https://api.openweathermap.org/geo/1.0",
  API_KEY,
} as const;

// 공공데이터포털 기상청 API 설정 (대안)
export const KMA_API_CONFIG = {
  BASE_URL: "http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0",
  API_KEY: import.meta.env.VITE_KMA_API_KEY || "",
} as const;
