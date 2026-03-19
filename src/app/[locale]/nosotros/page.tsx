import { useTranslations } from "next-intl";
import {
  Award,
  Lightbulb,
  HeartHandshake,
  MapPin,
  Target,
  Eye,
  Gem,
} from "lucide-react";

export default function NosotrosPage() {
  const t = useTranslations("About");

  const values = [
    { icon: Award, label: t("value1") },
    { icon: Lightbulb, label: t("value2") },
    { icon: HeartHandshake, label: t("value3") },
    { icon: MapPin, label: t("value4") },
  ];

  const timeline = [
    { year: t("timeline1Year"), event: t("timeline1"), align: "right" },
    { year: t("timeline2Year"), event: t("timeline2"), align: "left" },
    { year: t("timeline3Year"), event: t("timeline3"), align: "right" },
    { year: t("timeline4Year"), event: t("timeline4"), align: "left" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pk-black via-pk-dark to-pk-black" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-pk-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-pk-gold/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-pk-gold/30 rounded-full mb-8">
            <Gem className="w-4 h-4 text-pk-gold" />
            <span className="text-sm text-pk-gold font-medium">Patakong</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold font-[family-name:var(--font-heading)] mb-6">
            <span className="text-gradient-gold">{t("title")}</span>
          </h1>
          <p className="text-xl text-pk-gray max-w-2xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-10 md:p-14">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-1 h-20 bg-gradient-to-b from-pk-gold to-pk-green rounded-full flex-shrink-0" />
              <p className="text-lg md:text-xl text-pk-gray leading-relaxed">
                {t("story")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-pk-dark">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="border-glow-green rounded-2xl p-8 bg-pk-dark-card/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full bg-pk-green/10">
                <Target className="w-6 h-6 text-pk-green" />
              </div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-pk-green">
                {t("missionTitle")}
              </h2>
            </div>
            <p className="text-pk-gray leading-relaxed">{t("mission")}</p>
          </div>

          {/* Vision */}
          <div className="border-glow-gold rounded-2xl p-8 bg-pk-dark-card/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full bg-pk-gold/10">
                <Eye className="w-6 h-6 text-pk-gold" />
              </div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-pk-gold">
                {t("visionTitle")}
              </h2>
            </div>
            <p className="text-pk-gray leading-relaxed">{t("vision")}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-center mb-14">
            <span className="text-gradient-gold">{t("valuesTitle")}</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="text-center p-6 rounded-2xl bg-pk-dark-card border border-pk-gray-dark/50 hover:border-pk-gold/30 transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-pk-gold/10 mb-4 group-hover:bg-pk-gold/20 transition-colors">
                  <value.icon className="w-7 h-7 text-pk-gold" />
                </div>
                <p className="text-sm font-semibold text-pk-white">
                  {value.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-pk-dark">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-center mb-14">
            <span className="text-gradient-green">{t("timelineTitle")}</span>
          </h2>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-pk-gold via-pk-green to-pk-gold" />

            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  className={`relative flex items-center ${
                    item.align === "right" ? "justify-start" : "justify-end"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-pk-gold border-2 border-pk-dark z-10" />

                  <div
                    className={`w-5/12 glass rounded-xl p-6 ${
                      item.align === "right" ? "mr-auto" : "ml-auto"
                    }`}
                  >
                    <span className="text-2xl font-bold text-pk-gold font-[family-name:var(--font-heading)]">
                      {item.year}
                    </span>
                    <p className="mt-2 text-sm text-pk-gray">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery placeholder */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: "🥘", label: "Patacón Clásico" },
              { emoji: "👨‍🍳", label: "Nuestro Chef" },
              { emoji: "🏪", label: "Restaurante" },
              { emoji: "🌴", label: "Cartagena" },
              { emoji: "🍽️", label: "Servicio" },
              { emoji: "🥑", label: "Ingredientes" },
              { emoji: "🎉", label: "Eventos" },
              { emoji: "💛", label: "Comunidad" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-2xl bg-pk-dark-card border border-pk-gray-dark/30 flex flex-col items-center justify-center gap-3 hover:border-pk-gold/30 transition-colors group"
              >
                <span className="text-5xl group-hover:scale-110 transition-transform">
                  {item.emoji}
                </span>
                <span className="text-xs text-pk-gray">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
