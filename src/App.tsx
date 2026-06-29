import { useState } from 'react';
import { invoke, isTauri } from '@tauri-apps/api/core';

interface QualityOption {
  label: string;
  value: string;
}

const qualityOptions: QualityOption[] = [
  { label: '최고 화질 (Best)', value: 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best' },
  { label: '1080p', value: 'bestvideo[height<=1080][ext=mp4]+bestaudio/best' },
  { label: '720p', value: 'bestvideo[height<=720][ext=mp4]+bestaudio/best' },
  { label: '480p', value: 'bestvideo[height<=480][ext=mp4]+bestaudio/best' },
  { label: '오디오만 (MP3)', value: 'audio' },
];

function App() {
  const [url, setUrl] = useState('');
  const [videoInfo, setVideoInfo] = useState<any>(null);
  const [selectedQuality, setSelectedQuality] = useState(qualityOptions[0].value);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const ensureTauri = () => {
    if (!isTauri()) {
      setStatusMessage(
        'Tauri 앱으로 실행해주세요. 브라우저(localhost)가 아닌 npm run tauri dev 또는 .app을 사용하세요.'
      );
      return false;
    }
    return true;
  };

  const fetchVideoInfo = async () => {
    if (!url || !ensureTauri()) return;
    setIsLoading(true);
    setStatusMessage('');

    try {
      const result = await invoke<string>('get_video_info', { url });
      const info = JSON.parse(result);
      setVideoInfo(info);
      setStatusMessage('정보를 불러왔습니다.');
    } catch (error: any) {
      setStatusMessage(`오류: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const startDownload = async () => {
    if (!url || !videoInfo || !ensureTauri()) return;

    setIsDownloading(true);
    setStatusMessage('다운로드 시작...');

    const outputTemplate = `~/Downloads/%(title)s.%(ext)s`;

    try {
      await invoke('download_video', {
        url,
        format: selectedQuality,
        outputTemplate,
      });
      setStatusMessage('다운로드가 완료되었습니다!');
    } catch (error: any) {
      setStatusMessage(`다운로드 실패: ${error}`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">macYTDL</h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="flex-1 bg-zinc-900 border border-zinc-700 rounded px-4 py-2 text-sm focus:outline-none focus:border-zinc-500"
          />
          <button
            onClick={fetchVideoInfo}
            disabled={isLoading || !url}
            className="bg-white text-black px-6 rounded font-medium disabled:opacity-50"
          >
            {isLoading ? '로딩 중...' : '정보 가져오기'}
          </button>
        </div>

        {videoInfo && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 mb-6">
            <div className="flex gap-4">
              {videoInfo.thumbnail && (
                <img
                  src={videoInfo.thumbnail}
                  alt="thumbnail"
                  className="w-32 h-20 object-cover rounded flex-shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-lg line-clamp-2">{videoInfo.title}</p>
                <p className="text-sm text-zinc-400 mt-1">
                  {videoInfo.uploader} • {Math.floor((videoInfo.duration || 0) / 60)}분
                </p>
              </div>
            </div>
          </div>
        )}

        {videoInfo && (
          <>
            <div className="mb-4">
              <label className="block text-sm text-zinc-400 mb-2">화질 선택</label>
              <select
                value={selectedQuality}
                onChange={(e) => setSelectedQuality(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded px-4 py-2 text-sm"
              >
                {qualityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={startDownload}
              disabled={isDownloading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-colors py-3 rounded-lg font-medium disabled:opacity-50"
            >
              {isDownloading ? '다운로드 중...' : '다운로드 시작'}
            </button>
          </>
        )}

        {statusMessage && (
          <p className="mt-4 text-sm text-zinc-400 text-center">{statusMessage}</p>
        )}
      </div>
    </div>
  );
}

export default App;