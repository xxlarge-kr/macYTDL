# macYTDL

macOS용 YouTube 다운로더 — Tauri + React + yt-dlp

## 기능

- YouTube URL로 영상 정보 조회 (제목, 썸네일, 업로더, 길이)
- 화질 선택 (최고 화질, 1080p, 720p, 480p, MP3)
- `~/Downloads/` 폴더에 자동 저장

## 사전 요구사항

- [Node.js](https://nodejs.org/)
- [Rust](https://www.rust-lang.org/tools/install)
- [Tauri prerequisites (macOS)](https://tauri.app/start/prerequisites/)

## 설치

```bash
git clone https://github.com/xxlarge-kr/macYTDL.git
cd macYTDL
npm install
./scripts/download-ytdlp.sh
```

## 실행

```bash
npm run tauri dev
```

## 빌드 (DMG)

```bash
./scripts/build-release.sh
```

빌드 결과물: `src-tauri/target/release/bundle/dmg/macYTDL_0.1.0_aarch64.dmg`

## 문제 해결

### `Cannot read properties of undefined (reading 'invoke')`

DMG 문제가 아닙니다. **브라우저에서 앱을 연 경우** 발생합니다.

- ❌ `npm run dev` 후 `http://localhost:1420` 브라우저 접속
- ✅ `npm run tauri dev` 로 실행
- ✅ DMG에서 설치한 **macYTDL.app** 실행