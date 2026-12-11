import { useEffect, useRef, useState } from "react";
import { media } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * The full-screen background film. It plays, dips to deep navy just before the end and starts again,
 * so the loop never jumps. `onProgress` gets 0 to 1 every frame for the progress line.
 */
export function OceanVideo({ onProgress }: { onProgress?: (p: number) => void }) {
  const film = useRef<HTMLVideoElement>(null);
  const [dark, setDark] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = film.current;
    if (!v) return;

    // reduced motion: hold on the last frame, the boat already in place
    if (reduce) {
      const hold = () => {
        v.currentTime = Math.max(0, v.duration - 0.05);
        setDark(false);
        onProgress?.(1);
      };
      if (v.readyState >= 1) hold();
      else v.addEventListener("loadedmetadata", hold, { once: true });
      return () => v.removeEventListener("loadedmetadata", hold);
    }

    let dipping = false;
    let raf = 0;
    const start = () => {
      dipping = false;
      v.currentTime = Math.min(2, Math.max(0, (v.duration || 0) - 0.5));
      v.play().catch(() => {});
      requestAnimationFrame(() => setDark(false));
    };
    const onTime = () => {
      if (!dipping && v.duration && v.currentTime > v.duration - 1.1) {
        dipping = true;
        setDark(true);
      }
    };
    const onVisibility = () => (document.hidden ? v.pause() : v.play().catch(() => {}));
    const tick = () => {
      if (v.duration) onProgress?.(v.currentTime / v.duration);
      raf = requestAnimationFrame(tick);
    };

    if (v.readyState >= 2) start();
    else v.addEventListener("loadeddata", start, { once: true });
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", start);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      v.pause();
      v.removeEventListener("loadeddata", start);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", start);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce, onProgress]);

  return (
    <>
      <video
        ref={film}
        src={media.video}
        poster={media.poster}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 -z-[3] h-full w-full animate-drift object-cover motion-reduce:animate-none"
      />
      {/* navy dip at the loop point */}
      <div
        className={`pointer-events-none absolute inset-0 -z-[2] bg-deep transition-opacity duration-[1100ms] motion-reduce:transition-none ${dark ? "opacity-100" : "opacity-0"}`}
      />
      {/* top and bottom shade so the text always reads */}
      <div
        className="pointer-events-none absolute inset-0 -z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,17,28,.78) 0%, rgba(4,17,28,.35) 26%, rgba(4,17,28,0) 40%), linear-gradient(to top, rgba(4,17,28,.88) 0%, rgba(4,17,28,.45) 24%, rgba(4,17,28,0) 42%), radial-gradient(120% 80% at 0% 100%, rgba(4,17,28,.55), transparent 60%)",
        }}
      />
    </>
  );
}