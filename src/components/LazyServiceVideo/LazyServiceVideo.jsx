
import { useEffect, useRef } from "react";

function LazyServiceVideo({ src, label }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!video.src) {
              video.src = src;
              video.load();
            }

            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        rootMargin: "150px",
        threshold: 0.1,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className="service-video"
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    >
      Your browser does not support video.
    </video>
  );
}

export default LazyServiceVideo;
