import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import type { MetaFunction } from "react-router";
import { fleet } from "../data/fleet";
import { site } from "../data/site";
import { indianMobile } from "../lib/phone";
import { formatDate, setMinToday, travelDate } from "../lib/date";
import { buildWhatsAppLink, telLink } from "../lib/whatsapp";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { HowItWorks } from "../components/sections/HowItWorks";
import { FaqList } from "../components/shared/FaqList";
import { PageHero } from "../components/shared/PageHero";
import { services } from "../data/services";
import { buttonVariants } from "../components/ui/button";
import { cn } from "../lib/utils";

const title =
  "Contact Us | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
const description =
  "Contact Ganadeep Sai Tours & Travels in KPHB Colony, Hyderabad, call or WhatsApp us 24/7 for cab bookings, tempo traveller hire and tour packages. Send an enquiry and we reply with the fare.";
const canonical = `${site.siteUrl}/contact`;
const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = () => [
  { title },
  { name: "description", content: description },
  { property: "og:type", content: "website" },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: canonical },
  { property: "og:image", content: ogImage },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
  { name: "twitter:image", content: ogImage },
  { tagName: "link", rel: "canonical", href: canonical },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness"],
  "@id": `${site.siteUrl}/#business`,
  name: site.name,
  description,
  url: site.siteUrl,
  telephone: site.primaryPhone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "KPHB Colony",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 00:00-23:59",
  logo: `${site.siteUrl}/brand/logo-full.png`,
  image: ogImage,
  sameAs: [site.instagram].filter((href) => href.trim() !== ""),
};

const tripTypes = [
  { value: "local", label: "Local" },
  { value: "outstation", label: "Outstation" },
  { value: "airport", label: "Airport" },
  { value: "tour", label: "Tour Package" },
] as const;

type TripType = (typeof tripTypes)[number]["value"];

const tripTypeLabels: Record<TripType, string> = {
  local: "Local",
  outstation: "Outstation",
  airport: "Airport",
  tour: "Tour Package",
};

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: indianMobile,
  tripType: z.enum(["local", "outstation", "airport", "tour"]),
  pickup: z.string().trim().min(1, "Please enter a pickup location"),
  drop: z.string().trim().optional(),
  date: travelDate,
  vehicle: z.string().min(1, "Please choose a vehicle"),
  message: z.string().trim().optional(),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p role="alert" className="mt-1 text-sm font-medium text-destructive">{message}</p>;
}

