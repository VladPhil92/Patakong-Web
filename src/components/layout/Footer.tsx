import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");

  return (
    <footer className="bg-pk-dark border-t border-pk-gray-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-gradient-gold">
              PATAKONG
            </span>
            <p className="mt-3 text-sm text-pk-gray leading-relaxed">
              {t("description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-pk-gold uppercase tracking-wider mb-4">
              {t("quickLinks")}
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: tNav("home") },
                { href: "/nosotros", label: tNav("about") },
                { href: "/sedes", label: tNav("locations") },
                { href: "/menu", label: tNav("menu") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pk-gray hover:text-pk-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-pk-gold uppercase tracking-wider mb-4">
              {t("followUs")}
            </h3>
            <ul className="space-y-2">
              {[
                { href: "https://wa.me/573151234567", label: "WhatsApp", icon: "💬" },
                { href: "https://facebook.com/patakong", label: "Facebook", icon: "📘" },
                { href: "https://instagram.com/patakong", label: "Instagram", icon: "📸" },
                { href: "https://tiktok.com/@patakong", label: "TikTok", icon: "🎵" },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-pk-gray hover:text-pk-gold transition-colors duration-200"
                  >
                    <span>{social.icon}</span>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-pk-gold uppercase tracking-wider mb-4">
              {t("contact")}
            </h3>
            <ul className="space-y-2 text-sm text-pk-gray">
              <li>📍 Cartagena, Colombia</li>
              <li>📞 +57 315 123 4567</li>
              <li>✉️ info@patakong.com</li>
            </ul>
            <a
              href="https://wa.me/573151234567"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-pk-green/20 text-pk-green rounded-full text-sm font-medium hover:bg-pk-green/30 transition-colors"
            >
              💬 {t("orderWhatsapp")}
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-pk-gray-dark/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-pk-gray">
            &copy; {new Date().getFullYear()} Patakong. {t("rights")}
          </p>
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: i % 2 === 0 ? "#00C853" : "#FFD700",
                  opacity: 0.6,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
