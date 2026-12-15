import { useState } from "react";
import { Link } from "react-router-dom";
import { AdminHeader } from "@/components/AdminHeader";
import { ChevronLeft, Search, LayoutGrid, ShieldCheck, ShieldOff } from "lucide-react";
import { useCampus } from "@/contexts/CampusContext";

const AdminStudents = () => {
  const { students, toggleStudentAuthorized } = useCampus();
  const [search, setSearch] = useState("");

  const filtered = students.filter(
    (s) =>
      s.username.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.courseAtSignup ?? "").toLowerCase().includes(search.toLowerCase()),
  );

  const pendingCount = students.filter((s) => !s.authorized).length;

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/academy" className="flex items-center gap-1 text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
              <ChevronLeft className="h-4 w-4" /> Mingroup Academy
            </Link>
            <span className="text-[#c7c7cc]">|</span>
            <span className="font-semibold text-[#1d1d1f] dark:text-white">Alumnos</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 dark:bg-white/10 text-[#6e6e73] dark:text-[#a1a1a6] text-xs font-medium px-3 py-1.5">
            {pendingCount} pendientes de autorización
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-1">Gestión de alumnos</h1>
        <p className="text-[#6e6e73] dark:text-[#a1a1a6] mb-6">Aprueba el acceso a los cursos de cada alumno registrado.</p>

        <div className="relative w-full max-w-sm mb-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#86868b]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar nombre, email, curso..."
            className="w-full h-11 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#1d1d1f] pl-10 pr-4 text-sm text-[#1d1d1f] dark:text-white focus:outline-none focus:border-[#0071e3]/40"
          />
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-black/5 dark:border-white/10 text-left text-xs font-semibold uppercase tracking-wide text-[#86868b]">
                  <th className="px-5 py-3">Alumno</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Teléfono</th>
                  <th className="px-5 py-3">Dirección</th>
                  <th className="px-5 py-3">País</th>
                  <th className="px-5 py-3">Curso elegido</th>
                  <th className="px-5 py-3">Estado</th>
                  <th className="px-5 py-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((student) => (
                  <tr key={student.id} className="border-b border-black/5 dark:border-white/10 last:border-0">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#1d1d1f] dark:text-white">{student.username}</p>
                      <p className="text-xs text-[#86868b]">@{student.username}</p>
                    </td>
                    <td className="px-5 py-4 text-[#0071e3]">{student.email}</td>
                    <td className="px-5 py-4 text-[#6e6e73] dark:text-[#a1a1a6]">{student.phone ?? "—"}</td>
                    <td className="px-5 py-4 text-[#6e6e73] dark:text-[#a1a1a6] max-w-[160px] truncate">{student.address ?? "—"}</td>
                    <td className="px-5 py-4 text-[#6e6e73] dark:text-[#a1a1a6]">{student.country ?? "—"}</td>
                    <td className="px-5 py-4 text-[#6e6e73] dark:text-[#a1a1a6]">{student.courseAtSignup ?? "—"}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${student.authorized ? "bg-emerald-500 text-white" : "bg-black/5 dark:bg-white/10 text-[#6e6e73] dark:text-[#a1a1a6]"}`}>
                        {student.authorized ? "Autorizado" : "Perfil incompleto"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/academy/alumnos/${student.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-[#1d1d1f] dark:text-white text-xs font-semibold px-3 py-2 hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                        >
                          <LayoutGrid className="h-3.5 w-3.5" /> Dashboard
                        </Link>
                        <button
                          onClick={() => toggleStudentAuthorized(student.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full text-xs font-semibold px-3 py-2 transition-colors ${
                            student.authorized ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-[#0071e3] hover:bg-[#0077ED] text-white"
                          }`}
                        >
                          {student.authorized ? <ShieldCheck className="h-3.5 w-3.5" /> : <ShieldOff className="h-3.5 w-3.5" />}
                          {student.authorized ? "Autorizado" : "Autorizar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminStudents;
