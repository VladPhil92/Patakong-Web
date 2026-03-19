"use client";

import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function CartSidebar() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotal, getItemCount } =
    useCartStore();
  const t = useTranslations("Nav");

  if (!isOpen) return null;

  const total = getTotal();
  const itemCount = getItemCount();

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-pk-dark-card border-l border-pk-gray-dark/50 z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-pk-gray-dark/50">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-pk-gold" />
            <h2 className="text-xl font-bold text-pk-white">
              Carrito
              <span className="ml-2 text-sm text-pk-gray">({itemCount})</span>
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-pk-dark transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 text-pk-gray hover:text-pk-white" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-pk-gray/30 mb-4" />
              <p className="text-pk-gray">Tu carrito está vacío</p>
              <button
                onClick={closeCart}
                className="mt-4 px-6 py-2 bg-pk-gold/20 text-pk-gold rounded-full hover:bg-pk-gold/30 transition-colors"
              >
                Ver menú
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 rounded-xl bg-pk-dark border border-pk-gray-dark/50 hover:border-pk-gold/20 transition-colors"
              >
                <div className="text-4xl flex-shrink-0">{item.product.image}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-pk-white mb-1 truncate">
                    {item.product.name}
                  </h3>
                  {item.extras.length > 0 && (
                    <p className="text-xs text-pk-gray mb-2">
                      + {item.extras.map((e) => e.name).join(", ")}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-pk-black/50 rounded-full p-1">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="p-1 rounded-full hover:bg-pk-gold/20 text-pk-gold transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-semibold text-pk-white w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="p-1 rounded-full hover:bg-pk-gold/20 text-pk-gold transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-pk-green">
                      {formatPrice(item.subtotal)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="p-2 h-fit rounded-full hover:bg-red-500/20 text-pk-gray hover:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-pk-gray-dark/50 space-y-4">
            <div className="flex items-center justify-between text-lg font-bold">
              <span className="text-pk-white">Total</span>
              <span className="text-pk-green">{formatPrice(total)}</span>
            </div>
            <Link
              href="/checkout"
              className="block w-full py-3 bg-pk-green text-pk-black text-center font-bold rounded-full hover:bg-pk-green-light transition-colors"
              onClick={closeCart}
            >
              Continuar al pago
            </Link>
            <button
              onClick={closeCart}
              className="block w-full py-2 text-pk-gray text-sm text-center hover:text-pk-white transition-colors"
            >
              Seguir comprando
            </button>
          </div>
        )}
      </div>
    </>
  );
}
