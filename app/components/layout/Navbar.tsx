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

  // Inner pages open on a dark banner, so the strip around the bar starts navy there.
  const onBanner = pathname !== "/" && !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 py-3 transition-colors duration-250 md:py-4",
        onBanner ? "bg-navy-800" : "bg-transparent",
      )}
    >
      <div className="wrap">
        <div className="flex h-14 items-center justify-between gap-4 rounded-2xl bg-white pr-2 pl-4 shadow-card md:h-16 md:pr-3 md:pl-5">
          <Link to="/" aria-label="Ganadeep Sai Tours & Travels, home" className="shrink-0">
            <img
              src="/brand/logo-horizontal.svg"
              alt="Ganadeep Sai Tours & Travels"
              width={200}
              height={44}
              className="h-9 w-auto md:h-11"
            />
          </Link>

          {/* The logo is the way home, so the bar carries the other five links. */}
          <nav aria-label="Primary" className="hidden gap-1 nav:flex">
            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-btn px-3 py-2 text-sm font-semibold transition-colors duration-200",
                    isActive ? "bg-navy-800 text-white" : "text-navy-800 hover:bg-muted",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <p className="hidden text-right whitespace-nowrap xl:block">
              <span className="flex items-center justify-end gap-1.5 text-sm text-muted-foreground">
                <span aria-hidden="true" className="size-2 rounded-full bg-green-600" />
                {site.hoursShort}
              </span>
              <span className="block text-base leading-tight font-bold text-navy-800 tabular-nums">
                {site.primaryPhone}
              </span>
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
              className="flex size-10 cursor-pointer items-center justify-center rounded-btn text-navy-800 hover:bg-muted nav:hidden"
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
      </div>
    </header>
  );
}
