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

## 빌드

```bash
npm run tauri build
```