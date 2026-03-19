"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Award, TrendingUp, ShoppingBag, Gift, Crown } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { mockOrders } from "@/lib/mockData";
import { formatPrice } from "@/lib/utils";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!user) return null;

  const loyaltyConfig = {
    bronze: { min: 0, max: 99, color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/30", icon: "🥉" },
    silver: { min: 100, max: 499, color: "text-gray-300", bg: "bg-gray-300/10", border: "border-gray-300/30", icon: "🥈" },
    gold: { min: 500, max: 999, color: "text-pk-gold", bg: "bg-pk-gold/10", border: "border-pk-gold/30", icon: "🥇" },
    vip: { min: 1000, max: Infinity, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/30", icon: "👑" },
  };

  const currentLevel = loyaltyConfig[user.loyaltyLevel];
  const nextLevel = user.loyaltyLevel === "vip" ? null : 
    user.loyaltyLevel === "gold" ? loyaltyConfig.vip :
    user.loyaltyLevel === "silver" ? loyaltyConfig.gold : loyaltyConfig.silver;
  
  const progress = nextLevel ? ((user.loyaltyPoints - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100 : 100;

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold font-[family-name:var(--font-heading)] mb-2">
            <span className="text-gradient-gold">Dashboard</span>
          </h1>
          <p className="text-pk-gray">¡Hola, {user.name}! 👋</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Loyalty Card */}
          <div className={`lg:col-span-2 glass rounded-2xl p-8 ${currentLevel.border} border-2`}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-4xl">{currentLevel.icon}</span>
                  <h2 className={`text-2xl font-bold ${currentLevel.color} capitalize`}>
                    Nivel {user.loyaltyLevel}
                  </h2>
                </div>
                <p className="text-pk-gray text-sm">
                  {user.loyaltyPoints} puntos acumulados
                </p>
              </div>
              <Crown className={`w-12 h-12 ${currentLevel.color}`} />
            </div>

            {nextLevel && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-pk-gray">Progreso al siguiente nivel</span>
                  <span className={currentLevel.color}>{nextLevel.min - user.loyaltyPoints} puntos restantes</span>
                </div>
                <div className="h-3 bg-pk-dark rounded-full overflow-hidden">
                  <div
                    className={`h-full ${currentLevel.bg} transition-all duration-500`}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-pk-gray-dark/30">
              <Link href="/dashboard/puntos" className="text-center p-3 rounded-xl hover:bg-pk-dark-card transition-colors">
                <Award className="w-6 h-6 text-pk-gold mx-auto mb-2" />
                <p className="text-xs text-pk-gray">Mis Puntos</p>
              </Link>
              <Link href="/dashboard/pedidos" className="text-center p-3 rounded-xl hover:bg-pk-dark-card transition-colors">
                <ShoppingBag className="w-6 h-6 text-pk-green mx-auto mb-2" />
                <p className="text-xs text-pk-gray">Pedidos</p>
              </Link>
              <Link href="/dashboard/puntos#rewards" className="text-center p-3 rounded-xl hover:bg-pk-dark-card transition-colors">
                <Gift className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                <p className="text-xs text-pk-gray">Recompensas</p>
              </Link>
              <Link href="/dashboard/perfil" className="text-center p-3 rounded-xl hover:bg-pk-dark-card transition-colors">
                <TrendingUp className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <p className="text-xs text-pk-gray">Perfil</p>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-pk-gray text-sm">Total gastado</span>
                <ShoppingBag className="w-5 h-5 text-pk-green" />
              </div>
              <p className="text-2xl font-bold text-pk-green">{formatPrice(74000)}</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-pk-gray text-sm">Pedidos totales</span>
                <TrendingUp className="w-5 h-5 text-pk-gold" />
              </div>
              <p className="text-2xl font-bold text-pk-gold">{mockOrders.length}</p>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-pk-white">Pedidos Recientes</h2>
            <Link href="/dashboard/pedidos" className="text-sm text-pk-gold hover:text-pk-gold-light">
              Ver todos →
            </Link>
          </div>
          <div className="space-y-3">
            {mockOrders.slice(0, 2).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-pk-dark-card rounded-xl">
                <div>
                  <p className="font-semibold text-pk-white mb-1">{order.id}</p>
                  <p className="text-sm text-pk-gray">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-pk-green mb-1">{formatPrice(order.total)}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === "delivered" ? "bg-pk-green/20 text-pk-green" : "bg-pk-gold/20 text-pk-gold"
                  }`}>
                    {order.status === "delivered" ? "Entregado" : "En preparación"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
