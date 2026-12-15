import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import mingroupLogo from "@/assets/mingroup-logo-header-new.png";
import { Link, useNavigate } from "react-router-dom";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
  </svg>
);

const CampusLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de autenticación
    console.log("Login attempt:", { email, password });
    navigate("/campus-dashboard");
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="w-full max-w-md relative z-10">
        <div className="flex justify-center mb-6">
          <img src={mingroupLogo} alt="Campus Mingroup" className="h-24 w-24 object-contain rounded-2xl bg-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] p-3" />
        </div>

        <div className="bg-white rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] border border-black/5 p-8 md:p-10">
          <h1 className="text-3xl font-bold text-[#1d1d1f] mb-2">Iniciar sesión</h1>
          <p className="text-[#6e6e73] mb-8">Accede a tu cuenta de Mingroup</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-[#1d1d1f]">
                Correo electrónico
              </Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b]" />
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-11 h-12 rounded-xl bg-white border-black/10 focus-visible:border-[#0071e3] focus-visible:ring-0"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-[#1d1d1f]">
                Contraseña
              </Label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b]" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-11 pr-11 h-12 rounded-xl bg-white border-black/10 focus-visible:border-[#0071e3] focus-visible:ring-0"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#86868b] hover:text-[#1d1d1f] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <a href="#" className="text-sm font-medium text-[#0071e3] hover:text-[#0077ED] transition-colors">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0071e3] hover:bg-[#0077ED] text-white font-semibold text-base transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            >
              Iniciar sesión
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="h-px flex-1 bg-black/10" />
            <span className="w-6 h-6 rounded-full border border-black/10 flex items-center justify-center text-[10px] text-[#86868b]">o</span>
            <div className="h-px flex-1 bg-black/10" />
          </div>

          <button
            type="button"
            className="w-full h-12 rounded-xl border border-black/10 bg-white hover:bg-black/[0.02] flex items-center justify-center gap-3 font-medium text-[#1d1d1f] transition-colors"
          >
            <GoogleIcon />
            Iniciar sesión con Google
          </button>

          <p className="text-center text-sm text-[#6e6e73] mt-6">
            ¿No tienes cuenta?{" "}
            <a href="#" className="text-[#0071e3] hover:text-[#0077ED] font-medium transition-colors">
              Regístrate
            </a>
          </p>

          <div className="mt-8 pt-6 border-t border-black/5 text-center space-y-2">
            <p className="text-xs text-[#86868b]">
              Copyright © {new Date().getFullYear()} Mingroup. Todos los derechos reservados.
            </p>
            <a href="mailto:info@mingroup.online" className="text-xs text-[#0071e3] hover:text-[#0077ED] transition-colors">
              info@mingroup.online
            </a>
          </div>

          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-[#6e6e73] hover:text-[#1d1d1f] transition-colors">
              ← Volver al inicio
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-[#86868b] mt-4">
          Al continuar navegando en este sitio web, aceptas nuestras políticas de privacidad
        </p>
      </div>
    </div>
  );
};

export default CampusLogin;
