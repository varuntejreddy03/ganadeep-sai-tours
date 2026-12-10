import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { navLinks, site } from "../../data/site";
import { cn } from "../../lib/utils";
import { callLink } from "../../lib/whatsapp";
import { buttonVariants } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const solid = !isHome || scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        solid ? "bg-white shadow-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:h-20 lg:px-8">
        <Link to="/" aria-label="Ganadeep Sai Tours & Travels — home">
          <img
            src={
              solid
                ? "/brand/logo-horizontal.svg"
                : "/brand/logo-horizontal-white.svg"
            }
            alt="Ganadeep Sai Tours & Travels"
            width={200}
            height={44}
            className="h-9 w-auto md:h-10"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                  solid
                    ? isActive
                      ? "bg-navy-50 text-gold-600"
                      : "text-navy-800 hover:text-gold-600"
                    : isActive
                      ? "bg-white/15 text-gold-300"
                      : "text-white hover:text-gold-300",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={callLink()}
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "bg-gold-500 font-semibold text-navy-900 hover:bg-gold-300 md:h-10 md:px-4 md:text-sm",
            )}
            aria-label={`Call Ganadeep Sai Tours now at ${site.primaryPhone}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Call Now</span>
            <span className="sm:hidden">Call</span>
          </a>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "lg:hidden",
                solid
                  ? "text-navy-800 hover:text-gold-600"
                  : "text-white hover:bg-white/10 hover:text-gold-300",
              )}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
            <SheetContent side="right" className="flex flex-col">
              <SheetHeader className="text-left">
                <SheetTitle className="font-display text-xl text-navy-800">
                  {site.shortName}
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile"
                className="mt-6 flex flex-col gap-1"
              >
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                        isActive
                          ? "bg-navy-50 text-gold-600"
                          : "text-navy-800 hover:bg-cream",
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-auto space-y-3 border-t border-border pt-6">
                <a
                  href={callLink()}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "w-full bg-gold-500 font-semibold text-navy-900 hover:bg-gold-300",
                  )}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {site.primaryPhone}
                </a>
                <p className="text-center text-sm text-muted-foreground">
                  {site.hours} · {site.address}
                </p>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="mx-auto flex items-center gap-1 text-sm font-semibold text-muted-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Close menu
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
