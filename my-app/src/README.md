## 디렉토리 구조

```
src/
├── app/              # 애플리케이션 초기화 레이어
│   ├── providers/    # 프로바이더 (라우터, 상태 관리 등)
│   ├── styles/       # 전역 스타일
│   └── index.tsx     # 애플리케이션 진입점
│
├── pages/            # 페이지 레이어
│   └── index.ts      # 페이지 컴포넌트 export
│
├── widgets/          # 위젯 레이어 (독립적인 UI 블록)
│   └── index.ts      # 위젯 컴포넌트 export
│
├── features/         # 기능 레이어 (비즈니스 기능)
│   └── index.ts      # 기능 모듈 export
│
├── entities/         # 엔티티 레이어 (비즈니스 엔티티)
│   └── index.ts      # 엔티티 모듈 export
│
└── shared/           # 공유 레이어
    ├── ui/           # 공유 UI 컴포넌트
    ├── lib/          # 유틸리티 함수
    ├── api/          # API 관련 코드
    ├── config/       # 설정 파일
    └── assets/       # 정적 리소스
```

## 레이어 규칙

1. **app** - 애플리케이션 초기화, 라우팅, 프로바이더
2. **pages** - 페이지 컴포넌트 (라우트와 1:1 매핑)
3. **widgets** - 독립적인 UI 블록 (헤더, 사이드바 등)
4. **features** - 비즈니스 기능 (로그인, 검색 등)
5. **entities** - 비즈니스 엔티티 (User, Product 등)
6. **shared** - 재사용 가능한 코드 (UI, 유틸리티, API 등)
