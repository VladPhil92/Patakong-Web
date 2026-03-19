"use client";

import { useState } from "react";
import { UtensilsCrossed, Filter } from "lucide-react";
import { products, categories } from "@/lib/mockData";
import ProductCard from "@/components/menu/ProductCard";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pk-black via-pk-dark to-pk-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pk-green/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-pk-green/30 rounded-full mb-6">
            <UtensilsCrossed className="w-4 h-4 text-pk-green" />
            <span className="text-sm text-pk-green font-medium">Nuestro Menú</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold font-[family-name:var(--font-heading)] mb-4">
            <span className="text-gradient-green">Menú Patakong</span>
          </h1>
          <p className="text-lg text-pk-gray max-w-2xl mx-auto">
            Descubre nuestros deliciosos patacones y mucho más
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="sticky top-16 z-30 bg-pk-dark/95 backdrop-blur-lg border-b border-pk-gray-dark/50 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Filter className="w-5 h-5 text-pk-gold flex-shrink-0" />
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                selectedCategory === null
                  ? "bg-pk-green text-pk-black"
                  : "bg-pk-dark-card text-pk-gray hover:text-pk-gold border border-pk-gray-dark/50"
              }`}
            >
              Todos
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  selectedCategory === category.id
                    ? "bg-pk-green text-pk-black"
                    : "bg-pk-dark-card text-pk-gray hover:text-pk-gold border border-pk-gray-dark/50"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-4 flex-1">
        <div className="max-w-7xl mx-auto">
          {selectedCategory && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-pk-white mb-2">
                {categories.find((c) => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-pk-gray">
                {categories.find((c) => c.id === selectedCategory)?.description}
              </p>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-pk-gray text-lg">No hay productos en esta categoría</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-b from-pk-dark to-pk-black">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-heading)] text-pk-white mb-4">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-pk-gray mb-6">
            Contáctanos por WhatsApp y te ayudaremos a personalizar tu pedido
          </p>
          <a
            href="https://wa.me/573151234567?text=Hola%20Patakong!%20Necesito%20ayuda%20con%20mi%20pedido"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#128C7E] transition-colors"
          >
            💬 Escribir por WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
