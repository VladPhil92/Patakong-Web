"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, Mail, Lock, User as UserIcon, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const success = await register(email, password, name);
      if (success) {
        router.push("/dashboard");
      } else {
        setError("Error al crear cuenta");
      }
    } catch (err) {
      setError("Error al registrarse");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-pk-gold/30 rounded-full mb-6">
            <UserPlus className="w-4 h-4 text-pk-gold" />
            <span className="text-sm text-pk-gold font-medium">Registro</span>
          </div>
          <h1 className="text-4xl font-bold font-[family-name:var(--font-heading)] mb-2">
            <span className="text-gradient-gold">Crear Cuenta</span>
          </h1>
          <p className="text-pk-gray">
            Regístrate y comienza a acumular puntos
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-pk-white mb-2">
              Nombre
            </label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pk-gray" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                required
                className="w-full pl-12 pr-4 py-3 bg-pk-dark-card border border-pk-gray-dark/50 rounded-xl text-pk-white placeholder-pk-gray focus:outline-none focus:border-pk-gold/40 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-pk-white mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pk-gray" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="w-full pl-12 pr-4 py-3 bg-pk-dark-card border border-pk-gray-dark/50 rounded-xl text-pk-white placeholder-pk-gray focus:outline-none focus:border-pk-gold/40 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-pk-white mb-2">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pk-gray" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                className="w-full pl-12 pr-4 py-3 bg-pk-dark-card border border-pk-gray-dark/50 rounded-xl text-pk-white placeholder-pk-gray focus:outline-none focus:border-pk-gold/40 transition-colors"
              />
            </div>
            <p className="mt-1 text-xs text-pk-gray">Mínimo 6 caracteres</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-pk-gold text-pk-black font-bold rounded-full hover:bg-pk-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Creando cuenta...
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Crear Cuenta
              </>
            )}
          </button>

          <div className="text-center text-sm text-pk-gray">
            ¿Ya tienes cuenta?{" "}
            <Link
              href="/login"
              className="text-pk-green hover:text-pk-green-light font-semibold transition-colors"
            >
              Inicia sesión
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
