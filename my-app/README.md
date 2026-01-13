## 프로젝트 실행 방법

- **저장소 클론**

  - `git clone https://github.com/woojoung1217/REALTEETH_WEATHER.git`
  - `cd REALTEETH_WEATHER/my-app`

- **패키지 설치**

  - `npm install`

- **개발 서버 실행**
  - `npm run dev`
  - 브라우저에서 `http://localhost:5173` 접속

---

## 구현한 기능

- **현재 위치 기반 날씨 조회**

  - 브라우저 Geolocation API를 사용해 사용자의 현재 위도/경도를 가져오고, 해당 위치의 현재 날씨 정보를 표시합니다.

- **지역 검색 및 날씨 조회**

  - 검색어를 입력하면 OpenWeather Geocoding API(또는 사전 정의된 `korea_districts.json`)를 통해 위치를 검색하고, 선택한 위치의 현재 날씨/예보를 조회합니다.

- **즐겨찾기(관심 지역) 관리**

  - 관심 있는 위치를 즐겨찾기에 추가/삭제할 수 있으며, 최대 6개까지 저장됩니다.
  - 즐겨찾기 항목은 `localStorage`에 저장되어 새로고침 후에도 유지됩니다.
  - 각 즐겨찾기 카드에 대해 별칭을 수정할 수 있고, 별칭과 실제 전체 지명(`fullName`)을 함께 보여줍니다.

- **날씨 상세 페이지**

  - 특정 위치(또는 즐겨찾기 카드)를 클릭하면 상세 페이지로 이동하여 더 풍부한 날씨 정보(예: 시간대별/일별 예보 등)를 확인할 수 있습니다.

- **로딩/에러 상태 처리**
  - API 호출 중 로딩 스피너를 표시하고, 오류 발생 시 사용자 친화적인 에러 메시지를 노출합니다.

---

## 기술적 의사결정 및 이유

- **React + Vite 선정**

  - 빠른 개발 환경과 빌드 속도를 위해 Vite 기반 React 템플릿을 사용했습니다.
  - Hot Module Replacement(HMR)를 통해 날씨 UI를 빠르게 실험/수정할 수 있습니다.

- **폴더 구조 (features / entities / shared / widgets / pages / app)**

  - 기능 단위(`features`), 도메인 엔티티(`entities`), 공용 UI/유틸(`shared`), 페이지 라우팅(`pages`)로 분리하여 유지보수성을 높였습니다.
  - 즐겨찾기, 검색, 날씨 조회 등 각 기능을 독립된 훅과 컴포넌트로 분리해 재사용성과 테스트 용이성을 확보했습니다.

- **React Query 사용**

  - 날씨/위치 API 호출을 단순한 `fetch`가 아닌 React Query로 관리하여 캐싱, 로딩/에러 상태, refetch 등을 일관되게 처리했습니다.
  - 동일한 위치에 대한 재요청 시 캐시를 활용해 불필요한 API 호출을 줄입니다.

- **localStorage 기반 즐겨찾기 관리**

  - 서버가 없는 클라이언트 전용 프로젝트라는 점을 고려해, 즐겨찾기를 `localStorage`에 저장하도록 결정했습니다.
  - `useFavorites` 커스텀 훅으로 즐겨찾기 로직을 캡슐화하여 어디서든 동일한 인터페이스로 사용할 수 있습니다.

- **Tailwind CSS(or 유사 유틸리티 클래스) 기반 스타일링**
  - 날씨 카드, 검색 바, 로딩 스피너 등 UI 요소를 빠르게 구성하기 위해 유틸리티 클래스 기반 스타일링을 사용했습니다.
  - 디자인 시스템 수준은 아니지만, 공통적인 여백/타이포/컬러를 재사용하여 일관된 UI를 유지합니다.

---

## 사용한 기술 스택

- **Frontend**

  - React
  - TypeScript
  - Vite
  - React Router
  - React Query
  - Tailwind CSS(또는 PostCSS + 유틸리티 클래스)

- **API / 데이터**

  - OpenWeather API (현재 날씨, 예보, Geocoding)
  - `korea_districts.json` (국내 행정구역 데이터)
