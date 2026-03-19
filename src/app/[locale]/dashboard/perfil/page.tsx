"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User as UserIcon, Mail, Phone, MapPin, ArrowLeft, LogOut } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) router.push("/login");
  }, [isAuthenticated, router]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-pk-gray hover:text-pk-gold mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver al Dashboard
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <UserIcon className="w-8 h-8 text-pk-gold" />
          <h1 className="text-4xl font-bold font-[family-name:var(--font-heading)]">
            <span className="text-gradient-gold">Mi Perfil</span>
          </h1>
        </div>

        <div className="space-y-6">
          {/* Personal Info */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold text-pk-white mb-6">Información Personal</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-pk-gray mb-2">Nombre</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-pk-dark-card rounded-xl">
                  <UserIcon className="w-5 h-5 text-pk-gray" />
                  <span className="text-pk-white">{user.name}</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-pk-gray mb-2">Email</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-pk-dark-card rounded-xl">
                  <Mail className="w-5 h-5 text-pk-gray" />
                  <span className="text-pk-white">{user.email}</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-pk-gray mb-2">Teléfono</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-pk-dark-card rounded-xl">
                  <Phone className="w-5 h-5 text-pk-gray" />
                  <span className="text-pk-white">{user.phone || "No configurado"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Addresses */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold text-pk-white mb-6">Direcciones Guardadas</h2>
            <div className="space-y-3">
              {user.addresses.map((address) => (
                <div key={address.id} className="flex items-start gap-3 p-4 bg-pk-dark-card rounded-xl">
                  <MapPin className="w-5 h-5 text-pk-green flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-pk-white">{address.label}</span>
                      {address.isDefault && (
                        <span className="text-xs px-2 py-0.5 bg-pk-gold/20 text-pk-gold rounded-full">
                          Predeterminada
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-pk-gray">
                      {address.street}
                      {address.details && `, ${address.details}`}
                      <br />
                      {address.city}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold text-pk-white mb-6">Acciones</h2>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/30 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
