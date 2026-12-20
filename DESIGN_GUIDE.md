# 실내건축학과 멀티페이지 포트폴리오 — 폴더 구조 및 디자인 가이드

> 본 문서는 코드 작성 전 프로젝트의 디렉토리 구조, 디자인 토큰, 페이지별 기능 명세를 확정하기 위한 사전 설계 가이드입니다.

---

## 1. 프로젝트 개요

- **주제**: 실내건축학과(Department of Interior Architecture) 포트폴리오 아카이브 웹사이트
- **톤 & 매너**: 건축 매거진 및 전시 도록(Exhibition Catalogue)을 연상시키는 절제된 에디토리얼(Editorial) 무드
- **기술 스택**: 순수 HTML5 / CSS3 / Vanilla JavaScript (프레임워크 없이 정적 호스팅 및 로컬 실행이 가능한 클린 구조)

---

## 2. 폴더 및 파일 구조

```text
interior-architecture-portfolio/
├── DESIGN_GUIDE.md          # 폴더 구조 및 디자인 시스템 명세서
├── index.html               # 메인 페이지 (히어로, 주요 작품 하이라이트, 학과 개요)
├── projects.html            # 프로젝트 목록 페이지 (카테고리·연도 필터링, 아카이브 그리드)
├── project.html             # 프로젝트 상세 페이지 (?id=... 쿼리 파라미터 기반 동적 렌더링)
├── about.html               # 학과 소개 페이지 (교육 철학, 커리큘럼/스튜디오, 전시·문의 안내)
├── css/
│   └── style.css            # 디자인 토큰(CSS Variables), 그리드, 타이포그래피, 반응형 스타일
├── js/
│   ├── projects-data.js     # 프로젝트 목록 및 상세 정보 데이터 (배열 형태)
│   └── main.js              # 공통 헤더/모바일 메뉴, 필터링, 상세 페이지 동적 바인딩
└── images/                  # 작품별 하위 폴더로 구성된 실제 프로젝트 이미지 디렉토리
```

### 파일 분리 원칙
- **`css/style.css`**: 모든 페이지가 공유하는 단일 스타일시트. 상단에 `:root` 변수(컬러, 폰트, 간격, 보더)를 선언하고 페이지별 섹션 스타일을 체계적으로 구분합니다.
- **`js/projects-data.js`**: 프로젝트 목록과 상세 데이터를 배열 형태로 관리합니다. 각 항목은 `id`, `year`, `titleKo`, `titleEn`, `category`(SPATIAL / EXHIBITION / FURNITURE), `summary`, `thumbnail`(대표 이미지 경로), `gallery`(갤러리 이미지 경로 배열) 및 상세 메타데이터를 포함합니다.
- **`js/main.js`**: DOM 제어, `projects.html` 카테고리 필터링, `project.html` URL 파라미터 파싱 및 동적 렌더링, 이미지 미보유 작품의 `IMAGES COMING SOON` 그리드 박스 처리 등을 담당합니다.

---

## 3. 디자인 시스템 (Design System)

### 3.1 컬러 팔레트 (Color Palette)

| 역할 | 토큰명 (CSS Variable) | 색상 코드 | 용도 |
| :--- | :--- | :--- | :--- |
| **Background** | `--color-bg` | `#fdf9f6` | 전체 페이지 배경 (따뜻한 미색 종이 질감 톤) |
| **Text (Primary)** | `--color-text` | `#121212` | 기본 본문, 제목, 주요 아이콘 및 선 |
| **Accent (Point)** | `--color-accent` | `#43362c` | 강조 버튼, 활성 탭, 호버 포인트, 핵심 라벨 |
| **Muted Text** *(파생)* | `--color-text-muted` | `rgba(18, 18, 12, 0.62)` | 보조 설명, 캡션, 비활성 메타데이터 |
| **Hairline Border** *(파생)* | `--color-border` | `rgba(18, 18, 12, 0.16)` | 건축 도면의 구획선처럼 사용하는 1px 얇은 구분선 |
| **Surface Subtle** *(파생)* | `--color-surface` | `#f5efe9` | 호버 배경, 스펙 테이블 헤더, 플레이스홀더 영역 |

