# (주)하나테크닉스 / Hana Technics Corp. 회사 홈페이지

산업용 EMI 필터 및 EMP 필터를 다루는 하나테크닉스의 초기 반응형 회사 홈페이지입니다.
한국어 우선(Korean-first) 구성이며, 내비게이션에 영어 라벨을 함께 제공하여 영문으로 확장하기 용이합니다.

A responsive, industrial B2B company website for Hana Technics Corp., focused on industrial EMI and EMP filters. Korean-first with English-ready navigation.

> 주의: 이 사이트는 초기(초안) 버전입니다. 연락처, 인증, 시험 결과, 제품 사양 등 확인되지 않은
> 정보는 단정하지 않고 플레이스홀더(가상 값)로 표시했습니다. 공개(정식 오픈) 전에 아래
> "공개 전 교체/확인 필요 항목"을 반드시 채우세요.
>
> Note: This is an initial draft. Unverified contact details, certifications, test results, and
> product specifications are shown as clearly labeled placeholders rather than asserted. Complete
> the "Replace/verify before public launch" checklist below before going public.

## 사이트 섹션 / Site sections

index.html은 다음 섹션으로 구성됩니다:

1. Hero (히어로) — 브랜드 소개 및 주요 행동 유도(제품 보기 / 문의하기)
2. 회사소개 (Company Introduction) — 기업 개요. 미확정 정보는 placeholder 처리
3. EMI 필터 (EMI Filter) — 전도성 노이즈 완화를 위한 필터의 일반적 설명과 응용 예시
4. EMP 필터 (EMP Filter) — 돌발 과전압/서지성 노이즈 대응 필터의 일반적 설명과 응용 예시
5. 기술 및 품질 (Technology and Quality) — 설계 역량 안내. 인증/시험 결과는 미확정 상태이므로
   placeholder로 두고 단정하지 않음
6. 문의하기 (Contact) — 연락처 목록과 mailto 버튼. 이메일은 플레이스홀더로 표시

모든 섹션은 모바일에서 반응형으로 동작하며, 모바일 내비게이션(햄버거 메뉴)을 지원합니다.

## 파일 구성 / Files

- index.html — 사이트의 전체 마크업. style.css와 script.js를 링크하며, 시맨틱 섹션과 접근성
  속성(aria-*)을 포함합니다.
- style.css — 전체 스타일. 네이비/화이트/시안(navy/white/cyan) 팔레트, 그리드·플렉스 기반
  반응형 레이아웃, 모바일 내비게이션 스타일, prefers-reduced-motion 지원합니다.
- script.js — 클라이언트 동작. 모바일 내비게이션 토글(햄버거), aria-expanded 상태 관리,
  링크 클릭/Esc/바깥 클릭 시 메뉴 닫기, 데스크톱 전환 시 상태 초기화.
- README.md — 이 문서. 파일 설명, 배포 설정, 공개 전 확인 목록.

빌드 도구, 프레임워크, 패키지 매니저를 사용하지 않는 정적 사이트(pure static site)입니다.
No build tools, frameworks, or package managers are used — this is a pure static site.

## 디자인 / Design

- 팔레트 / Palette: 네이비(navy) / 화이트(white) / 시안(cyan). 주요 색상은 style.css의
  CSS 변수(:root)에서 관리합니다.
- 타이포그래피 / Typography: 한국어 우선 폰트 스택, 영문 보조 폰트 스택.
- 반응형 / Responsive: 데스크톱에서 태블릿(약 960px), 모바일(약 820px, 640px)으로 대응하는
  브레이크포인트. 820px 이하에서 햄버거 메뉴가 표시되며 script.js로 동작합니다.
- 접근성 / Accessibility: 내비게이션 토글에 aria-label, aria-expanded, aria-controls 적용,
  키보드(Esc) 지원, 색상 대비를 고려한 팔레트.

## 배포 / Deployment (Cloudflare Pages)

이 사이트는 정적 파일로만 구성되므로 Cloudflare Pages에 간단하게 배포할 수 있습니다.
정적 자산만 서빙하면 되므로 빌드 단계는 필요하지 않습니다.

Cloudflare 대시보드에서 Workers and Pages → Create → Pages → Connect to Git으로 이 저장소를
연결한 뒤, 빌드 설정은 아래처럼 구성합니다:

