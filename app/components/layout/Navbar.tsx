import { Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { navLinks, site } from "../../data/site";
import { cn } from "../../lib/utils";
import { callLink } from "../../lib/whatsapp";
import { buttonVariants } from "../ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = pathname !== "/" || scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-250",
        solid ? "border-white/10 bg-navy-800" : "border-transparent bg-transparent",
      )}
    >
      <div className="wrap grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4 md:h-20">
        <Link to="/" aria-label="Ganadeep Sai Tours & Travels, home">
          <img
            src="/brand/logo-horizontal-white.svg"
            alt="Ganadeep Sai Tours & Travels"
            width={200}
            height={44}
            className="h-9 w-auto md:h-10"
          />
        </Link>

        {/* The logo is the way home, so the bar carries the other five links. */}
        <nav aria-label="Primary" className="hidden justify-center gap-8 nav:flex">
          {navLinks.slice(1).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "border-b-2 py-1 text-sm font-semibold transition-colors duration-200",
                  isActive
                    ? "border-gold-500 text-gold-300"
                    : "border-transparent text-white hover:text-gold-300",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="col-start-3 flex items-center gap-3">
          <p className="hidden items-center gap-2 text-sm whitespace-nowrap text-white xl:flex">
            <span aria-hidden="true" className="size-2 rounded-full bg-green-400" />
            {site.hoursShort}
          </p>
          <a
            href={callLink()}
            className={buttonVariants({ variant: "gold" })}
            aria-label={`Call Ganadeep Sai Tours on ${site.primaryPhone}`}
          >
            <Phone aria-hidden="true" />
            <span className="max-sm:hidden">Call now</span>
            <span className="sm:hidden">Call</span>
          </a>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex size-10 cursor-pointer items-center justify-center rounded-btn text-white hover:bg-white/10 nav:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
            <SheetContent side="right" className="flex flex-col">
              <SheetHeader className="text-left">
                <SheetTitle className="text-xl text-navy-800">{site.shortName}</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "border-l-2 px-4 py-3 text-base font-semibold",
                        isActive ? "border-gold-500 text-gold-700" : "border-transparent text-navy-800",
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-auto space-y-3 border-t border-border pt-6">
                <a href={callLink()} className={cn(buttonVariants({ variant: "gold", size: "lg" }), "w-full")}>
                  <Phone aria-hidden="true" />
                  Call {site.primaryPhone}
                </a>
                <p className="text-center text-sm text-muted-foreground">
                  {site.hours} · {site.address}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