---

### 3.2 형태 규칙 (Shape & Geometry)

- **Strict Zero Radius**: 모든 카드, 버튼, 배지, 입력 필드, 이미지 컨테이너에 `border-radius: 0`을 엄격히 적용합니다.
- **표면 및 경계 처리**: 그림자(`box-shadow`) 사용을 지양하고, **`1px solid` 직선 보더**와 **명확한 여백(Whitespace)**, **비율(Aspect Ratio)**로 공간감과 위계를 표현합니다.
- **버튼 스타일**:
  - Primary Button: 배경 `#43362c`, 텍스트 `#fdf9f6`, 직각 모서리, 호버 시 `#121212` 전환
  - Outline Button: 배경 투명, `1px solid #121212`, 호버 시 `#43362c` 배경 + `#fdf9f6` 텍스트 전환

---

### 3.3 타이포그래피 (Typography)

| 구분 | 지정 폰트 | 웨이트 / 스타일 | 주요 사용처 |
| :--- | :--- | :--- | :--- |
| **Display (영문 제목)** | **Syne** *(권장)* 또는 **Space Grotesk** / **Oswald** | `700` ~ `800` (Bold / ExtraBold), 자간 `-0.03em` | 히어로 헤드라인, 페이지 타이틀, 작품 영문명, 대형 섹션 인덱스 |
| **Body (국문·본문)** | **Pretendard** (`Pretendard Variable`) | `400` (Regular), `500` (Medium), `600` (SemiBold) | 국문 작품명, 공간 설명, 학과 소개 본문, 내비게이션 메뉴 |
| **Mono (연도·번호·스펙)** | **JetBrains Mono** *(권장)* 또는 **IBM Plex Mono** | `400` ~ `500` | 연도(`2026`), 작품 번호(`NO. 01`), 면적(`420㎡`), 카테고리 태그, 도면 인덱스 |

> **타이포그래피 위계 예시**
> - Page Title (Display): `clamp(2.5rem, 6vw, 5.5rem)` / Line-height `0.95`
> - Section Heading (Display + Pretendard): `clamp(1.75rem, 3vw, 2.75rem)`
> - Body Copy (Pretendard): `1rem` (`16px`) / Line-height `1.7`
> - Meta / Index (Mono): `0.75rem` ~ `0.875rem` (`12px` ~ `14px`), 대문자(`uppercase`), 자간 `0.06em`

---

### 3.4 레이아웃 및 그리드 (Layout & Grid)

- **컨테이너**: 최대 너비 `1440px`, 좌우 패딩 데스크톱 `40px` / 모바일 `20px`
- **그리드**: 12컬럼 기반 CSS Grid (`gap: 0` + 내부 `1px` 보더 구획 방식 또는 균일 `24px` 건축 그리드)
- **반응형 브레이크포인트**:
  - Desktop: `1024px` 이상 (다단 비대칭 그리드, 3열 프로젝트 카드)
  - Tablet: `768px` ~ `1023px` (2열 프로젝트 카드)
  - Mobile: `767px` 이하 (1열 스택, 햄버거 토글 내비게이션)

---

## 4. 페이지별 구성 및 기능 명세

### 공통 영역 (Header & Footer)
- **Header**: 상단 고정 또는 스티키(`border-bottom: 1px solid var(--color-border)`).
  - 좌측: 학과 영문 워드마크 (`DEPT. OF INTERIOR ARCHITECTURE`)
  - 우측: `INDEX` (`index.html`), `PROJECTS` (`projects.html`), `ABOUT` (`about.html`) — 현재 페이지 강조 표시
- **Footer**: 학과 주소/전시 정보, 아카이브 연도(Mono), 상단 이동(`BACK TO TOP`) 버튼

