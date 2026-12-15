import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import mingroupLogo from "@/assets/mingroup-logo-header-new.png";

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Admin login attempt:", { email, password });
    navigate("/academy");
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img src={mingroupLogo} alt="Mingroup Academy" className="h-20 w-20 object-contain" />
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1d1d1f] mb-2">Academy</h1>
          <p className="text-[#6e6e73]">Accede a tu área de formación</p>
        </div>

        <div className="bg-white rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] border border-black/5 p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b]" />
              <input
                type="email"
                placeholder="Correo admin"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 rounded-xl border border-black/10 bg-white pl-11 pr-4 text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b]" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 rounded-xl border border-black/10 bg-white pl-11 pr-11 text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors"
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

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0071e3] hover:bg-[#0077ED] text-white font-semibold text-base transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            >
              Iniciar Sesión
            </button>
          </form>
        </div>

        <div className="text-center mt-8 text-sm text-[#86868b]">
          <p>
            © 2025 <span className="font-semibold text-[#1d1d1f]">Mingroup Academy</span>
          </p>
          <p>Todos los derechos reservados</p>
        </div>

        <div className="text-center mt-4">
          <Link to="/campus-login" className="text-sm text-[#6e6e73] hover:text-[#1d1d1f] transition-colors">
            ← Acceso de alumnos
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
