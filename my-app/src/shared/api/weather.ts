import axios from "axios";
import { weatherApiClient, geoApiClient } from "./client";
import type { CurrentWeather, WeatherForecast, GeocodingResult } from "./types";
import { API_CONFIG } from "../config/api";

// 현재 날씨 조회
export const getCurrentWeather = async (lat: number, lon: number): Promise<CurrentWeather> => {
  console.log("🌤️ 날씨 정보 요청 시작:", { lat, lon });
  console.log("🔑 API 키 상태:", API_CONFIG.API_KEY ? `✅ 설정됨 (길이: ${API_CONFIG.API_KEY.length})` : "❌ 없음");

  if (!API_CONFIG.API_KEY) {
    throw new Error("API 키가 설정되지 않았습니다. .env 파일에 VITE_WEATHER_API_KEY를 추가해주세요.");
  }

  try {
    const response = await weatherApiClient.get<CurrentWeather>("/weather", {
      params: { lat, lon },
    });
    console.log("✅ 날씨 정보 조회 성공");
    return response.data;
  } catch (error) {
    console.error("❌ 날씨 정보 조회 실패:", error);

    if (axios.isAxiosError(error)) {
      console.error("에러 상세:", {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
      });

      if (error.response?.status === 401) {
        const errorData = error.response?.data as { cod?: number; message?: string } | undefined;
        const errorMessage = errorData?.message || "알 수 없는 오류";

        console.error("❌ 401 에러 상세:");
        console.error("에러 메시지:", errorMessage);
        console.error("API 키:", API_CONFIG.API_KEY.substring(0, 8) + "...");
        console.error("해결 방법:");
        console.error("1. 브라우저에서 직접 테스트:");
        console.error(
          `   https://api.openweathermap.org/data/2.5/weather?lat=37.5665&lon=126.9780&appid=${API_CONFIG.API_KEY}&units=metric`
        );
        console.error("2. https://openweathermap.org/api_keys 에서 API 키 상태 확인");
        console.error("3. API 키가 'Active' 상태인지 확인");
        console.error("4. 새로 발급한 경우 최대 10분 대기");
        console.error("5. 문제가 계속되면 새 API 키 재발급");

        throw new Error(`API 키가 유효하지 않습니다. (${errorMessage}) OpenWeatherMap에서 API 키를 확인해주세요.`);
      }
      if (error.response?.status === 404) {
        throw new Error("해당 위치의 날씨 정보를 찾을 수 없습니다.");
      }
      throw new Error(`날씨 정보를 가져오는 중 오류가 발생했습니다: ${error.message}`);
    }
    throw error;
  }
};

// 5일 예보 조회 (3시간 간격)
export const getWeatherForecast = async (lat: number, lon: number): Promise<WeatherForecast> => {
  if (!API_CONFIG.API_KEY) {
    throw new Error("API 키가 설정되지 않았습니다. .env 파일에 VITE_WEATHER_API_KEY를 추가해주세요.");
  }

  try {
    const response = await weatherApiClient.get<WeatherForecast>("/forecast", {
      params: { lat, lon },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        const errorData = error.response?.data as { cod?: number; message?: string } | undefined;
        const errorMessage = errorData?.message || "알 수 없는 오류";

        console.error("❌ 401 에러 상세:");
        console.error("에러 메시지:", errorMessage);
        console.error("API 키:", API_CONFIG.API_KEY.substring(0, 8) + "...");
        console.error("해결 방법:");
        console.error("1. 브라우저에서 직접 테스트:");
        console.error(
          `   https://api.openweathermap.org/data/2.5/weather?lat=37.5665&lon=126.9780&appid=${API_CONFIG.API_KEY}&units=metric`
        );
        console.error("2. https://openweathermap.org/api_keys 에서 API 키 상태 확인");
        console.error("3. API 키가 'Active' 상태인지 확인");
        console.error("4. 새로 발급한 경우 최대 10분 대기");
        console.error("5. 문제가 계속되면 새 API 키 재발급");

        throw new Error(`API 키가 유효하지 않습니다. (${errorMessage}) OpenWeatherMap에서 API 키를 확인해주세요.`);
      }
      throw new Error(`예보 정보를 가져오는 중 오류가 발생했습니다: ${error.message}`);
    }
    throw error;
  }
};

// 장소명으로 지오코딩 (좌표 검색)
export const searchLocation = async (query: string): Promise<GeocodingResult[]> => {
  const response = await geoApiClient.get<GeocodingResult[]>("/direct", {
    params: { q: query },
  });
  return response.data;
};

// 좌표로 역지오코딩 (장소명 검색)
export const reverseGeocode = async (lat: number, lon: number): Promise<GeocodingResult[]> => {
  const response = await geoApiClient.get<GeocodingResult[]>("/reverse", {
    params: { lat, lon },
  });
  return response.data;
};
