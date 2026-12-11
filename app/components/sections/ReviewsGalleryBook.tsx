import { ExternalLink } from "lucide-react";
import { fleet } from "../../data/fleet";
import { packages } from "../../data/packages";
import { reviews, site } from "../../data/site";
import { useT } from "../../lib/i18n";
import { sized } from "../../lib/image";
import { QuickEnquiry } from "./QuickEnquiry";

// TODO: swap for the client's own gallery photos
const photos = [fleet[4], fleet[3], fleet[2], packages[2]];

const panel = "rounded-2xl border border-white/15 bg-white/5 p-5 md:p-6";

export function ReviewsGalleryBook() {
  const t = useT();
  return (
    <section className="bg-navy-950 py-14 md:py-20">
      <div className="wrap grid gap-6 lg:grid-cols-3">
        <div id="reviews" className={`${panel} scroll-mt-28`}>
          <h2 className="text-30 text-white">{t("Customer Reviews")}</h2>
          {reviews.length ? (
            <ul className="mt-4 space-y-4">
              {reviews.map((review) => (
                <li key={review.name} className="text-white/90">
                  <p>“{review.text}”</p>
                  <p className="mt-1 text-sm text-gold-300">{review.name}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-white/85">{t("Our customers share their experience on Google.")}</p>
          )}
          <a
            href={site.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-gold-500 px-6 text-sm font-semibold text-navy-950 transition-colors duration-200 hover:bg-gold-300"
          >
            {t("Read our reviews on Google")}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div id="gallery" className={`${panel} scroll-mt-28`}>
          <h2 className="text-30 text-white">{t("Photo Gallery")}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {photos.map((item) => {
              const image = item.image;
              const alt = item.imageAlt;
              return (
                <li key={image}>
                  <img
                    src={sized(image, 500)}
                    alt={alt}
                    width={500}
                    height={375}
                    loading="lazy"
                    className="aspect-4/3 w-full rounded-lg object-cover"
                  />
                </li>
              );
            })}
          </ul>
        </div>

        <div id="book" className="scroll-mt-28">
          <QuickEnquiry />
        </div>
      </div>
    </section>
  );
}
