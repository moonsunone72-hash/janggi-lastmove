# 장기 · 마지막 수 표시

원목 장기판에서 AI와 대국하는 장기 웹앱(PWA)입니다.
방금 둔 수를 출발 고리 · 도착 링 · 황금 화살표로 보여 주고, 18급부터 1급까지 AI 급수를 고를 수 있습니다.
기보 · 점수 · 무르기 · 쉼(패스) · 돌리기 · 기권 · 착수음을 지원합니다.

- 라이브: **https://moonsunone72-hash.github.io/janggi-lastmove/**
- 홈 화면 추가: Android Chrome `⋮` → 홈 화면에 추가 / iPhone Safari 공유 → 홈 화면에 추가 (독립 앱으로 실행)
- 한 번 연 뒤에는 오프라인에서도 열립니다 (서비스워커 캐시).
- 대국 기록·설정은 브라우저의 `localStorage`에 저장되어 새로고침해도 이어집니다.

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 앱 본체 — 단일 HTML, 외부 의존 없음 |
| `manifest.json` | PWA 매니페스트 (이름 · 아이콘 · standalone) |
| `sw.js` | 오프라인 캐시 서비스워커 — 파일을 바꿔 배포할 때 `CACHE` 버전을 올립니다 |
| `favicon.svg`, `icons/` | 앱 아이콘 — 漢 상아 기물 문양 (192 · 512 · maskable · apple-touch) |
| `fonts/` | Pretendard · Hahmlet · Noto Serif KR 서브셋(woff2) — SIL Open Font License 1.1, 라이선스 동봉 |
| `og-image.png` | 공유 미리보기 이미지 (1200×630) |

미니앱 **장기 · 마지막 수 표시**를 독립 웹앱으로 옮긴 배포본으로, 게임 로직 · AI · 디자인은 원본 그대로입니다.
