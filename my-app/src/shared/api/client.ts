import axios from "axios";
import { API_CONFIG } from "../config/api";

// 디버깅: API 키 확인
console.log("🔑 API 클라이언트 설정:");
console.log("API_KEY 길이:", API_CONFIG.API_KEY.length);
console.log("API_KEY 앞 8자리:", API_CONFIG.API_KEY.substring(0, 8) + "...");
console.log("API_KEY 마지막 4자리:", "..." + API_CONFIG.API_KEY.substring(API_CONFIG.API_KEY.length - 4));

// Axios 인스턴스 생성
export const weatherApiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  params: {
    appid: API_CONFIG.API_KEY,
    units: "metric", // 섭씨 온도
    lang: "kr", // 한국어
  },
});

// 요청 인터셉터로 실제 전송되는 파라미터 확인
weatherApiClient.interceptors.request.use((config) => {
  const appid = config.params?.appid || "";
  console.log("📤 API 요청:", {
    url: config.url,
    baseURL: config.baseURL,
    appid: appid ? appid.substring(0, 8) + "..." : "없음",
    appidLength: appid.length,
    appidFull: appid, // 전체 API 키 확인 (디버깅용)
    appidHasSpaces: appid.includes(" "),
    appidHasQuotes: appid.includes('"') || appid.includes("'"),
  });
  return config;
});

// 지오코딩용 클라이언트
export const geoApiClient = axios.create({
  baseURL: API_CONFIG.GEO_URL,
  params: {
    appid: API_CONFIG.API_KEY,
    limit: 5,
  },
});
