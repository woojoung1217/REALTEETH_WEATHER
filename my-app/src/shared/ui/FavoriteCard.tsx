import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCurrentWeather } from "@/features/weather";
import { LoadingSpinner } from "./LoadingSpinner";
import type { FavoriteLocation } from "@/entities/location/types";

interface FavoriteCardProps {
  favorite: FavoriteLocation;
  onRemove: (id: string) => void;
  onUpdateAlias: (id: string, alias: string) => void;
}

export const FavoriteCard = ({ favorite, onRemove, onUpdateAlias }: FavoriteCardProps) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [alias, setAlias] = useState(favorite.alias);

  const { data: weather, isLoading, error } = useCurrentWeather(favorite.lat, favorite.lon);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (alias.trim() && alias !== favorite.alias) {
      onUpdateAlias(favorite.id, alias);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setAlias(favorite.alias);
    setIsEditing(false);
  };

  const handleCardClick = () => {
    navigate(`/detail/${favorite.id}`);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("즐겨찾기에서 삭제하시겠습니까?")) {
      onRemove(favorite.id);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all relative group"
    >
      {/* 삭제 버튼 */}
      <button
        onClick={handleRemove}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-red-100 hover:bg-red-200 text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="삭제"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* 별칭 편집 */}
      <div className="mb-4">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
              }}
              className="flex-1 px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              autoFocus
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSave();
              }}
              className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              저장
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCancel();
              }}
              className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              취소
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-gray-800">{favorite.alias}</h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleEdit();
              }}
              className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500"
              aria-label="편집"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          </div>
        )}
        <p className="text-sm text-gray-500 mt-1">{favorite.fullName}</p>
      </div>

      {/* 날씨 정보 */}
      {isLoading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <div className="text-center py-8 text-gray-500">날씨 정보를 불러올 수 없습니다.</div>
      ) : weather ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {weather.weather[0]?.icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0]?.description}
                  className="w-16 h-16"
                />
              )}
              <div>
                <div className="text-3xl font-bold text-gray-800">{Math.round(weather.main.temp)}°</div>
                <div className="text-sm text-gray-600 capitalize">{weather.weather[0]?.description}</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-200">
            <span>최저 {Math.round(weather.main.temp_min)}°</span>
            <span>최고 {Math.round(weather.main.temp_max)}°</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};
