"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShoppingBag, Package, ArrowLeft } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { mockOrders } from "@/lib/mockData";
import { formatPrice } from "@/lib/utils";

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) router.push("/login");
  }, [isAuthenticated, router]);

  const statusConfig = {
    pending: { label: "Pendiente", color: "bg-yellow-500/20 text-yellow-400" },
    confirmed: { label: "Confirmado", color: "bg-blue-500/20 text-blue-400" },
    preparing: { label: "Preparando", color: "bg-pk-gold/20 text-pk-gold" },
    ready: { label: "Listo", color: "bg-purple-500/20 text-purple-400" },
    out_for_delivery: { label: "En camino", color: "bg-orange-500/20 text-orange-400" },
    delivered: { label: "Entregado", color: "bg-pk-green/20 text-pk-green" },
    cancelled: { label: "Cancelado", color: "bg-red-500/20 text-red-400" },
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-pk-gray hover:text-pk-gold mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver al Dashboard
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag className="w-8 h-8 text-pk-gold" />
          <h1 className="text-4xl font-bold font-[family-name:var(--font-heading)]">
            <span className="text-gradient-gold">Mis Pedidos</span>
          </h1>
        </div>

        <div className="space-y-4">
          {mockOrders.map((order) => (
            <div key={order.id} className="glass rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-pk-white">{order.id}</h3>
                    <span className={`text-xs px-3 py-1 rounded-full ${statusConfig[order.status].color}`}>
                      {statusConfig[order.status].label}
                    </span>
                  </div>
                  <p className="text-sm text-pk-gray">
                    {new Date(order.createdAt).toLocaleDateString("es-CO", { 
                      year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" 
                    })}
                  </p>
                </div>
                <Package className="w-6 h-6 text-pk-gray" />
              </div>

              <div className="space-y-2 mb-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-pk-gray">
                      {item.quantity}x {item.productName}
                    </span>
                    <span className="text-pk-white font-semibold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-pk-gray-dark/50 flex items-center justify-between">
                <div className="text-sm">
                  <p className="text-pk-gray mb-1">
                    {order.deliveryType === "delivery" ? "🚚 Domicilio" : "🏪 Recoger en tienda"}
                  </p>
                  {order.deliveryAddress && (
                    <p className="text-pk-gray text-xs">{order.deliveryAddress}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-pk-gray text-sm mb-1">Total</p>
                  <p className="text-2xl font-bold text-pk-green">{formatPrice(order.total)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
