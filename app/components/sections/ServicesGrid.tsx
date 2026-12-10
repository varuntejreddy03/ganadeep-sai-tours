import { services } from "../../data/services";
import { SectionHeading } from "../shared/SectionHeading";
import { ServiceCard } from "../shared/ServiceCard";

export function ServicesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <SectionHeading
        eyebrow="What we do"
        title="Cabs, tempo travellers & tours — all in one place"
        description="From a quick airport run to a week-long family holiday, one call covers the vehicle, the driver and the plan."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </section>
  );
}
