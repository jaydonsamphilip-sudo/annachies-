import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { SECTION_IDS, scrollToSection } from "@/constants";
import { useTheme } from "@/theme";

const LINKS = [
  { label: "Menu", id: SECTION_IDS.menu },
  { label: "About", id: SECTION_IDS.about },
  { label: "Visit", id: SECTION_IDS.visit },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-cream/10 bg-forest-950/60 shadow-[0_1px_0_rgb(255_255_255/0.05)_inset] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-forest-950/20 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
        <button
          onClick={() => go(SECTION_IDS.hero)}
          className="font-serif text-xl tracking-[0.35em] text-cream md:text-2xl"
        >
          ANNACHIES
        </button>

        <nav className="hidden items-center gap-10 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="group relative text-xs font-medium uppercase tracking-[0.25em] text-cream-dim transition-colors hover:text-amber-brand"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-amber-brand transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onClick={toggle}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-cream/5 text-cream transition-all duration-300 hover:border-amber-brand hover:text-amber-brand"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onClick={toggle}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-cream/5 text-cream transition-all duration-300 hover:border-amber-brand hover:text-amber-brand"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-px w-6 bg-cream transition-transform duration-300 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 bg-cream transition-transform duration-300 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-cream/10 bg-forest-950/60 px-6 pb-8 pt-2 backdrop-blur-xl backdrop-saturate-150 md:hidden">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="block w-full py-3 text-left font-serif text-2xl text-cream transition-colors hover:text-amber-brand"
            >
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
