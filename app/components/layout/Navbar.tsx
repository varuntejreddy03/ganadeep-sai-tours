import { Globe, Menu, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { navLinks, site } from "../../data/site";
import { LANGUAGE_SWITCH, useLang, useT } from "../../lib/i18n";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink, callLink, telLink } from "../../lib/whatsapp";
import { buttonVariants } from "../ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";

function LangToggle() {
  const { lang, choose } = useLang();
  const option = (code: "en" | "te", label: string) => (
    <button
      type="button"
      lang={code}
      aria-pressed={lang === code}
      onClick={() => choose(code)}
      className={cn(
        "cursor-pointer rounded-full px-3 py-0.5 font-semibold transition-colors duration-200",
        lang === code ? "bg-gold-500 text-navy-950" : "text-white/85 hover:text-white",
      )}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label="Language" className="flex items-center gap-1 text-sm">
      <Globe className="size-4 text-gold-300" aria-hidden="true" />
      {option("en", "English")}
      {option("te", "తెలుగు")}
    </div>
  );
}

const linkClass = (active: boolean) =>
  cn(
    "rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 xl:px-4",
    active ? "bg-gold-500 text-navy-950" : "text-white/90 hover:text-gold-300",
  );

export function Navbar() {
  const t = useT();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {LANGUAGE_SWITCH ? (
        <div className="bg-navy-900 text-white">
          <div className="wrap flex h-9 items-center justify-end">
            <LangToggle />
          </div>
        </div>
      ) : null}
      <header className="sticky top-0 z-50 border-b border-gold-500/30 bg-navy-950 text-white">
        <div className="wrap flex h-20 items-center justify-between gap-3 md:h-24">
          <Link to="/" aria-label="Ganadeep Sai Tours & Travels, home" className="shrink-0">
            <img
              src="/brand/logo-horizontal-white.svg"
              alt="Ganadeep Sai Tours & Travels"
              width={200}
              height={44}
              className="h-10 w-auto md:h-12 xl:h-14"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center nav:flex">
            {navLinks.map((link) =>
              link.hash ? (
                <a key={link.to} href={link.to} className={linkClass(false)}>
                  {t(link.label)}
                </a>
              ) : (
                <NavLink key={link.to} to={link.to} end={link.to === "/"} className={({ isActive }) => linkClass(isActive)}>
                  {t(link.label)}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-3 rounded-full border border-gold-500 bg-gold-500/10 px-4 py-1.5 nav:flex">
              <Phone className="size-5 text-gold-300" aria-hidden="true" />
              <span className="flex flex-col text-sm leading-tight font-bold tabular-nums">
                {site.phones.map((phone) => (
                  <a key={phone} href={telLink(phone)} className="hover:text-gold-300">
                    {phone}
                  </a>
                ))}
              </span>
            </div>
            <a
              href={callLink()}
              className={cn(buttonVariants({ variant: "gold" }), "nav:hidden max-sm:px-3")}
              aria-label={`Call Ganadeep Sai Tours on ${site.primaryPhone}`}
            >
              <Phone aria-hidden="true" />
              {t("Call")}
            </a>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className="flex size-10 cursor-pointer items-center justify-center rounded-btn hover:bg-white/10 nav:hidden"
              >
                <Menu className="size-6" aria-hidden="true" />
              </button>
              <SheetContent side="right" className="flex w-5/6 flex-col gap-0 p-5">
                <SheetHeader className="p-0 pt-1 text-left">
                  <SheetTitle className="text-xl text-navy-800">{site.shortName}</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const cls = "border-l-2 px-4 py-3 text-base font-semibold border-transparent text-navy-800";
                    return link.hash ? (
                      <a key={link.to} href={link.to} onClick={() => setMenuOpen(false)} className={cls}>
                        {t(link.label)}
                      </a>
                    ) : (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        end={link.to === "/"}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) => cn(cls, isActive && "border-gold-500 text-gold-700")}
                      >
                        {t(link.label)}
                      </NavLink>
                    );
                  })}
                </nav>
                <div className="mt-auto space-y-3 border-t border-border pt-6">
                  {site.phones.map((phone) => (
                    <a key={phone} href={telLink(phone)} className={cn(buttonVariants({ variant: "gold", size: "lg" }), "w-full")}>
                      <Phone aria-hidden="true" />
                      {phone}
                    </a>
                  ))}
                  <a
                    href={buildWhatsAppLink("Hi, I want to ask about a cab.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
                  >
                    <MessageCircle aria-hidden="true" />
                    {t("WhatsApp us")}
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
    </>
  );
}
