use std::path::PathBuf;
use std::process::Command;
use tauri::{AppHandle, Manager};

fn ytdlp_path(app: &AppHandle) -> Result<PathBuf, String> {
    let resource_path = app
        .path()
        .resolve("resources/yt-dlp_macos", tauri::path::BaseDirectory::Resource)
        .map_err(|e| format!("바이너리 경로 실패: {}", e))?;

    if resource_path.exists() {
        return Ok(resource_path);
    }

    let dev_path = PathBuf::from("resources/yt-dlp_macos");
    if dev_path.exists() {
        return Ok(dev_path);
    }

    Err("yt-dlp 바이너리를 찾을 수 없습니다.".to_string())
}

#[tauri::command]
pub async fn get_video_info(app: AppHandle, url: String) -> Result<String, String> {
    let ytdlp = ytdlp_path(&app)?;
    let output = Command::new(&ytdlp)
        .args(["-J", "--no-playlist", &url])
        .output()
        .map_err(|e| format!("명령 실행 실패: {}", e))?;

    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).to_string())
    } else {
        Err(String::from_utf8_lossy(&output.stderr).to_string())
    }
}

#[tauri::command]
pub async fn download_video(
    app: AppHandle,
    url: String,
    format: String,
    output_template: String,
) -> Result<(), String> {
    let ytdlp = ytdlp_path(&app)?;
    let mut args = vec!["-o", &output_template, "--no-playlist", &url];

    if format == "audio" {
        args.extend(["-x", "--audio-format", "mp3", "--audio-quality", "0"]);
    } else {
        args.extend(["-f", &format]);
    }

    let status = Command::new(&ytdlp)
        .args(&args)
        .status()
        .map_err(|e| format!("다운로드 실패: {}", e))?;

    if status.success() {
        Ok(())
    } else {
        Err("yt-dlp 실행에 실패했습니다.".to_string())
    }
}