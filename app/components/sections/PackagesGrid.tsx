import { packages } from "../../data/packages";
import { PackageCard } from "../shared/PackageCard";
import { SectionHeading } from "../shared/SectionHeading";

export function PackagesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Popular tour packages"
        title="Ready-made trips, planned around your pace"
        description="Pilgrimages, city escapes and family holidays from Hyderabad — vehicle, driver and route handled for you."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((pkg) => (
          <PackageCard key={pkg.slug} pkg={pkg} />
        ))}
      </div>
    </section>
  );
}
