"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Award, Gift, ArrowLeft, Sparkles } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { loyaltyRewards } from "@/lib/mockData";
import { formatPrice } from "@/lib/utils";

export default function PointsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) router.push("/login");
  }, [isAuthenticated, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-pk-gray hover:text-pk-gold mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver al Dashboard
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <Award className="w-8 h-8 text-pk-gold" />
          <h1 className="text-4xl font-bold font-[family-name:var(--font-heading)]">
            <span className="text-gradient-gold">Mis Puntos</span>
          </h1>
        </div>

        {/* Points Summary */}
        <div className="glass rounded-2xl p-8 mb-8 text-center">
          <Sparkles className="w-12 h-12 text-pk-gold mx-auto mb-4" />
          <p className="text-pk-gray mb-2">Tienes</p>
          <p className="text-6xl font-bold text-gradient-gold mb-2">{user.loyaltyPoints}</p>
          <p className="text-pk-gray">puntos disponibles</p>
        </div>

        {/* How it works */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-pk-white mb-4">¿Cómo funciona?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-pk-green/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🛍️</span>
              </div>
              <p className="text-sm text-pk-white font-semibold mb-1">Compra</p>
              <p className="text-xs text-pk-gray">1 punto por cada $1.000 COP</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-pk-gold/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📈</span>
              </div>
              <p className="text-sm text-pk-white font-semibold mb-1">Acumula</p>
              <p className="text-xs text-pk-gray">Sube de nivel (Bronce → VIP)</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-purple-400/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🎁</span>
              </div>
              <p className="text-sm text-pk-white font-semibold mb-1">Canjea</p>
              <p className="text-xs text-pk-gray">Recompensas exclusivas</p>
            </div>
          </div>
        </div>

        {/* Rewards Catalog */}
        <div id="rewards">
          <div className="flex items-center gap-3 mb-6">
            <Gift className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold text-pk-white">Catálogo de Recompensas</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loyaltyRewards.map((reward) => (
              <div key={reward.id} className="glass rounded-2xl p-6 hover:border-purple-400/40 transition-all">
                <div className="text-4xl mb-4 text-center">
                  {reward.type === "free_product" ? "🎁" : reward.type === "free_delivery" ? "🚚" : "💰"}
                </div>
                <h3 className="text-lg font-bold text-pk-white mb-2">{reward.name}</h3>
                <p className="text-sm text-pk-gray mb-4">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-400 font-bold">{reward.pointsCost} puntos</span>
                  <button
                    disabled={user.loyaltyPoints < reward.pointsCost}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      user.loyaltyPoints >= reward.pointsCost
                        ? "bg-purple-400/20 text-purple-400 hover:bg-purple-400/30"
                        : "bg-pk-gray-dark/50 text-pk-gray cursor-not-allowed"
                    }`}
                  >
                    Canjear
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
