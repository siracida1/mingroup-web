import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut, Clock, Eye, EyeOff, KeyRound, CheckCircle2 } from "lucide-react";
import { useCampus } from "@/contexts/CampusContext";
import mingroupLogo from "@/assets/mingroup-logo-header-new.png";

const CURRENT_STUDENT_ID = "siracida1";

const CampusDashboard = () => {
  const navigate = useNavigate();
  const { students, courses } = useCampus();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const student = students.find((s) => s.id === CURRENT_STUDENT_ID) ?? students[0];
  const chosenCourse = courses.find((c) => c.id === student.courseAtSignup) ?? courses.find((c) => c.title === student.courseAtSignup);

  const handleLogout = () => navigate("/campus-login");

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Update password:", { newPassword, confirmPassword });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#1d1d1f]">
      <header className="sticky top-0 z-50 border-b border-black/5 dark:border-white/10 bg-white/90 dark:bg-black/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 flex h-14 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={mingroupLogo} alt="Mingroup" className="w-8 h-8 object-contain" />
            <span className="font-semibold text-[#1d1d1f] dark:text-white">Mi Curso</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-black/[0.02] dark:hover:bg-white/10 text-[#1d1d1f] dark:text-white text-sm font-medium px-4 py-2 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-3xl">
        {/* Welcome + status card */}
        <section className="rounded-3xl bg-white dark:bg-black border border-black/5 dark:border-white/10 shadow-[0_2px_24px_-6px_rgba(0,0,0,0.08)] p-8 mb-6">
          <div className="inline-flex items-center gap-2 bg-[#0071e3]/10 text-[#0071e3] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3]" />
            Área del alumno
          </div>

          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-4">
            ¡Bienvenido, {student.username}!
          </h1>

          {student.authorized ? (
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <CheckCircle2 className="h-4 w-4" />
              Acceso autorizado
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Clock className="h-4 w-4" />
              Pendiente de autorización
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            <div className="rounded-2xl bg-[#f5f5f7] dark:bg-white/5 p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#0071e3] font-semibold mb-1">Usuario</p>
              <p className="text-[#1d1d1f] dark:text-white font-semibold">@{student.username}</p>
            </div>
            <div className="rounded-2xl bg-[#f5f5f7] dark:bg-white/5 p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#0071e3] font-semibold mb-1">Correo</p>
              <p className="text-[#1d1d1f] dark:text-white font-semibold">{student.email}</p>
            </div>
          </div>
          {chosenCourse && (
            <div className="rounded-2xl bg-[#f5f5f7] dark:bg-white/5 p-4 mb-5">
              <p className="text-[11px] uppercase tracking-wider text-[#0071e3] font-semibold mb-1">Curso elegido</p>
              <p className="text-[#1d1d1f] dark:text-white font-semibold">{chosenCourse.title}</p>
            </div>
          )}

          <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-sm leading-relaxed">
            {student.authorized
              ? "Tu acceso fue aprobado. Ya puedes ingresar al Campus Virtual y comenzar tu formación."
              : "Tu solicitud está siendo revisada por la administración de Mingroup. Recibirás acceso al curso una vez aprobado."}
          </p>
        </section>

        {/* Course content card */}
        <section className="rounded-3xl bg-white dark:bg-black border border-black/5 dark:border-white/10 shadow-[0_2px_24px_-6px_rgba(0,0,0,0.08)] p-8 mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-3">Contenido del curso</h2>
          <div className="h-1 w-14 rounded-full bg-[#0071e3] mb-4" />
          {student.authorized ? (
            <>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-sm leading-relaxed mb-5">
                Acceso autorizado. Entra al campus para empezar tu formación.
              </p>
              <Link
                to="/campus-virtual"
                className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-5 py-2.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <GraduationCap className="h-4 w-4" />
                Ir al Campus Virtual
              </Link>
            </>
          ) : (
            <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-sm leading-relaxed">
              El contenido se desbloqueará automáticamente cuando la administración apruebe tu acceso.
            </p>
          )}
        </section>

        {/* Change password card */}
        <section className="rounded-3xl bg-white dark:bg-black border border-black/5 dark:border-white/10 shadow-[0_2px_24px_-6px_rgba(0,0,0,0.08)] p-8">
          <div className="flex items-center gap-2 mb-1">
            <KeyRound className="h-5 w-5 text-[#0071e3]" />
            <h2 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">Cambiar contraseña</h2>
          </div>
          <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-sm mb-6">Define una nueva contraseña para acceder a tu cuenta</p>

          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="new-password" className="text-sm font-semibold text-[#1d1d1f] dark:text-white">
                Nueva contraseña
              </label>
              <div className="relative">
                <input
                  id="new-password"
                  type={showNewPassword ? "text" : "password"}
                  placeholder="Mínimo 6 caracteres"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full h-12 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 px-4 pr-11 text-[#1d1d1f] dark:text-white placeholder:text-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                >
                  {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="confirm-password" className="text-sm font-semibold text-[#1d1d1f] dark:text-white">
                Confirmar contraseña
              </label>
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Repite la contraseña"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-12 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 px-4 pr-11 text-[#1d1d1f] dark:text-white placeholder:text-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white font-semibold text-sm px-6 h-11 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Actualizar contraseña
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default CampusDashboard;
