import { Link, useParams } from "react-router-dom";
import { AdminHeader } from "@/components/AdminHeader";
import { ChevronLeft, Wifi, User, GraduationCap, CheckCircle2, Circle, ShieldCheck, ShieldOff } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from "recharts";
import { useCampus } from "@/contexts/CampusContext";

const AdminStudentDetail = () => {
  const { studentId } = useParams();
  const { students, courses, toggleStudentAuthorized, toggleStudentCourseAccess } = useCampus();
  const student = students.find((s) => s.id === studentId) ?? students[0];

  const chartData = student.progress.map((p) => {
    const course = courses.find((c) => c.id === p.courseId);
    const label = course ? (course.title.length > 18 ? course.title.slice(0, 18) + "…" : course.title) : p.courseId;
    return { name: label, avance: p.progress };
  });

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/academy/alumnos" className="flex items-center gap-1 text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              <ChevronLeft className="h-4 w-4" /> Alumnos
            </Link>
            <span className="text-[#c7c7cc]">|</span>
            <span className="font-semibold text-[#1d1d1f] dark:text-white">Dashboard del alumno</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium px-3 py-1.5">
            <Wifi className="h-3.5 w-3.5" /> Tiempo real
          </span>
        </div>

        {/* Student info */}
        <section className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#f5f5f7] dark:bg-white/10 flex items-center justify-center">
                <User className="h-5 w-5 text-[#1d1d1f] dark:text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">{student.username}</h1>
                <p className="text-sm text-[#86868b]">
                  @{student.username} · Registrado el {student.registeredOn}
                </p>
              </div>
            </div>
            <button
              onClick={() => toggleStudentAuthorized(student.id)}
              className={`inline-flex items-center gap-1.5 rounded-full text-xs font-semibold px-4 py-2 transition-colors ${
                student.authorized ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-[#0071e3] hover:bg-[#0077ED] text-white"
              }`}
            >
              {student.authorized ? <ShieldCheck className="h-3.5 w-3.5" /> : <ShieldOff className="h-3.5 w-3.5" />}
              {student.authorized ? "Autorizado" : "Autorizar"}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <p className="flex items-center gap-2 text-[#6e6e73] dark:text-[#a1a1a6]">📧 {student.email}</p>
            <p className="flex items-center gap-2 text-[#6e6e73] dark:text-[#a1a1a6]">📞 {student.phone ?? "—"}</p>
            <p className="flex items-center gap-2 text-[#6e6e73] dark:text-[#a1a1a6]">📍 {student.address ?? "—"}</p>
            <p className="flex items-center gap-2 text-[#6e6e73] dark:text-[#a1a1a6]">🌐 {student.country ?? "—"}</p>
          </div>
          {student.courseAtSignup && (
            <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mt-3">
              Curso elegido al registrarse: <span className="font-medium text-[#1d1d1f] dark:text-white">{student.courseAtSignup}</span>
            </p>
          )}
        </section>

        {/* Assigned courses */}
        <section className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6 mb-6">
          <h2 className="flex items-center gap-2 font-semibold text-[#1d1d1f] dark:text-white mb-1">
            <GraduationCap className="h-5 w-5 text-[#0071e3]" /> Cursos asignados
          </h2>
          <p className="text-sm text-[#86868b] mb-4">Marca los cursos a los que este alumno tiene acceso. Se actualiza al instante.</p>

          <div className="grid sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
            {courses.map((course) => {
              const checked = student.assignedCourses.includes(course.id);
              return (
                <label
                  key={course.id}
                  className="flex items-center gap-3 rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStudentCourseAccess(student.id, course.id)}
                    className="w-4 h-4 rounded border-2 border-[#0071e3] text-[#0071e3] focus:ring-[#0071e3]"
                  />
                  <span className={`text-sm flex-1 ${checked ? "text-[#1d1d1f] dark:text-white font-medium" : "text-[#6e6e73] dark:text-[#a1a1a6]"}`}>{course.title}</span>
                  {checked && (
                    <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Activo</span>
                  )}
                </label>
              );
            })}
          </div>
        </section>

        {/* Progress chart */}
        <section className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6 mb-6">
          <h2 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">Avance por curso</h2>
          <p className="text-sm text-[#86868b] mb-4">% de módulos completados en cada curso asignado</p>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5ea" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#86868b" }} axisLine={false} tickLine={false} angle={-15} textAnchor="end" height={50} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                <Bar dataKey="avance" fill="#0071e3" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-[#86868b] py-8 text-center">Este alumno aún no tiene cursos asignados.</p>
          )}
        </section>

        {/* Progress detail */}
        {student.progress.length > 0 && (
          <section>
            <h2 className="font-semibold text-[#1d1d1f] dark:text-white mb-4">Progreso por curso (en tiempo real)</h2>
            <div className="space-y-4">
              {student.progress.map((p) => {
                const course = courses.find((c) => c.id === p.courseId);
                const totalLessons = p.modules.reduce((sum, m) => sum + m.lessons.length, 0);
                const doneLessons = p.modules.reduce((sum, m) => sum + m.lessons.filter((l) => l.completed).length, 0);
                return (
                  <div key={p.courseId} className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-[#1d1d1f] dark:text-white">{course?.title ?? p.courseId}</h3>
                        <p className="text-xs text-[#86868b]">Asignado el {p.assignedOn}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">{p.progress}%</p>
                        {totalLessons > 0 && (
                          <p className="text-xs text-[#86868b]">
                            {doneLessons} / {totalLessons} lecciones
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden mb-4">
                      <div className="h-full rounded-full bg-[#0071e3]" style={{ width: `${p.progress}%` }} />
                    </div>

                    {p.modules.length > 0 && (
                      <div className="space-y-3">
                        {p.modules.map((module) => (
                          <div key={module.title} className="rounded-2xl bg-[#f5f5f7] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white">{module.title}</p>
                              <span className="text-xs font-medium text-[#6e6e73] dark:text-[#a1a1a6] bg-white dark:bg-white/10 rounded-full px-2.5 py-1">
                                {module.lessons.filter((l) => l.completed).length}/{module.lessons.length}
                              </span>
                            </div>
                            <div className="space-y-1.5">
                              {module.lessons.map((lesson) => (
                                <div key={lesson.title} className="flex items-center justify-between text-sm">
                                  <span className="flex items-center gap-2 text-[#6e6e73] dark:text-[#a1a1a6]">
                                    {lesson.completed ? (
                                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                    ) : (
                                      <Circle className="h-4 w-4 text-black/20 dark:text-white/20" />
                                    )}
                                    {lesson.title}
                                  </span>
                                  {lesson.completedAt && <span className="text-xs text-[#86868b]">{lesson.completedAt}</span>}
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                        <div className="pt-1">
                          <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1">Examen final</p>
                          {p.examAttemptsUsed.length === 0 ? (
                            <p className="text-xs text-[#86868b]">Aún no rendido.</p>
                          ) : (
                            <div className="space-y-1">
                              {p.examAttemptsUsed.map((attempt, ai) => (
                                <p
                                  key={ai}
                                  className={`text-xs font-medium ${attempt.passed ? "text-emerald-600" : "text-red-500"}`}
                                >
                                  Intento {ai + 1}: {attempt.score}% — {attempt.passed ? "Aprobado" : "No aprobado"} ({attempt.takenAt})
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminStudentDetail;
