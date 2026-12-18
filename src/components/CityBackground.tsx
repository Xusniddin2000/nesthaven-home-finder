import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import heroImage from "@/assets/hero-apartment.jpg";

const CityBackground = ({ className = "" }: { className?: string }) => {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReduced(query.matches); if (query.matches) video.current?.pause(); };
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return <div className={`city-background ${className}`}>
    <img src={heroImage} alt="Yorug‘ va zamonaviy kvartira interyeri" className="city-poster" fetchPriority="high" />
    {/* The city clip is connected once its render completes. */}
    <video ref={video} className="city-video" muted loop playsInline autoPlay={!reduced} poster={heroImage} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden="true" />
    <div className="city-overlay" />
    <button type="button" className="video-control" aria-label={playing ? "Fon videosini to‘xtatish" : "Fon videosini ijro etish"} onClick={() => { if (playing) video.current?.pause(); else video.current?.play().catch(() => setPlaying(false)); }}>{playing ? <Pause size={15} /> : <Play size={15} />}<span>{playing ? "Videoni to‘xtatish" : "Shahar manzarasi"}</span></button>
  </div>;
};
export default CityBackground;
