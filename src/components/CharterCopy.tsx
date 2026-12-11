import type { Ref } from "react";
import { hero, position, slides, stats } from "../data/content";
import { ArrowIcon, Dot, PlayIcon } from "./Icons";

const delay = (s: number) => ({ animationDelay: `${s}s` });

/** Headline on the calm water at the top, everything else at the bottom, so the boat and its wake stay clear. */
export function CharterCopy({ barRef }: { barRef: Ref<HTMLElement> }) {
  return (
    <>
      <p
        className="absolute z-[3] m-0 hidden animate-rise text-right text-[11px] uppercase leading-[1.9] tracking-[.18em] text-ink/[.66] min-[901px]:block"
        style={{ top: "calc(104px + env(safe-area-inset-top, 0px))", right: "var(--side-r)", ...delay(0.55) }}
        aria-label="Current position"
      >
        {position.label}
        <b className="block font-medium tracking-[.14em] text-ink">{position.coords}</b>
        {position.sea}
      </p>

      <div className="absolute z-[3]" style={{ left: "var(--side-l)", right: "var(--side-r)", top: "calc(clamp(88px, 12vh, 124px) + env(safe-area-inset-top, 0px))" }}>
        <span className="inline-flex animate-rise items-center gap-2.5 text-[11.5px] uppercase tracking-[.2em] text-foam before:h-px before:w-7 before:bg-current" style={delay(0.25)}>
          {hero.eyebrow}
        </span>
        <h1 className="m-0 mt-4 animate-rise font-serif text-[clamp(40px,min(6vw,9vh),96px)] font-normal leading-[.94] tracking-[-.02em]" style={delay(0.4)}>
          {hero.title}
          <br />
          <em className="whitespace-nowrap text-foam">{hero.titleAccent}</em>
        </h1>
      </div>

      <div
        className="absolute z-[3] flex items-end justify-between gap-8 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-7"
        style={{ left: "var(--side-l)", right: "var(--side-r)", bottom: "calc(clamp(28px, 6vh, 64px) + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="min-w-0 max-w-[460px]">
          <p className="m-0 animate-rise text-[clamp(15px,1.2vw,17px)] leading-relaxed text-ink/[.66] [@media(max-height:640px)]:hidden" style={delay(0.55)}>
            {hero.lede}
          </p>
          <div className="mt-[30px] flex animate-rise flex-wrap gap-3" style={delay(0.7)}>
            <a
              href={hero.primary.href}
              className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-[7px] pl-[22px] pr-[7px] text-sm font-semibold text-deep transition-transform duration-500 ease-soft hover:-translate-y-0.5 max-[520px]:text-[13px]"
            >
              {hero.primary.label}
              <Dot>
                <ArrowIcon />
              </Dot>
            </a>
            <a
              href={hero.secondary.href}
              className="glass group inline-flex items-center gap-3 whitespace-nowrap rounded-full py-[7px] pl-[7px] pr-[22px] text-sm font-semibold transition-transform duration-500 ease-soft hover:-translate-y-0.5 max-[520px]:text-[13px]"
            >
              <Dot light>
                <PlayIcon />
              </Dot>
              {hero.secondary.label}
            </a>
          </div>
        </div>

        <div className="flex shrink-0 animate-rise flex-col items-end gap-[22px] max-[900px]:w-full max-[900px]:items-start" style={delay(0.85)}>
          <div className="flex gap-[clamp(24px,3vw,48px)] max-[900px]:w-full">
            {stats.map((s) => (
              <div key={s.label} className="min-w-[112px] border-t border-ink/[.18] pt-3.5 max-[1100px]:min-w-[96px] max-[900px]:min-w-0 max-[900px]:flex-1">
                <b className="block font-serif text-[clamp(34px,3.4vw,52px)] font-normal leading-none tabular-nums">
                  {s.value}
                  {s.unit && <small className="ml-1 font-sans text-[13px] tracking-[.04em] text-ink/[.66]">{s.unit}</small>}
                </b>
                <span className="mt-2 block text-xs text-ink/[.66]">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3.5 text-xs tabular-nums tracking-[.16em] text-ink/[.66] max-[520px]:hidden" aria-hidden="true">
            <b className="font-medium text-ink">{slides.current}</b>
            <span className="relative h-0.5 w-[140px] overflow-hidden rounded-sm bg-ink/[.18]">
              <i ref={barRef} className="absolute inset-y-0 left-0 w-0 bg-ink" />
            </span>
            {slides.total}
          </div>
        </div>
      </div>
    </>
  );
}