- Framework preset: None (프레임워크 없음)
- Build command: 비워 둠 (leave blank) — 빌드 명령 없음
- Build output directory: / (루트 / repository root)

Build command는 비워 둡니다. 정적 파일만 그대로 서빙하기 때문에 빌드가 필요하지 않습니다.
Build output directory는 루트(/)로 설정합니다. index.html, style.css, script.js가 저장소 루트에
있으므로 별도 출력 디렉터리가 필요 없습니다. Root directory도 저장소 루트(/)를 사용합니다.

이 설정이면 Cloudflare Pages가 저장소의 정적 파일을 그대로 배포하며, index.html이 진입점이 됩니다.

## 로컬에서 보기 / Running locally

빌드가 없으므로 로컬 미리보기는 간단합니다. 저장소 루트에서 정적 서버만 띄우면 됩니다:

```bash
# 예: Python 내장 서버
python3 -m http.server 8000

# 또는 Node 기반 정적 서버
npx serve .
```

그 후 브라우저에서 http://localhost:8000 (또는 http://localhost:3000) 을 엽니다.
index.html을 브라우저로 직접 열어도 기본 확인은 가능하지만, 일관된 동작을 위해서는 정적 서버
사용을 권장합니다.

## 공개 전 교체/확인 필요 항목 / Replace-verify before public launch

아래 항목들은 현재 플레이스홀더이거나 미확정 정보입니다. 사이트를 공개(정식 오픈)하기 전에
반드시 실제 값으로 교체하거나, 확인되지 않은 항목은 삭제하세요.

### 1. 연락처 / Contact (index.html의 contact 섹션)

- 이메일 / Email: REPLACE_WITH_REAL_EMAIL@example.com → 실제 회사 이메일로 교체.
  mailto 버튼과 표시 이메일 주소 모두 교체 필요.
- 전화번호 / Phone: placeholder → 실제 전화번호 입력 또는 미게시 시 항목 삭제.
- 주소 / Address: placeholder → 실제 주소 입력 또는 미게시 시 항목 삭제.
- 영업시간 / Hours: placeholder → 실제 영업시간 입력 또는 항목 삭제.

### 2. 회사 정보 / Company info (index.html의 about 섹션)

- 기업 개요: 설립일, 대표, 자본금 등 확인된 정보만 입력.
- 활동 지역 및 규모: 확인된 정보만 입력.

### 3. 기술 및 품질 / Technology and Quality (index.html의 technology 섹션)

- 품질 관리 체계: 보유 중인 품질 경영 시스템 또는 인증이 확정된 경우에만 기재.
  현재는 단정하지 않도록 placeholder 상태임.
- 시험 및 검증: 실제 시험 설비, 시험 결과, 기준 적합성이 확인된 경우에만 기재.
  특정 시험 결과나 수치는 확인 전까지 게시하지 않음.

### 4. 인증 / Certifications

- 인증(예: ISO, EMC 등) 보유 여부를 확인한 경우에만 인증 정보 추가. 미확정 인증은 게시하지 말 것.

### 5. 제품 사양 / Product specifications

- 특정 모델명, 전기적/물리적 사양, 성능 수치는 공식 데이터시트가 확인된 경우에만 추가.
  현재 사이트는 응용 분야를 일반적으로만 설명함.

### 6. 기타 / Misc

- 파비콘(favicon), 로고 이미지, OG(소셜 공유) 메타태그 필요 시 추가.
- 실제 도메인 연결 및 HTTPS/리다이렉트 설정 확인.
- 개인정보처리방침/이용약관 등 법적 고지 필요 여부 검토.

## 면책 고지 / Disclaimer

이 사이트의 제품 관련 설명(EMI 필터, EMP 필터 포함)은 일반적인 안내입니다.
제품의 정확한 성능과 적합성은 응용 사양(application specifications) 및 적용되는 시험 기준에
따라 달라집니다. 특정 성능, 인증, 시험 결과를 단정하는 표현은 하지 않았습니다.

The product descriptions on this site (including EMI and EMP filters) are general guidance.
Exact performance and suitability depend on application specifications and the applicable test
standards. No definitive claims about specific performance, certifications, or test results are made.

---

(c) 2026 (주)하나테크닉스 Hana Technics Corp. All rights reserved.
