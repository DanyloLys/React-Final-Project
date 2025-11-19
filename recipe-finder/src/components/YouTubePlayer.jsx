import React from "react"

export default function YouTubePlayer({ url }) {
    // --- Не рендеримо нічого, якщо URL не переданий ---
    if (!url) return null

    // --- Перевіряємо, чи URL належить YouTube ---
    const isYouTube = url.includes("youtube.com/watch") || url.includes("youtu.be")

    if (!isYouTube) {
        return (
            <p>
                <a href={url} target="_blank" rel="noreferrer">
                    Video
                </a>
            </p>
        )
    }

    // --- Витягуємо ID відео з URL для вставки в iframe ---
    let videoId = null

    if (url.includes("watch?v=")) {
        videoId = url.split("v=")[1]?.split("&")[0]
    } else if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1]?.split("?")[0]
    }

    if (!videoId) {
        return (
            // --- Якщо це не YouTube, просто рендеримо посилання на відео ---
            <p>
                <a href={url} target="_blank" rel="noreferrer">
                    Video
                </a>
            </p>
        )
    }

    return (
        <div
            className='video' >
            {/* --- Адаптивний iframe для YouTube відео (16:9) --- */}
            <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title="YouTube video"
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                    borderRadius: "8px",
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />
        </div>
    )
}