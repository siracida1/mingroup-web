import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import mingroupLogo from "@/assets/mingroup-logo-header-new.png";

export const CampusHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-black/5">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link to="/campus-dashboard" className="flex items-center gap-2">
          <img src={mingroupLogo} alt="Mingroup" className="h-9 w-9 object-contain" />
          <span className="font-semibold text-[#1d1d1f] hidden sm:block">Mingroup Campus</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/campus-virtual")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-black/10 bg-white hover:bg-black/[0.03] text-[#1d1d1f] text-sm font-semibold px-4 py-2 transition-colors"
          >
            <GraduationCap className="h-4 w-4" />
            Campus Virtual
          </button>
          <button
            onClick={() => navigate("/campus-perfil")}
            className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-4 py-2 transition-colors"
          >
            Mi Perfil
          </button>
          <button
            onClick={() => navigate("/campus-login")}
            className="rounded-full border border-black/10 text-[#6e6e73] hover:text-[#1d1d1f] hover:bg-black/[0.03] text-sm font-semibold px-4 py-2 transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
};
