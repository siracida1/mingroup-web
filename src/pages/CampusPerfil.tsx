import { useState } from "react";
import { Link } from "react-router-dom";
import { CampusHeader } from "@/components/CampusHeader";
import { useCampus } from "@/contexts/CampusContext";
import {
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  CheckCircle2,
  Award,
  BookOpen,
  Clock3,
  TrendingUp,
  User,
} from "lucide-react";

const CURRENT_STUDENT_ID = "siracida1";

const CampusPerfil = () => {
  const { students, courses } = useCampus();
  const [tab, setTab] = useState<"progreso" | "certificados">("progreso");

  const student = students.find((s) => s.id === CURRENT_STUDENT_ID) ?? students[0];

  const completed = student.progress.filter((p) => p.progress >= 100).length;
  const inProgress = student.progress.filter((p) => p.progress > 0 && p.progress < 100).length;
  const totalLessons = student.progress.reduce(
    (sum, p) => sum + p.modules.reduce((s2, m) => s2 + m.lessons.filter((l) => l.completed).length, 0),
    0,
  );

  const stats = [
    { label: "Completados", value: completed, icon: BookOpen, color: "bg-emerald-500/10 text-emerald-600" },
    { label: "En progreso", value: inProgress, icon: TrendingUp, color: "bg-[#0071e3]/10 text-[#0071e3]" },
    { label: "Lecciones", value: totalLessons, icon: Clock3, color: "bg-cyan-500/10 text-cyan-600" },
    { label: "Certificados", value: 0, icon: Award, color: "bg-orange-500/10 text-orange-600" },
    { label: "Promedio", value: "—", icon: CheckCircle2, color: "bg-pink-500/10 text-pink-600" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <CampusHeader />

      <main className="container mx-auto px-4 py-10 max-w-4xl">
        {/* Profile card */}
        <section className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 shadow-[0_2px_24px_-6px_rgba(0,0,0,0.08)] p-8 mb-6">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-[#0071e3] flex items-center justify-center shrink-0">
              <User className="h-10 w-10 text-white" />
            </div>

            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-[#0071e3]/10 text-[#0071e3] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3]" />
                Perfil del alumno
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-1">{student.username}</h1>
              <p className="text-[#86868b] mb-4">@{student.username}</p>

              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-[#f5f5f7] dark:bg-white/5 px-4 py-2.5 flex items-center gap-2 text-sm text-[#1d1d1f] dark:text-white">
                  <Mail className="h-4 w-4 text-[#0071e3]" />
                  {student.email}
                </div>
                <div className="rounded-xl bg-[#f5f5f7] dark:bg-white/5 px-4 py-2.5 flex items-center gap-2 text-sm text-[#1d1d1f] dark:text-white">
                  <Phone className="h-4 w-4 text-[#0071e3]" />
                  {student.phone ?? "—"}
                </div>
                <div className="rounded-xl bg-[#f5f5f7] dark:bg-white/5 px-4 py-2.5 flex items-center gap-2 text-sm text-[#1d1d1f] dark:text-white">
                  <Globe className="h-4 w-4 text-[#0071e3]" />
                  {student.country ?? "—"}
                </div>
                <div className="rounded-xl bg-[#f5f5f7] dark:bg-white/5 px-4 py-2.5 flex items-center gap-2 text-sm text-[#1d1d1f] dark:text-white">
                  <MapPin className="h-4 w-4 text-[#0071e3]" />
                  {student.address ?? "—"}
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] text-xs px-3 py-1.5 mb-4">
                <Calendar className="h-3.5 w-3.5" />
                Miembro desde {student.registeredOn}
              </div>

              <div className="flex flex-wrap gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full text-xs font-medium px-3 py-1.5 ${
                    student.authorized ? "bg-emerald-500/10 text-emerald-600" : "bg-orange-500/10 text-orange-600"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> {student.authorized ? "Cuenta autorizada" : "Pendiente"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] text-xs font-medium px-3 py-1.5">
                  <Award className="h-3.5 w-3.5" /> 0 Certificados
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] text-xs font-medium px-3 py-1.5">
                  <BookOpen className="h-3.5 w-3.5" /> {student.assignedCourses.length} Cursos
                </span>
              </div>
            </div>

            <div className="flex md:flex-col gap-2 shrink-0">
              <Link
                to="/campus-virtual"
                className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-5 py-2.5 text-center transition-colors"
              >
                Ir al Campus
              </Link>
              <button className="rounded-full bg-[#f5f5f7] dark:bg-white/10 hover:bg-black/[0.05] dark:hover:bg-white/15 text-[#1d1d1f] dark:text-white text-sm font-semibold px-5 py-2.5 transition-colors">
                Editar datos
              </button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-5 text-center">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">{stat.value}</p>
              <p className="text-xs text-[#86868b] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-1.5 mb-6">
          <button
            onClick={() => setTab("progreso")}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl text-sm font-semibold py-2.5 transition-colors ${
              tab === "progreso" ? "bg-[#0071e3] text-white" : "text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white"
            }`}
          >
            <TrendingUp className="h-4 w-4" /> Mi progreso
          </button>
          <button
            onClick={() => setTab("certificados")}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl text-sm font-semibold py-2.5 transition-colors ${
              tab === "certificados" ? "bg-[#0071e3] text-white" : "text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white"
            }`}
          >
            <Award className="h-4 w-4" /> Certificados
          </button>
        </div>

        {tab === "progreso" ? (
          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] dark:text-white mb-4">Cursos en progreso</h2>
            {student.progress.length === 0 ? (
              <p className="text-sm text-[#86868b]">Todavía no tenés cursos asignados.</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                {student.progress.map((p) => {
                  const course = courses.find((c) => c.id === p.courseId);
                  if (!course) return null;
                  return (
                    <div key={p.courseId} className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-5">
                      <h3 className="font-semibold text-[#1d1d1f] dark:text-white mb-3">{course.title}</h3>
                      <div className="flex justify-between text-xs text-[#86868b] mb-1.5">
                        <span>Progreso</span>
                        <span>{p.progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#f5f5f7] dark:bg-white/10 overflow-hidden mb-3">
                        <div className="h-full rounded-full bg-[#0071e3]" style={{ width: `${p.progress}%` }} />
                      </div>
                      <p className="text-xs text-[#86868b] mb-4">Asignado el {p.assignedOn}</p>
                      <Link
                        to={`/course-player/${course.id}`}
                        className="block w-full text-center rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold py-2.5 transition-all"
                      >
                        {p.progress > 0 ? "Continuar curso" : "Empezar curso"}
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <section className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-10 text-center">
            <Award className="h-10 w-10 text-[#c7c7cc] mx-auto mb-3" />
            <p className="text-[#86868b] text-sm">Todavía no obtuviste certificados. ¡Completa un curso para desbloquear el primero!</p>
          </section>
        )}
      </main>
    </div>
  );
};

export default CampusPerfil;
