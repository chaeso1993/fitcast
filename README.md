# Fitcast

날씨 코디 캘린더 — 날씨로 고르는 내 옷장 · 코디 · 코디 캘린더 웹앱(PWA). (fit + forecast)

## 기능
- **오늘**: 낮 체감온도, 어제·오늘·내일 비교, 어제 입은 코디, 비슷한 날씨(체감 ±2℃)에 입었던 코디
- **옷장**: 사진 업로드 → 배경 제거 → 저장. 카테고리 › 세부 종류(예: 상의 › 반팔·니트·후드…)로 묶어서 정렬
- **코디**: 옷장의 옷으로 콜라주 코디 만들기, 태그 분류
- **캘린더**: 날짜별 입은 코디 기록 + 지난 날씨(실제 기록) / 앞으로 7일(예보)

날씨: [Open-Meteo](https://open-meteo.com) (무료, API 키 불필요). 데이터는 기기 브라우저(IndexedDB)에만 저장됩니다.

## 폴더 구조
```
src/app.html      앱 본문 (수정은 여기서)
src/icon.svg      앱 아이콘 원본
build.js          src/app.html → public/index.html
icons.js          src/icon.svg → public/icons/*.png (Playwright 필요)
public/           배포할 폴더 (index.html, manifest, sw.js, icons)
```

## 로컬에서 보기
```bash
node build.js
cd public && python3 -m http.server 8000   # http://localhost:8000
```

## 배포
GitHub Pages: 저장소 Settings → Pages → Source를 **GitHub Actions**로 두면, `main`에 올릴 때마다 `.github/workflows/pages.yml`이 `public/`을 자동 배포합니다.
주소: `https://<아이디>.github.io/fitcast/`

다른 곳에 올릴 때도 `public/` 폴더만 HTTPS로 올리면 됩니다. (GitHub Pages, Netlify, Vercel, Cloudflare Pages 등)
HTTPS여야 서비스워커·현재 위치·홈 화면 설치가 동작합니다.

## 휴대폰에 설치
- **iPhone (Safari)**: 공유 버튼 → "홈 화면에 추가"
- **Android (Chrome)**: 메뉴 → "앱 설치" 또는 "홈 화면에 추가"

## 앱 업데이트 시
`src/app.html` 수정 → `node build.js` → `public/sw.js`의 `VERSION` 숫자 올리기 → 다시 배포
