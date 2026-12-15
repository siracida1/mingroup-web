import { Link } from "react-router-dom";
import { AdminHeader } from "@/components/AdminHeader";
import { ChevronLeft, Users, GraduationCap, UserX, TrendingUp, Wifi, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from "recharts";
import { useCampus } from "@/contexts/CampusContext";

const AdminAnalytics = () => {
  const { students, courses } = useCampus();

  const studentProgressData = students
    .filter((s) => s.progress.length > 0)
    .map((s) => ({
      name: s.username,
      avance: Math.round(s.progress.reduce((sum, p) => sum + p.progress, 0) / s.progress.length),
    }));

  const courseProgressData = students
    .flatMap((s) => s.progress)
    .reduce<{ name: string; avance: number }[]>((acc, p) => {
      const course = courses.find((c) => c.id === p.courseId);
      const label = course ? (course.title.length > 20 ? course.title.slice(0, 20) + "…" : course.title) : p.courseId;
      const existing = acc.find((c) => c.name === label);
      if (existing) {
        existing.avance = Math.round((existing.avance + p.progress) / 2);
      } else {
        acc.push({ name: label, avance: p.progress });
      }
      return acc;
    }, []);

  const authorizedCount = students.filter((s) => s.authorized).length;
  const pendingCount = students.filter((s) => !s.authorized).length;
  const avgProgress = studentProgressData.length
    ? Math.round(studentProgressData.reduce((sum, s) => sum + s.avance, 0) / studentProgressData.length)
    : 0;

  const stats = [
    { label: "ALUMNOS", value: students.length, icon: Users, color: "text-[#1d1d1f] dark:text-white" },
    { label: "AUTORIZADOS", value: authorizedCount, icon: GraduationCap, color: "text-emerald-600" },
    { label: "PENDIENTES", value: pendingCount, icon: UserX, color: "text-orange-500" },
    { label: "AVANCE MEDIO", value: `${avgProgress}%`, icon: TrendingUp, color: "text-[#0071e3]" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/academy" className="flex items-center gap-1 text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              <ChevronLeft className="h-4 w-4" /> Mingroup Academy
            </Link>
            <span className="text-[#c7c7cc]">|</span>
            <span className="font-semibold text-[#1d1d1f] dark:text-white">Dashboard</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium px-3 py-1.5">
            <Wifi className="h-3.5 w-3.5" /> Tiempo real
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#86868b]">{stat.label}</p>
                <stat.icon className="h-4 w-4 text-[#c7c7cc]" />
              </div>
              <p className={`text-3xl font-semibold tracking-tight ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6">
            <h2 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">Avance por alumno</h2>
            <p className="text-sm text-[#86868b] mb-4">Top 15 con cursos asignados</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={studentProgressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5ea" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                <Bar dataKey="avance" fill="#0071e3" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6">
            <h2 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">Avance medio por curso</h2>
            <p className="text-sm text-[#86868b] mb-4">Promedio entre alumnos asignados</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={courseProgressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5ea" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#86868b" }} axisLine={false} tickLine={false} angle={-15} textAnchor="end" height={50} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                <Bar dataKey="avance" fill="#0071e3" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1d1d1f] dark:text-white text-lg">Alumnos</h2>
            <div className="relative w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#86868b]" />
              <input
                placeholder="Buscar nombre o email..."
                className="w-full h-10 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#1d1d1f] pl-10 pr-4 text-sm text-[#1d1d1f] dark:text-white focus:outline-none focus:border-[#0071e3]/40"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {students.map((student) => {
              const avg = student.progress.length
                ? Math.round(student.progress.reduce((sum, p) => sum + p.progress, 0) / student.progress.length)
                : 0;
              return (
                <Link
                  key={student.id}
                  to={`/academy/alumnos/${student.id}`}
                  className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-5 hover:border-[#0071e3]/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-[#1d1d1f] dark:text-white">{student.username}</p>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${student.authorized ? "bg-emerald-100 text-emerald-700" : "bg-black/5 dark:bg-white/10 text-[#6e6e73] dark:text-[#a1a1a6]"}`}>
                      {student.authorized ? "Autorizado" : "Incompleto"}
                    </span>
                  </div>
                  <p className="text-sm text-[#86868b] mb-3">{student.email}</p>
                  <div className="flex items-center justify-between text-xs text-[#86868b] mb-1.5">
                    <span>Avance global</span>
                    <span>{avg}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full bg-[#0071e3]" style={{ width: `${avg}%` }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminAnalytics;
