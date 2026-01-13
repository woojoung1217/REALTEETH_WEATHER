import { useState, useCallback } from "react";
import type { FavoriteLocation } from "@/entities/location/types";

const STORAGE_KEY = "weather_favorites";
const MAX_FAVORITES = 6;

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteLocation[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as FavoriteLocation[];
      }
    } catch (error) {
      console.error("즐겨찾기 로드 실패:", error);
    }
    return [];
  });

  // localStorage에 저장
  const saveToStorage = useCallback((newFavorites: FavoriteLocation[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (error) {
      console.error("즐겨찾기 저장 실패:", error);
    }
  }, []);

  // 즐겨찾기 추가
  const addFavorite = useCallback(
    (location: Omit<FavoriteLocation, "id">) => {
      if (favorites.length >= MAX_FAVORITES) {
        throw new Error(`즐겨찾기는 최대 ${MAX_FAVORITES}개까지 추가할 수 있습니다.`);
      }

      // 이미 추가된 장소인지 확인
      const exists = favorites.some((fav) => fav.lat === location.lat && fav.lon === location.lon);
      if (exists) {
        throw new Error("이미 즐겨찾기에 추가된 장소입니다.");
      }

      const newFavorite: FavoriteLocation = {
        ...location,
        id: `${location.lat}-${location.lon}-${Date.now()}`,
        alias: location.alias || location.fullName,
      };

      saveToStorage([...favorites, newFavorite]);
      return newFavorite;
    },
    [favorites, saveToStorage]
  );

  // 즐겨찾기 삭제
  const removeFavorite = useCallback(
    (id: string) => {
      const newFavorites = favorites.filter((fav) => fav.id !== id);
      saveToStorage(newFavorites);
    },
    [favorites, saveToStorage]
  );

  // 즐겨찾기 별칭 수정
  const updateFavoriteAlias = useCallback(
    (id: string, alias: string) => {
      if (!alias.trim()) {
        throw new Error("별칭을 입력해주세요.");
      }

      const newFavorites = favorites.map((fav) => (fav.id === id ? { ...fav, alias: alias.trim() } : fav));
      saveToStorage(newFavorites);
    },
    [favorites, saveToStorage]
  );

  // 즐겨찾기 여부 확인
  const isFavorite = useCallback(
    (lat: number, lon: number) => {
      return favorites.some((fav) => fav.lat === lat && fav.lon === lon);
    },
    [favorites]
  );

  return {
    favorites,
    addFavorite,
    removeFavorite,
    updateFavoriteAlias,
    isFavorite,
    canAddMore: favorites.length < MAX_FAVORITES,
  };
};
