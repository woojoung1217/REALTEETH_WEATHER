import { useState, useRef, useEffect } from "react";
import type { District } from "@/shared/lib/koreaDistricts";

interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  results: District[];
  onSelect: (district: District) => void;
  isLoading?: boolean;
  placeholder?: string;
}

export const SearchBar = ({
  query,
  onQueryChange,
  results,
  onSelect,
  isLoading = false,
  placeholder = "장소를 검색하세요 (예: 서울특별시, 종로구, 청운동)",
}: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 드롭다운 표시 여부: 포커스되어 있고 검색어가 있으면 표시
  const isOpen = isFocused && query.length > 0;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onQueryChange(value);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleSelect = (district: District) => {
    onSelect(district);
    setIsFocused(false);
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full px-5 py-4 pl-12 pr-12 text-gray-800 bg-white/90 backdrop-blur-sm border-2 border-white/50 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all text-lg"
        />
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        {isLoading && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
          </div>
        )}
      </div>

      {/* 검색 결과 드롭다운 */}
      {isOpen && results.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-md border border-white/50 rounded-xl shadow-2xl max-h-60 overflow-auto">
          {results.map((district, index) => (
            <button
              key={index}
              onClick={() => handleSelect(district)}
              className="w-full px-5 py-3 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none transition-colors first:rounded-t-xl last:rounded-b-xl border-b border-gray-100 last:border-b-0"
            >
              <div className="text-gray-800 font-medium">{district}</div>
            </button>
          ))}
        </div>
      )}

      {/* 검색 결과 없음 */}
      {isOpen && query.length > 0 && results.length === 0 && !isLoading && (
        <div className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-md border border-white/50 rounded-xl shadow-2xl">
          <div className="px-5 py-4 text-gray-500 text-center">검색 결과가 없습니다.</div>
        </div>
      )}
    </div>
  );
};
