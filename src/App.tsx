import { useCallback, useRef } from "react";
import { CharterCopy } from "./components/CharterCopy";
import { Navbar } from "./components/Navbar";
import { OceanVideo } from "./components/OceanVideo";

export default function App() {
  const bar = useRef<HTMLElement>(null);
  // the progress line is written straight to the element, so the page never re-renders per frame
  const onProgress = useCallback((p: number) => {
    if (bar.current) bar.current.style.width = `${(p * 100).toFixed(2)}%`;
  }, []);

  return (
    <main>
      <section className="relative isolate h-screen min-h-[560px] overflow-hidden bg-deep supports-[height:100svh]:h-svh" aria-label="Wakeline private ocean charters">
        <OceanVideo onProgress={onProgress} />
        <Navbar />
        <CharterCopy barRef={bar} />
      </section>
    </main>
  );
}