"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, MapPin, Store, CreditCard, MessageCircle } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [deliveryType, setDeliveryType] = useState<"delivery" | "pickup">("delivery");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-pk-gray/30 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-pk-white mb-2">Tu carrito está vacío</h2>
          <p className="text-pk-gray mb-6">Agrega productos para continuar</p>
          <button
            onClick={() => router.push("/menu")}
            className="px-8 py-3 bg-pk-green text-pk-black font-bold rounded-full hover:bg-pk-green-light transition-colors"
          >
            Ver Menú
          </button>
        </div>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    let message = "🛒 *Nuevo Pedido Patakong*\n\n";
    message += "*Productos:*\n";
    
    items.forEach((item, idx) => {
      message += `${idx + 1}. ${item.product.name} x${item.quantity}\n`;
      if (item.extras.length > 0) {
        message += `   Extras: ${item.extras.map(e => e.name).join(", ")}\n`;
      }
      message += `   ${formatPrice(item.subtotal)}\n\n`;
    });

    message += `*Tipo de entrega:* ${deliveryType === "delivery" ? "Domicilio" : "Recoger en tienda"}\n`;
    
    if (deliveryType === "delivery" && address) {
      message += `*Dirección:* ${address}\n`;
    }

    if (notes) {
      message += `*Notas:* ${notes}\n`;
    }

    message += `\n*TOTAL: ${formatPrice(total)}*`;

    const phoneNumber = "573151234567";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    clearCart();
    window.open(whatsappUrl, "_blank");
    
    setTimeout(() => {
      router.push("/");
    }, 500);
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold font-[family-name:var(--font-heading)] text-gradient-gold mb-8">
          Finalizar Pedido
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Type */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-bold text-pk-white mb-4">Tipo de Entrega</h2>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setDeliveryType("delivery")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    deliveryType === "delivery"
                      ? "border-pk-green bg-pk-green/10"
                      : "border-pk-gray-dark/50 hover:border-pk-gold/40"
                  }`}
                >
                  <MapPin className={`w-8 h-8 mx-auto mb-2 ${deliveryType === "delivery" ? "text-pk-green" : "text-pk-gray"}`} />
                  <p className={`font-semibold ${deliveryType === "delivery" ? "text-pk-green" : "text-pk-white"}`}>
                    Domicilio
                  </p>
                </button>
                <button
                  onClick={() => setDeliveryType("pickup")}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    deliveryType === "pickup"
                      ? "border-pk-green bg-pk-green/10"
                      : "border-pk-gray-dark/50 hover:border-pk-gold/40"
                  }`}
                >
                  <Store className={`w-8 h-8 mx-auto mb-2 ${deliveryType === "pickup" ? "text-pk-green" : "text-pk-gray"}`} />
                  <p className={`font-semibold ${deliveryType === "pickup" ? "text-pk-green" : "text-pk-white"}`}>
                    Recoger en tienda
                  </p>
                </button>
              </div>
            </div>

            {/* Address */}
            {deliveryType === "delivery" && (
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-pk-white mb-4">Dirección de Entrega</h2>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ej: Calle 30 #18-45, Centro Histórico"
                  className="w-full px-4 py-3 bg-pk-dark-card border border-pk-gray-dark/50 rounded-xl text-pk-white placeholder-pk-gray focus:outline-none focus:border-pk-gold/40 transition-colors"
                />
              </div>
            )}

            {/* Notes */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-bold text-pk-white mb-4">Notas Adicionales</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej: Sin cebolla, extra salsa..."
                rows={3}
                className="w-full px-4 py-3 bg-pk-dark-card border border-pk-gray-dark/50 rounded-xl text-pk-white placeholder-pk-gray focus:outline-none focus:border-pk-gold/40 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-pk-white mb-4">Resumen</h2>
              
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-pk-gray">
                      {item.product.name} x{item.quantity}
                    </span>
                    <span className="text-pk-white font-semibold">
                      {formatPrice(item.subtotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-pk-gray-dark/50 pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-pk-white">Total</span>
                  <span className="text-pk-green">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={handleWhatsAppOrder}
                disabled={deliveryType === "delivery" && !address.trim()}
                className="w-full flex items-center justify-center gap-2 py-4 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#128C7E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageCircle className="w-5 h-5" />
                Pedir por WhatsApp
              </button>

              <p className="text-xs text-pk-gray text-center mt-4">
                Serás redirigido a WhatsApp para confirmar tu pedido
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
