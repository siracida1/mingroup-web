import { useState } from "react";
import { Link } from "react-router-dom";
import { CampusHeader } from "@/components/CampusHeader";
import { useCampus } from "@/contexts/CampusContext";
import { Search, Filter, Clock, Lock } from "lucide-react";

const CURRENT_STUDENT_ID = "siracida1";

const CampusVirtual = () => {
  const { courses, students } = useCampus();
  const [search, setSearch] = useState("");

  const student = students.find((s) => s.id === CURRENT_STUDENT_ID) ?? students[0];
  const published = courses.filter((c) => c.published);
  const filtered = published.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));

  const myCourses = filtered.filter((c) => student.assignedCourses.includes(c.id));
  const lockedCourses = filtered.filter((c) => !student.assignedCourses.includes(c.id));

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <CampusHeader />

      <main className="container mx-auto px-4 py-10">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-3">Campus Virtual</h1>
          <p className="text-[#6e6e73] dark:text-[#a1a1a6] mb-6">
            Explora {published.length} cursos diseñados para impulsar tu carrera profesional
          </p>

          <div className="relative mb-3 max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#86868b]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar cursos..."
              className="w-full h-12 rounded-2xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 pl-11 pr-4 text-[#1d1d1f] dark:text-white placeholder:text-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#6e6e73] dark:text-[#a1a1a6] text-sm font-medium px-4 py-2">
              <Filter className="h-4 w-4" />
              Todas las categorías
            </span>
            <span className="text-sm text-[#86868b]">{filtered.length} cursos encontrados</span>
          </div>
        </div>

        {/* My courses */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center text-xs">✓</span>
            <h2 className="text-lg font-semibold text-[#1d1d1f] dark:text-white">
              Mis cursos <span className="text-[#86868b] font-normal">— acceso autorizado</span>
            </h2>
          </div>

          {myCourses.length === 0 ? (
            <p className="text-sm text-[#86868b]">Todavía no tenés cursos autorizados. Solicita acceso a la administración.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 shadow-[0_2px_24px_-6px_rgba(0,0,0,0.08)] overflow-hidden hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] transition-all duration-300"
                >
                  <div className="relative aspect-video">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0071e3] text-white text-[11px] font-semibold uppercase tracking-wide px-3 py-1">
                      Cursando
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">{course.title}</h3>
                    <p className="text-sm text-[#86868b] mb-3">Por Mingroup</p>
                    <div className="flex items-center gap-3 text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                      <span className="flex items-center gap-1">
                        ★ {course.rating}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs rounded-full bg-[#f5f5f7] dark:bg-white/10 text-[#6e6e73] dark:text-[#a1a1a6] px-3 py-1">
                        {course.category}
                      </span>
                      <Link
                        to={`/course-player/${course.id}`}
                        className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-4 py-2 transition-all"
                      >
                        Continuar
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Locked courses */}
        <section>
          <h2 className="text-lg font-semibold text-[#1d1d1f] dark:text-white mb-1">Otros cursos disponibles</h2>
          <p className="text-sm text-[#86868b] mb-5">Para acceder a otro curso, solicita autorización a la administración.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lockedCourses.map((course) => (
              <div key={course.id} className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 overflow-hidden opacity-80">
                <div className="relative aspect-video">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover grayscale" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40">
                    <Lock className="h-6 w-6 text-white/80" />
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-white/80">Bloqueado</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[#6e6e73] dark:text-[#a1a1a6] mb-1">{course.title}</h3>
                  <p className="text-sm text-[#86868b] mb-4">{course.category} · Mingroup</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#86868b] px-3 py-1">{course.category}</span>
                    {course.stripeActive && course.price > 0 ? (
                      <Link
                        to="/inscripcion"
                        className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-xs font-semibold px-4 py-2 transition-colors"
                      >
                        Comprar · {course.currency} {course.price}
                      </Link>
                    ) : (
                      <span className="text-xs text-[#86868b] italic">Solicitar acceso</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CampusVirtual;
