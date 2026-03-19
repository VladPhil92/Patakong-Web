import { useTranslations } from "next-intl";
import Link from "next/link";
import {
  Leaf,
  Zap,
  Heart,
  Star,
  Quote,
  ArrowRight,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";

export default function HomePage() {
  const t = useTranslations("Home");

  const featuredProducts = [
    {
      name: "Patacón Clásico",
      desc: "Carne desmechada, queso, hogao y aguacate",
      price: "$18.000",
      image: "🥘",
    },
    {
      name: "Patacón Pollo BBQ",
      desc: "Pollo desmechado, salsa BBQ, queso mozzarella",
      price: "$20.000",
      image: "🍗",
    },
    {
      name: "Chips Costeños",
      desc: "Chips de plátano con salsas artesanales",
      price: "$12.000",
      image: "🍟",
    },
    {
      name: "Combo Patakong",
      desc: "Patacón + Bebida + Chips Costeños",
      price: "$28.000",
      image: "🎉",
    },
  ];

  const testimonials = [
    { text: t("testimonial1"), author: t("testimonial1Author"), rating: 5 },
    { text: t("testimonial2"), author: t("testimonial2Author"), rating: 5 },
    { text: t("testimonial3"), author: t("testimonial3Author"), rating: 4 },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-pk-black via-pk-dark to-pk-black" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-pk-green/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-pk-gold/10 rounded-full blur-3xl" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,215,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-pk-gold" />
            <UtensilsCrossed className="w-5 h-5 text-pk-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-pk-gold" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold font-[family-name:var(--font-heading)] leading-tight mb-6">
            <span className="text-gradient-gold">{t("heroTitle")}</span>
          </h1>

          <p className="text-lg md:text-xl text-pk-gray max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("heroSubtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/menu"
              className="group flex items-center gap-2 px-8 py-4 bg-pk-green text-pk-black font-bold rounded-full text-lg hover:bg-pk-green-light transition-all duration-300 hover:scale-105 glow-green"
            >
              <ShoppingBag className="w-5 h-5" />
              {t("orderNow")}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/menu"
              className="flex items-center gap-2 px-8 py-4 border border-pk-gold/40 text-pk-gold rounded-full text-lg hover:bg-pk-gold/10 transition-all duration-300"
            >
              {t("viewMenu")}
            </Link>
          </div>

          {/* Blockchain-style decorative blocks */}
          <div className="mt-16 flex justify-center gap-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-sm border border-pk-gold/40 rotate-45"
                style={{
                  animationDelay: `${i * 200}ms`,
                  opacity: 0.4 + i * 0.15,
                  backgroundColor:
                    i === 2 ? "rgba(255,215,0,0.3)" : "transparent",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-gradient-to-r from-pk-green-dark via-pk-green to-pk-green-dark py-4">
        <p className="text-center text-pk-black font-bold text-lg tracking-wide">
          {t("promoBanner")}
        </p>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-gradient-gold mb-4">
              {t("featuredTitle")}
            </h2>
            <p className="text-pk-gray text-lg">{t("featuredSubtitle")}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, idx) => (
              <div
                key={idx}
                className="group relative bg-pk-dark-card rounded-2xl p-6 border border-pk-gray-dark/50 hover:border-pk-gold/40 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-pk-gold/5 to-transparent" />

                <div className="relative z-10">
                  <div className="text-6xl mb-4">{product.image}</div>
                  <h3 className="text-lg font-bold text-pk-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-pk-gray mb-4">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-pk-green">
                      {product.price}
                    </span>
                    <button className="px-4 py-2 bg-pk-gold/20 text-pk-gold rounded-full text-sm font-medium hover:bg-pk-gold/30 transition-colors">
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Patakong */}
      <section className="py-20 px-4 bg-pk-dark">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-center mb-14">
            <span className="text-gradient-green">{t("whyTitle")}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: t("whyFresh"),
                desc: t("whyFreshDesc"),
                color: "pk-green",
              },
              {
                icon: Zap,
                title: t("whyFast"),
                desc: t("whyFastDesc"),
                color: "pk-gold",
              },
              {
                icon: Heart,
                title: t("whyLove"),
                desc: t("whyLoveDesc"),
                color: "pk-green",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="text-center p-8 rounded-2xl border-glow-gold bg-pk-dark-card/50 hover:bg-pk-dark-card transition-all duration-300"
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-${item.color}/10 mb-6`}
                >
                  <item.icon className={`w-8 h-8 text-${item.color}`} />
                </div>
                <h3 className="text-xl font-bold text-pk-white mb-3">
                  {item.title}
                </h3>
                <p className="text-pk-gray leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-center mb-14">
            <span className="text-gradient-gold">
              {t("testimonialsTitle")}
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="glass rounded-2xl p-8 relative"
              >
                <Quote className="w-8 h-8 text-pk-gold/30 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-pk-gold"
                      fill="#FFD700"
                    />
                  ))}
                </div>
                <p className="text-pk-gray leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <p className="text-sm font-semibold text-pk-gold">
                  — {testimonial.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-pk-dark to-pk-black">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-pk-white mb-6">
            ¿Listo para probar el mejor patacón?
          </h2>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-10 py-5 bg-pk-gold text-pk-black font-bold rounded-full text-lg hover:bg-pk-gold-light transition-all duration-300 hover:scale-105 glow-gold"
          >
            <ShoppingBag className="w-5 h-5" />
            {t("orderNow")}
          </Link>
        </div>
      </section>
    </div>
  );
}