export default function Contact() {
  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      tripType: "local",
      pickup: "",
      drop: "",
      date: "",
      vehicle: "Any vehicle",
      message: "",
    },
  });

  const tripType = watch("tripType");

  const onSubmit = (values: EnquiryValues) => {
    const lines = [
      "Hello Ganadeep Sai Tours, I would like to enquire about a trip.",
      "",
      `Trip type: ${tripTypeLabels[values.tripType]}`,
      `Pickup: ${values.pickup}`,
    ];
    if (values.drop) lines.push(`Drop: ${values.drop}`);
    lines.push(
      `Date: ${formatDate(values.date)}`,
      `Vehicle: ${values.vehicle}`,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
    );
    if (values.message) lines.push(`Details: ${values.message}`);
    window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp…");
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title="Call or WhatsApp us"
        text="Share your pickup, drop, date and vehicle, and we reply with the fare. Open 24/7."
        image="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Srisailam_Dam_%28Perspective%29.jpg/1280px-Srisailam_Dam_%28Perspective%29.jpg"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div className="space-y-5">
            <Card className="rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 font-display text-xl">
                  <Phone className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  Call us, 24/7
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {site.phones.map((phone) => (
                  <p key={phone}>
                    <a
                      href={telLink(phone)}
                      className={cn(buttonVariants({ size: "lg" }), "w-full")}
                    >
                      <Phone aria-hidden="true" />
                      Call {phone}
                    </a>
                  </p>
                ))}
                <p className="text-sm text-muted-foreground">
                  Open 24/7.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 font-display text-xl">
                  <MessageCircle className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  WhatsApp us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Prefer writing? Send your trip details on WhatsApp and we
                  will reply with the vehicle options and fare.
                </p>
                <a
                  href={buildWhatsAppLink(
                    "Hello Ganadeep Sai Tours, I want to enquire about a cab.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-gold-500 px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-gold-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 font-display text-xl">
                  <Mail className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href={`mailto:${site.email}`}
                  className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "h-auto w-full py-2 break-all whitespace-normal")}
                >
                  <Mail aria-hidden="true" />
                  {site.email}
                </a>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 font-display text-xl">
                  <MapPin className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  Visit us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base font-semibold text-navy-800">
                  {site.address}
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                  {site.hours}
                </p>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "gold" }), "mt-4")}
                >
                  View on Google Maps
                </a>
              </CardContent>
            </Card>
          </div>

          <Card className="h-fit rounded-2xl shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-2xl">
                Send an enquiry
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Fill this in and it opens WhatsApp with your trip details
                ready to send. No advance needed to enquire.
              </p>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-navy-800"
                    >
                      Your name
                    </label>
                    <Input
                      id="contact-name"
                      placeholder="Full name"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      {...register("name")}
                    />
                    <FieldError message={errors.name?.message} />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-semibold text-navy-800"
                    >
                      Phone number
                    </label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="10-digit mobile number"
                      autoComplete="tel"
                      aria-invalid={!!errors.phone}
                      {...register("phone")}
                    />
                    <FieldError message={errors.phone?.message} />
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-sm font-semibold text-navy-800">
                    Trip type
                  </span>
                  <Controller
                    name="tripType"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={(value: string) =>
                          field.onChange(value as TripType)
                        }
                      >
                        <SelectTrigger className="w-full" aria-label="Trip type">
                          <SelectValue placeholder="Choose a trip type" />
                        </SelectTrigger>
                        <SelectContent>
                          {tripTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError message={errors.tripType?.message} />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-pickup"
                      className="mb-1.5 block text-sm font-semibold text-navy-800"
                    >
                      Pickup location
                    </label>
                    <Input
                      id="contact-pickup"
                      placeholder="e.g. KPHB Colony, Hyderabad"
                      autoComplete="street-address"
                      aria-invalid={!!errors.pickup}
                      {...register("pickup")}
                    />
                    <FieldError message={errors.pickup?.message} />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-drop"
                      className="mb-1.5 block text-sm font-semibold text-navy-800"
                    >
                      Drop location / destination
                    </label>
                    <Input
                      id="contact-drop"
                      placeholder={
                        tripType === "tour"
                          ? "e.g. Tirupati Darshan"
                          : "Where are you going?"
                      }
                      {...register("drop")}
                    />
                    <FieldError message={errors.drop?.message} />
                  </div>
                </div>

                <div>
                  <label
              htmlFor="contact-date"
              className="mb-1.5 block text-sm font-semibold text-navy-800"
            >
              Travel date
            </label>
                  <Input
              id="contact-date"
              type="date"
              onFocus={setMinToday}
              aria-invalid={!!errors.date}
              {...register("date")}
            />
                  <FieldError message={errors.date?.message} />
                </div>

                <div>
                  <span className="mb-1.5 block text-sm font-semibold text-navy-800">
                    Vehicle
                  </span>
                  <Controller
                    name="vehicle"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Any vehicle" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Any vehicle">Any vehicle</SelectItem>
                          {fleet.map((vehicle) => (
                            <SelectItem key={vehicle.slug} value={vehicle.name}>
                              {vehicle.name} ({vehicle.seatsLabel} seater)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError message={errors.vehicle?.message} />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-navy-800"
                  >
                    Anything else? <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <Textarea
                    id="contact-message"
                    rows={4}
                    placeholder="e.g. 6 people travelling, need the car at 5 am, returning the same evening…"
                    {...register("message")}
                  />
                  <FieldError message={errors.message?.message} />
                </div>

                <Button
                  type="submit"
                  className="h-11 w-full bg-gold-500 text-base font-semibold text-navy-900 hover:bg-gold-300"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Send on WhatsApp
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  This opens WhatsApp with your details filled in.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 md:pb-28 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-navy-800 md:text-3xl">
          Find us in KPHB Colony, Hyderabad
        </h2>
        <iframe
          title="Map, KPHB Colony, Hyderabad"
          src="https://www.google.com/maps?q=KPHB+Colony+Hyderabad&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-6 h-[360px] w-full rounded-2xl border border-border md:h-[420px]"
        />
      </section>
      <HowItWorks />
      <FaqList title="Common questions" items={services.slice(0, 4).map((s) => s.faqs[0])} />
    </div>
  );
}
