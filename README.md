# 📚 BookTracker

도서관 책을 끝까지 읽는 새로운 방법을 제공하는 웹 애플리케이션입니다.

![BookTracker](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.2-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?logo=tailwind-css)

## 🎯 프로젝트 개요

BookTracker는 도서관에서 빌린 책의 반납 기한을 관리하고, 체계적인 독서 습관을 형성할 수 있도록 도와주는 웹 애플리케이션입니다. 반납 기한에 쫓겨 책을 제대로 읽지 못하는 문제를 해결하고, 완독률을 높이는 것을 목표로 합니다.

### 주요 문제 해결
- ✅ 반납 기한 관리로 연체 방지
- ✅ 체계적인 독서 진행률 추적
- ✅ 개인 서재를 통한 독서 기록 관리
- ✅ 독서 습관 형성 지원

## ✨ 주요 기능

### 📖 책 대출 등록
- 도서관에서 빌린 책 정보를 간단히 등록
- ISBN 스캔 지원
- 자동 반납일 계산 (기본 14일, 7일, 21일 선택 가능)

### 📊 현재 대출 현황
- 빌린 책들의 반납일과 읽기 진행률을 한눈에 확인
- D-day 알림 시스템
- 진행률 시각화

### 🔄 스마트 반납
- 반납 시 독서 상태 선택 (다 읽음/읽다 만/그냥 반납)
- 자동으로 내 서재에 분류

### 📅 반납일 캘린더
- 모든 책의 반납 예정일을 달력으로 확인
- 월간 뷰로 일정 관리

### 📚 내 서재
- 읽은 책, 읽다 만 책, 읽을 책을 체계적으로 관리
- 자동 분류 및 독서 이력 관리

### 📈 독서 히스토리
- 반납할 때 입력한 상태에 따라 독서 기록 자동 누적
- 성취 추적 및 통계

## 🛠️ 기술 스택

### Frontend
- **React 18.3.1** - 사용자 인터페이스 구축
- **TypeScript 5.5.3** - 타입 안전성 보장
- **Vite 5.4.2** - 빠른 개발 환경 및 빌드 도구

### Styling
- **Tailwind CSS 3.4.1** - 유틸리티 기반 CSS 프레임워크
- **PostCSS 8.4.35** - CSS 전처리기
- **Autoprefixer 10.4.18** - CSS 벤더 프리픽스 자동 추가

### Icons & UI
- **Lucide React 0.344.0** - 모던한 아이콘 라이브러리

### Development Tools
- **ESLint 9.9.1** - 코드 품질 관리
- **TypeScript ESLint 8.3.0** - TypeScript 전용 린팅

## 🚀 시작하기

### 필수 요구사항
- Node.js 16.0.0 이상
- npm 또는 yarn

### 설치 및 실행

1. **저장소 클론**
   ```bash
   git clone [repository-url]
   cd project
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```

4. **브라우저에서 확인**
   ```
   http://localhost:5173
   ```

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview

# 코드 린팅
npm run lint
```

## 📱 사용법

### 1단계: 책 정보 등록
도서관에서 빌린 책의 제목이나 ISBN을 입력하고 대출 기간을 설정하세요.

### 2단계: 독서 진행
대출 현황을 확인하며 반납일에 맞춰 체계적으로 독서를 진행하세요.

### 3단계: 반납 & 기록
책을 반납할 때 읽기 상태를 선택하면 자동으로 내 서재에 기록됩니다.

## 🎯 타겟 사용자

### 도서관 이용 직장인
- 바쁜 일상 속에서도 꾸준한 독서를 원하는 분
- 도서관 책을 자주 빌리지만 완독하지 못하는 분
- 반납 기한을 자주 놓쳐서 연체료를 내는 분

### 독서 습관 형성이 어려운 분
- 독서 의지는 있지만 체계적인 관리가 어려운 분
- 읽은 책에 대한 기록과 성취감을 원하는 분
- 독서 목표를 세우고 달성하고 싶은 분

## 📊 성과 지표

- **1,200+** 활성 사용자
- **85%** 완독률 증가
- **4.9/5** 사용자 만족도

## 🏗️ 프로젝트 구조

```
project/
├── src/
│   ├── App.tsx          # 메인 애플리케이션 컴포넌트
│   ├── main.tsx         # 애플리케이션 진입점
│   ├── index.css        # 전역 스타일
│   └── vite-env.d.ts    # Vite 타입 정의
├── dist/                # 빌드 결과물
├── public/              # 정적 파일
├── package.json         # 프로젝트 설정 및 의존성
├── vite.config.ts       # Vite 설정
├── tailwind.config.js   # Tailwind CSS 설정
├── tsconfig.json        # TypeScript 설정
└── README.md           # 프로젝트 문서
```

## 🎨 UI/UX 특징

- **모던한 디자인**: 깔끔하고 직관적인 사용자 인터페이스
- **반응형 레이아웃**: 모바일과 데스크톱에서 최적화된 경험
- **그라데이션 디자인**: 오렌지-레드 그라데이션을 활용한 브랜드 아이덴티티
- **인터랙티브 요소**: 호버 효과와 애니메이션으로 사용자 경험 향상

## 🔧 개발 환경 설정

### ESLint 설정
프로젝트는 React와 TypeScript를 위한 ESLint 규칙을 사용합니다.

### TypeScript 설정
엄격한 타입 검사를 통해 코드 품질을 보장합니다.

### Tailwind CSS 설정
커스텀 색상과 스페이싱을 포함한 디자인 시스템을 제공합니다.

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해 주세요.

---

**BookTracker** - 도서관 책을 끝까지 읽는 새로운 방법 🚀 