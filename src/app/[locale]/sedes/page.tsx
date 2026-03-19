import { useTranslations } from "next-intl";
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Store,
} from "lucide-react";

export default function SedesPage() {
  const t = useTranslations("Locations");

  const locations = [
    {
      name: t("location1Name"),
      address: t("location1Address"),
      hours: t("location1Hours"),
      phone: t("location1Phone"),
      mapsUrl:
        "https://www.google.com/maps/search/Patakong+Centro+Historico+Cartagena",
      color: "pk-gold",
      lat: 10.4236,
      lng: -75.5494,
    },
    {
      name: t("location2Name"),
      address: t("location2Address"),
      hours: t("location2Hours"),
      phone: t("location2Phone"),
      mapsUrl:
        "https://www.google.com/maps/search/Patakong+Bocagrande+Cartagena",
      color: "pk-green",
      lat: 10.3978,
      lng: -75.5574,
    },
    {
      name: t("location3Name"),
      address: t("location3Address"),
      hours: t("location3Hours"),
      phone: t("location3Phone"),
      mapsUrl:
        "https://www.google.com/maps/search/Patakong+Manga+Cartagena",
      color: "pk-gold",
      lat: 10.4119,
      lng: -75.5388,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pk-black via-pk-dark to-pk-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pk-green/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-pk-green/30 rounded-full mb-8">
            <Store className="w-4 h-4 text-pk-green" />
            <span className="text-sm text-pk-green font-medium">
              {locations.length} sedes
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold font-[family-name:var(--font-heading)] mb-6">
            <span className="text-gradient-green">{t("title")}</span>
          </h1>
          <p className="text-xl text-pk-gray max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Map Embed */}
      <section className="px-4 -mt-10 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-pk-gray-dark/50 shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62598.87697490973!2d-75.57230505!3d10.40264145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef62f992facf179%3A0x3afbe89329f6058f!2sCartagena%2C%20Bol%C3%ADvar%2C%20Colombia!5e0!3m2!1ses!2s!4v1"
              width="100%"
              height="400"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Patakong Locations Map"
            />
          </div>
        </div>
      </section>

      {/* Location Cards */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {locations.map((loc, idx) => (
              <div
                key={idx}
                className={`group relative rounded-2xl bg-pk-dark-card border border-pk-gray-dark/50 overflow-hidden hover:border-${loc.color}/40 transition-all duration-300 hover:-translate-y-2`}
              >
                {/* Top accent bar */}
                <div
                  className={`h-1 w-full bg-gradient-to-r ${
                    loc.color === "pk-gold"
                      ? "from-pk-gold to-pk-gold-dark"
                      : "from-pk-green to-pk-green-dark"
                  }`}
                />

                {/* Emoji placeholder for store image */}
                <div className="h-48 flex items-center justify-center bg-pk-dark/50">
                  <div className="text-center">
                    <span className="text-7xl">🏪</span>
                    <p className="mt-2 text-xs text-pk-gray">{loc.name}</p>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3
                    className={`text-xl font-bold font-[family-name:var(--font-heading)] text-${loc.color}`}
                  >
                    {loc.name}
                  </h3>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-pk-gray mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-pk-gray">
                        {loc.address}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-pk-gray flex-shrink-0" />
                      <span className="text-sm text-pk-gray">{loc.hours}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-pk-gray flex-shrink-0" />
                      <a
                        href={`tel:${loc.phone.replace(/\s/g, "")}`}
                        className="text-sm text-pk-gray hover:text-pk-gold transition-colors"
                      >
                        {loc.phone}
                      </a>
                    </div>
                  </div>

                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      loc.color === "pk-gold"
                        ? "bg-pk-gold/20 text-pk-gold hover:bg-pk-gold/30"
                        : "bg-pk-green/20 text-pk-green hover:bg-pk-green/30"
                    }`}
                  >
                    <Navigation className="w-4 h-4" />
                    {t("directions")}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blockchain-style decorative section */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto flex justify-center gap-4">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-sm rotate-45"
              style={{
                backgroundColor:
                  i % 2 === 0
                    ? "rgba(0,200,83,0.4)"
                    : "rgba(255,215,0,0.4)",
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
