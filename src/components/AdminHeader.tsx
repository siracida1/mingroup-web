import { useNavigate, Link } from "react-router-dom";
import { Search, User, LogOut } from "lucide-react";
import mingroupLogo from "@/assets/mingroup-logo-header-new.png";

export const AdminHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-black/5">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between gap-4">
        <Link to="/academy" className="flex items-center gap-2 shrink-0">
          <img src={mingroupLogo} alt="Mingroup" className="h-9 w-9 object-contain" />
        </Link>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#86868b]" />
          <input
            placeholder="Buscar cursos..."
            className="w-full h-10 rounded-full border border-black/10 bg-[#f5f5f7] pl-10 pr-4 text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none focus:border-[#0071e3]/40 transition-colors"
          />
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <button className="w-9 h-9 rounded-full bg-[#f5f5f7] flex items-center justify-center text-[#1d1d1f]">
            <User className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigate("/academy-login")}
            className="flex items-center gap-2 text-sm font-semibold text-[#0071e3] hover:text-[#0077ED] transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Cerrar Sesión
          </button>
        </div>
      </div>
    </header>
  );
};
