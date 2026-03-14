# LinguaTrip MVP 배포 가이드

## 빠른 시작 (로컬 개발)

```bash
cd linguatrip-mvp
npm install
npm run dev
```

브라우저에서 http://localhost:3000 접속

## Vercel 배포 (무료, 권장)

### 방법 1: GitHub 연동 (추천)
1. GitHub에 linguatrip-mvp 폴더를 레포지토리로 push
2. https://vercel.com 에서 "Import Project" 클릭
3. GitHub 레포 선택 → "Deploy" 클릭
4. 자동으로 빌드 및 배포 (약 1-2분)
5. linguatrip-mvp.vercel.app 같은 URL이 자동 생성됨

### 방법 2: Vercel CLI
```bash
npm i -g vercel
cd linguatrip-mvp
vercel
```

## 커스텀 도메인 연결
1. Vercel 대시보드 → Settings → Domains
2. linguatrip.com 등 도메인 추가
3. DNS 설정 안내에 따라 도메인 연결

## 구글 애널리틱스 (GA4) 연결
app/layout.js 에 아래 스크립트 추가:
```html
<Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" strategy="afterInteractive" />
```

## 프로젝트 구조
```
linguatrip-mvp/
├── app/
│   ├── layout.js      ← SEO 메타데이터, 폰트
│   ├── page.js        ← 메인 페이지 (LinguaTrip.jsx 내용을 여기에)
│   └── globals.css    ← Tailwind 스타일
├── public/            ← 정적 파일 (로고 등)
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## 다음 단계
1. LinguaTrip.jsx 파일의 전체 내용을 app/page.js에 복사
2. 'use client' 디렉티브 추가 확인
3. npm run dev로 로컬 테스트
4. Vercel로 배포
5. Google Analytics, Hotjar 등 분석 도구 연결
6. 실제 어학교 데이터 수집 시작
