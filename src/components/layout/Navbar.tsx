"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Menu, X, ChevronDown, User, ShoppingBag } from "lucide-react";
import LanguageToggle from "../common/LanguageToggle";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const t = useTranslations("Nav");
  const { openCart, getItemCount } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuDropdown, setMenuDropdown] = useState(false);
  const [accountDropdown, setAccountDropdown] = useState(false);
  const cartItemCount = getItemCount();

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/nosotros", label: t("about") },
    { href: "/sedes", label: t("locations") },
  ];

  const menuCategories = [
    { href: "/menu?cat=patacones", label: t("categories.patacones") },
    { href: "/menu?cat=entradas", label: t("categories.entradas") },
    { href: "/menu?cat=bebidas", label: t("categories.bebidas") },
    { href: "/menu?cat=combos", label: t("categories.combos") },
  ];

  const accountLinks = [
    { href: "/dashboard", label: t("dashboard") },
    { href: "/dashboard/pedidos", label: t("orders") },
    { href: "/dashboard/puntos", label: t("points") },
    { href: "/dashboard/perfil", label: t("profile") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.jpg"
              alt="Patakong Logo"
              width={180}
              height={50}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-pk-white hover:text-pk-gold transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}

            {/* Menu Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMenuDropdown(true)}
              onMouseLeave={() => setMenuDropdown(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-pk-white hover:text-pk-gold transition-colors duration-200">
                {t("menu")}
                <ChevronDown className={`w-4 h-4 transition-transform ${menuDropdown ? "rotate-180" : ""}`} />
              </button>
              {menuDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 glass rounded-lg py-2 shadow-xl">
                  <Link
                    href="/menu"
                    className="block px-4 py-2 text-sm text-pk-white hover:text-pk-gold hover:bg-pk-dark transition-colors"
                  >
                    {t("menu")} - {t("home")}
                  </Link>
                  {menuCategories.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="block px-4 py-2 text-sm text-pk-white hover:text-pk-gold hover:bg-pk-dark transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Account Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAccountDropdown(true)}
              onMouseLeave={() => setAccountDropdown(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-pk-white hover:text-pk-gold transition-colors duration-200">
                <User className="w-4 h-4" />
                {t("account")}
                <ChevronDown className={`w-4 h-4 transition-transform ${accountDropdown ? "rotate-180" : ""}`} />
              </button>
              {accountDropdown && (
                <div className="absolute top-full right-0 mt-1 w-48 glass rounded-lg py-2 shadow-xl">
                  {isAuthenticated ? (
                    <>
                      <div className="px-4 py-2 border-b border-pk-gray-dark">
                        <p className="text-xs text-pk-gray">Hola,</p>
                        <p className="text-sm text-pk-white font-semibold truncate">{user?.name}</p>
                      </div>
                      {accountLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block px-4 py-2 text-sm text-pk-white hover:text-pk-gold hover:bg-pk-dark transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                      <hr className="my-2 border-pk-gray-dark" />
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-pk-dark transition-colors"
                      >
                        {t("logout")}
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="block px-4 py-2 text-sm text-pk-green hover:text-pk-green-light hover:bg-pk-dark transition-colors"
                      >
                        {t("login")}
                      </Link>
                      <Link
                        href="/registro"
                        className="block px-4 py-2 text-sm text-pk-gold hover:text-pk-gold-light hover:bg-pk-dark transition-colors"
                      >
                        {t("register")}
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={openCart}
              className="relative p-2 rounded-full hover:bg-pk-dark transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="w-5 h-5 text-pk-white hover:text-pk-gold transition-colors" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-pk-green text-pk-black text-xs font-bold rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            <LanguageToggle />
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-pk-white hover:text-pk-gold transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-pk-gray-dark">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-sm text-pk-white hover:text-pk-gold transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Menu Categories */}
            <div className="py-2 border-t border-pk-gray-dark">
              <p className="text-xs text-pk-gold font-semibold uppercase mb-2">{t("menu")}</p>
              {menuCategories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="block py-1.5 pl-4 text-sm text-pk-white hover:text-pk-gold transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {cat.label}
                </Link>
              ))}
            </div>

            {/* Mobile Account Links */}
            <div className="py-2 border-t border-pk-gray-dark">
              <p className="text-xs text-pk-gold font-semibold uppercase mb-2">{t("account")}</p>
              {accountLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-1.5 pl-4 text-sm text-pk-white hover:text-pk-gold transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="block py-1.5 pl-4 text-sm text-pk-green hover:text-pk-green-light transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {t("login")}
              </Link>
            </div>

            <div className="pt-2 border-t border-pk-gray-dark">
              <LanguageToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
