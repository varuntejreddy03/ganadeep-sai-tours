import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { site } from "../../data/site";
import { Reveal } from "../shared/Reveal";
import { QuickEnquiry } from "./QuickEnquiry";

/** What we do, said large, next to the booking form. */
export function Intro() {
  return (
    <section id="book" className="scroll-mt-20 py-18 md:scroll-mt-24 md:py-28">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_28rem] lg:gap-20">
        <Reveal>
          <p className="font-display text-30 leading-snug text-navy-800 md:text-44">
            Cabs, tempo travellers and tour packages from {site.address.split(",")[0]}. Tell us where
            and when, and we suggest a vehicle and confirm the fare before you book.
          </p>
          <Link
            to="/about"
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-navy-800/40 py-2 pr-2 pl-6 text-sm font-semibold text-navy-800 transition-colors duration-200 hover:border-navy-800"
          >
            About us
            <span className="flex size-8 items-center justify-center rounded-full border border-navy-800/40">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
        <QuickEnquiry />
      </div>
    </section>
  );
}
