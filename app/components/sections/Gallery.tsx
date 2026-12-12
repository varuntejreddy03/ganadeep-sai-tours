import { fleet } from "../../data/fleet";
import { packages } from "../../data/packages";
import { useT } from "../../lib/i18n";
import { sized } from "../../lib/image";
import { GoldHeading } from "../shared/GoldHeading";

const places = ["tirupati-darshan", "srisailam", "yadagirigutta", "vijayawada-kanaka-durga", "araku-valley", "goa-trip"];

const photos = [
  ...fleet.map((v) => ({ label: v.name, image: v.image, alt: v.imageAlt })),
  ...places.map((slug) => {
    const pkg = packages.find((p) => p.slug === slug)!;
    return { label: pkg.title, image: pkg.image, alt: pkg.imageAlt };
  }),
];

export function Gallery() {
  const t = useT();
  return (
    <section id="gallery" className="scroll-mt-24 bg-navy-950 py-14 md:py-20">
      <div className="wrap">
        <GoldHeading title={t("Travel & Vehicle Gallery")} />
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {photos.map((photo) => (
            <li key={photo.label}>
              <figure className="relative aspect-4/3 overflow-hidden rounded-xl">
                <img
                  src={sized(photo.image, 500)}
                  alt={photo.alt}
                  width={500}
                  height={375}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent px-3 pt-8 pb-2 text-sm font-semibold text-white">
                  {t(photo.label)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {/* Drop this line once every vehicle photo is the client's own. */}
        <p className="mt-4 text-center text-sm text-white/70">
          {t("The Urbania is our own vehicle. Other vehicle photos are representative.")}
        </p>
      </div>
    </section>
  );
}
