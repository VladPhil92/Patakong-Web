"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, Mail, Lock, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/dashboard");
      } else {
        setError("Credenciales inválidas");
      }
    } catch (err) {
      setError("Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-pk-green/30 rounded-full mb-6">
            <LogIn className="w-4 h-4 text-pk-green" />
            <span className="text-sm text-pk-green font-medium">Acceso</span>
          </div>
          <h1 className="text-4xl font-bold font-[family-name:var(--font-heading)] mb-2">
            <span className="text-gradient-gold">Iniciar Sesión</span>
          </h1>
          <p className="text-pk-gray">
            Accede a tu cuenta para ver tus puntos y pedidos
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
                className="w-full pl-12 pr-4 py-3 bg-pk-dark-card border border-pk-gray-dark/50 rounded-xl text-pk-white placeholder-pk-gray focus:outline-none focus:border-pk-gold/40 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-pk-green text-pk-black font-bold rounded-full hover:bg-pk-green-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Iniciando...
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Iniciar Sesión
              </>
            )}
          </button>

          <div className="text-center text-sm text-pk-gray">
            ¿No tienes cuenta?{" "}
            <Link
              href="/registro"
              className="text-pk-gold hover:text-pk-gold-light font-semibold transition-colors"
            >
              Regístrate aquí
            </Link>
          </div>

          <div className="pt-4 border-t border-pk-gray-dark/50">
            <p className="text-xs text-pk-gray text-center mb-4">
              Demo: usa cualquier email/contraseña
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
