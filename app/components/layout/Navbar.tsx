import { Menu, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { navLinks, site } from "../../data/site";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink, callLink } from "../../lib/whatsapp";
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
        solid ? "border-border bg-cream text-navy-800" : "border-white/20 bg-transparent text-white",
      )}
    >
      <div className="wrap flex h-20 items-center justify-between gap-2 sm:gap-4 md:h-24">
        <Link to="/" aria-label="Ganadeep Sai Tours & Travels, home" className="shrink-0">
          <img
            src={solid ? "/brand/logo-horizontal.svg" : "/brand/logo-horizontal-white.svg"}
            alt="Ganadeep Sai Tours & Travels"
            width={200}
            height={44}
            className="h-10 w-auto md:h-12 xl:h-16"
          />
        </Link>

        <nav
          aria-label="Primary"
          className={cn(
            "hidden items-center rounded-full border p-1 nav:flex",
            solid ? "border-border bg-white" : "border-white/25 bg-navy-950/40 backdrop-blur",
          )}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-2.5 py-2 text-sm font-semibold transition-colors duration-200 xl:px-5 xl:text-base",
                  isActive
                    ? solid
                      ? "bg-navy-800 text-white"
                      : "bg-white text-navy-800"
                    : "hover:bg-current/10",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 md:gap-4">
          <a href={callLink()} className="hidden text-sm font-medium whitespace-nowrap tabular-nums underline-offset-4 hover:underline xl:block">
            {site.primaryPhone}
          </a>
          <a
            href={callLink()}
            className={cn(buttonVariants({ variant: "gold" }), "max-sm:px-3 xl:h-12 xl:px-6 xl:text-base")}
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
              className="flex size-10 cursor-pointer items-center justify-center rounded-btn hover:bg-current/10 nav:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
            <SheetContent side="right" className="flex w-5/6 flex-col gap-0 p-5">
              <SheetHeader className="p-0 pt-1 text-left">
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
                <a
                  href={buildWhatsAppLink("Hi, I want to ask about a cab.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
                >
                  <MessageCircle aria-hidden="true" />
                  WhatsApp us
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