### 4.1 `index.html` (메인 페이지)
1. **Editorial Hero Section**: 굵은 영문 디스플레이 타이포그래피 + 학과 슬로건 + 대표 공간 이미지 프레임 + `VIEW ARCHIVE` 직각 CTA 버튼
2. **Selected Works (01–04)**: 대표 프로젝트 3~4개를 비대칭 그리드로 노출 (`NO.`, `YEAR`, `CATEGORY` Mono 라벨 포함)
3. **Department Manifesto**: 실내건축학과의 공간 철학과 교육 방향을 2컬럼 그리드로 요약 + `ABOUT DEPARTMENT` 링크

### 4.2 `projects.html` (프로젝트 목록 페이지)
1. **Archive Header**: 총 작품 수 및 필터링된 작품 수 실시간 표시 (예: `TOTAL 08 WORKS`)
2. **Filter Bar**: 카테고리 필터 버튼 (`ALL`, `SPATIAL`, `EXHIBITION`, `FURNITURE`) — 클릭 시 해당 카테고리 작품만 즉시 필터링
3. **Project Grid**: 직각 프레임 이미지, 번호(`NO. 01`), 연도(`2026`), 카테고리(`SPATIAL` / `EXHIBITION` / `FURNITURE`), 한글·영문 제목, 요약 메타데이터. 이미지가 비어 있는 작품은 직각 보더와 그리드 패턴이 적용된 **`IMAGES COMING SOON`** 박스로 표시. 카드 클릭 시 `project.html?id=...`로 이동

### 4.3 `project.html` (프로젝트 상세 페이지)
1. **Breadcrumb & Meta Header**: 목록으로 돌아가기(`← ALL PROJECTS`), 작품 번호·연도·카테고리(Mono), 영문 대형 타이틀 + 국문 부제
2. **Key Visual**: 직각 대표 이미지 (`thumbnail`이 비어 있는 경우 **`IMAGES COMING SOON`** 그리드 박스 표시)
3. **Architectural Specification & Concept**:
   - 좌측(또는 상단 표): 설계자(Designer), 연도(Year), 카테고리(Category), 위치(Location), 면적(Area), 주요 마감재(Materials) 스펙 테이블
   - 우측: 요약 및 설계 컨셉 본문 (`Pretendard`)
4. **Spatial Gallery**: `images/` 하위 폴더의 실제 이미지 파일들을 연결한 다중 레이아웃 갤러리 (이미지가 비어 있는 경우 **`IMAGES COMING SOON`** 그리드 박스로 대체 표시)
5. **Project Navigation**: 하단 `← PREV PROJECT` / `NEXT PROJECT →` 직각 분할 버튼

### 4.4 `about.html` (소개 페이지)
1. **Department Overview**: 실내건축학과 소개 및 교육 목표
2. **Curriculum / Studio Tracks**: 3~4개 스튜디오 영역 (`01 Spatial Design`, `02 Material & Tectonics`, `03 Adaptive Reuse`, `04 Exhibition & Scenography`)
3. **Faculty / Exhibition Info & Contact**: 전시장/학과실 위치, 문의 이메일, 아카이브 크레딧

---

## 5. 구현 전 확인 요청 사항

코드 작성을 시작하기 전에 아래 두 가지를 확인해 주세요:

1. **영문 디스플레이 폰트 선택**: 굵은 영문 디스플레이 폰트로 조형성이 강한 **`Syne` (700/800)**을 기본 추천합니다. 혹시 더 직선적이고 모던한 **`Space Grotesk`**나 수직감이 강한 **`Oswald`** / **`Bebas Neue`** 등 선호하시는 폰트가 있으신가요?
2. **콘텐츠 성격 및 샘플 데이터 구성**: 학과 공식 포트폴리오(졸업작품전 아카이브 형태) 기준으로 가상의 실내건축 프로젝트 **6~8개**를 한국어/영어 병기 데이터로 채워 드릴까요, 아니면 원하시는 특정 학과명·전시명·프로젝트 주제가 있으신가요?
