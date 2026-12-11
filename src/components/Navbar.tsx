import { useEffect, useState } from "react";
import { bookLink, brand, navLinks } from "../data/content";
import { ArrowIcon, Dot, Logo } from "./Icons";

export function Navbar() {
  const [open, setOpen] = useState(false);

  // close with Escape or when the screen grows past the phone layout
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <header
        className="absolute inset-x-0 top-0 z-[5] flex items-center justify-between gap-4"
        style={{ padding: "calc(22px + env(safe-area-inset-top, 0px)) var(--side-r) 22px var(--side-l)" }}
      >
        <a href="#" className="flex animate-rise items-center gap-2.5 font-serif text-[26px] tracking-[.01em]" aria-label={`${brand} home`}>
          <Logo />
          {brand}
        </a>

        <nav className="glass hidden animate-rise gap-1 rounded-full p-[5px] min-[901px]:flex" style={{ animationDelay: ".25s" }} aria-label="Main">
          {navLinks.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={i === 0 ? "page" : undefined}
              className={`rounded-full px-4 py-[9px] text-[13px] tracking-[.02em] transition-colors duration-300 hover:bg-ink hover:text-deep ${
                i === 0 ? "bg-ink text-deep" : "text-ink/[.66]"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={bookLink.href}
          className="group hidden animate-rise items-center gap-2.5 whitespace-nowrap rounded-full bg-ink py-1.5 pl-[18px] pr-1.5 text-[13px] font-semibold text-deep transition-transform duration-500 ease-soft hover:-translate-y-0.5 min-[901px]:inline-flex"
          style={{ animationDelay: ".4s" }}
        >
          {bookLink.label}
          <Dot>
            <ArrowIcon />
          </Dot>
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="glass relative z-[6] h-11 w-11 rounded-full min-[901px]:hidden"
        >
          <i className={`absolute left-[13px] right-[13px] h-[1.6px] bg-ink transition-all duration-500 ease-soft ${open ? "top-[21.5px] rotate-45" : "top-[18px]"}`} />
          <i className={`absolute left-[13px] right-[13px] h-[1.6px] bg-ink transition-all duration-500 ease-soft ${open ? "top-[21.5px] -rotate-45" : "top-[25px]"}`} />
        </button>
      </header>

      {/* full-screen phone menu */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[4] flex flex-col justify-center gap-1.5 bg-deep/[.94] backdrop-blur-[20px] transition-all duration-500 ease-soft min-[901px]:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{ padding: "100px var(--side-r) 40px var(--side-l)" }}
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
      >
        {navLinks.map((l) => (
          <a key={l.label} href={l.href} tabIndex={open ? 0 : -1} className="font-serif text-[clamp(40px,11vw,56px)] leading-[1.08]">
            {l.label}
          </a>
        ))}
        <a href={bookLink.href} tabIndex={open ? 0 : -1} className="font-serif text-[clamp(40px,11vw,56px)] italic leading-[1.08] text-foam">
          {bookLink.label}
        </a>
      </div>
    </>
  );
}