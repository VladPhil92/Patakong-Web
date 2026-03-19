"use client";

import { useState, useEffect } from "react";
import { Plus, Check } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useChatStore } from "@/store/chatStore";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCartStore();
  const { trackProductView } = useChatStore();
  const [added, setAdded] = useState(false);

  // Track product view on mount
  useEffect(() => {
    trackProductView(product);
  }, [product, trackProductView]);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group relative bg-pk-dark-card rounded-2xl p-6 border border-pk-gray-dark/50 hover:border-pk-gold/40 transition-all duration-300 hover:-translate-y-1">
      {product.featured && (
        <div className="absolute -top-2 -right-2 px-3 py-1 bg-pk-gold text-pk-black text-xs font-bold rounded-full">
          Destacado
        </div>
      )}

      {!product.available && (
        <div className="absolute inset-0 bg-pk-black/80 rounded-2xl flex items-center justify-center">
          <span className="text-pk-gray font-semibold">No disponible</span>
        </div>
      )}

      <div className="text-6xl mb-4 text-center">{product.image}</div>

      <h3 className="text-lg font-bold text-pk-white mb-2 group-hover:text-pk-gold transition-colors">
        {product.name}
      </h3>

      <p className="text-sm text-pk-gray mb-4 line-clamp-2 min-h-[40px]">
        {product.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-pk-green">
          {formatPrice(product.price)}
        </span>
        <button
          onClick={handleAddToCart}
          disabled={!product.available || added}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            added
              ? "bg-pk-green text-pk-black"
              : "bg-pk-gold/20 text-pk-gold hover:bg-pk-gold/30"
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              Agregado
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Agregar
            </>
          )}
        </button>
      </div>

      {product.extras && product.extras.length > 0 && (
        <div className="mt-3 pt-3 border-t border-pk-gray-dark/30">
          <p className="text-xs text-pk-gray">
            + {product.extras.length} extra{product.extras.length > 1 ? "s" : ""}{" "}
            disponibles
          </p>
        </div>
      )}
    </div>
  );
}
