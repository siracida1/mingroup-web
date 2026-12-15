import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AdminHeader } from "@/components/AdminHeader";
import { CourseFormDialog } from "@/components/CourseFormDialog";
import { Footer } from "@/components/Footer";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  CheckCircle2,
  FileClock,
  Star,
  Plus,
  Pencil,
  Trash2,
  LayoutGrid,
  DollarSign,
  CreditCard,
  ExternalLink,
  Download,
  RefreshCw,
} from "lucide-react";
import { useCampus } from "@/contexts/CampusContext";
import type { CampusCourse } from "@/data/campusMockData";

const filters = [
  { id: "all", label: "Todos", icon: BookOpen },
  { id: "published", label: "Publicados", icon: CheckCircle2 },
  { id: "draft", label: "Borradores", icon: FileClock },
  { id: "pagos", label: "Pagos", icon: DollarSign },
] as const;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { courses, addCourse, updateCourse, deleteCourse } = useCampus();
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CampusCourse | null>(null);

  const categories = useMemo(() => Array.from(new Set(courses.map((c) => c.category))), [courses]);

  const stats = [
    { label: "Cursos totales", value: courses.length, icon: BookOpen },
    { label: "Publicados", value: courses.filter((c) => c.published).length, icon: CheckCircle2 },
    { label: "Borradores", value: courses.filter((c) => !c.published).length, icon: FileClock },
    { label: "Rating promedio", value: (courses.reduce((s, c) => s + c.rating, 0) / (courses.length || 1)).toFixed(1), icon: Star },
  ];

  const visibleCourses =
    activeFilter === "all" || activeFilter === "pagos"
      ? courses
      : courses.filter((c) => (activeFilter === "published" ? c.published : !c.published));

  const handleCreate: React.ComponentProps<typeof CourseFormDialog>["onSubmit"] = (data) => {
    const slug = data.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    addCourse({ ...data, id: slug || `curso-${courses.length + 1}` });
  };

  const handleUpdate: React.ComponentProps<typeof CourseFormDialog>["onSubmit"] = (data) => {
    if (data.id) updateCourse(data.id, data);
  };

  const updateCoursePayment = (id: string, patch: Partial<Pick<CampusCourse, "price" | "currency" | "stripeActive">>) => {
    updateCourse(id, patch);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8">
        {/* Hero */}
        <section className="rounded-3xl bg-[#1d1d1f] p-8 md:p-10 mb-8 relative overflow-hidden">
          <span className="inline-block bg-white/10 text-white text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full mb-4">
            Panel de Profesores
          </span>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-3">Mingroup Academy</h1>
          <p className="text-white/60 mb-6 max-w-xl">Gestiona el catálogo de cursos y toda la información del área de alumnos.</p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/academy/alumnos"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#1d1d1f] text-sm font-semibold px-5 py-2.5 hover:bg-white/90 transition-colors"
            >
              <LayoutGrid className="h-4 w-4" />
              Panel Admin alumnos
            </Link>
          </div>
          <button
            onClick={() => setCreateOpen(true)}
            className="absolute top-8 right-8 hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-5 py-2.5 transition-all"
          >
            <Plus className="h-4 w-4" />
            Nuevo curso
          </button>
        </section>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-5">
              <div className="w-9 h-9 rounded-xl bg-[#0071e3]/10 flex items-center justify-center mb-4">
                <stat.icon className="h-4 w-4 text-[#0071e3]" />
              </div>
              <p className="text-3xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">{stat.value}</p>
              <p className="text-sm text-[#86868b]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {filters.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`inline-flex items-center gap-2 rounded-full text-sm font-medium px-4 py-2 transition-colors ${
                  active
                    ? "bg-[#0071e3] text-white"
                    : "bg-white dark:bg-[#1d1d1f] text-[#6e6e73] dark:text-[#a1a1a6] border border-black/10 dark:border-white/10 hover:bg-black/[0.02] dark:hover:bg-white/5"
                }`}
              >
                <f.icon className="h-4 w-4" />
                {f.label}
              </button>
            );
          })}
        </div>

        {activeFilter === "pagos" ? (
          <section className="space-y-6 mb-10">
            <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0071e3] flex items-center justify-center shrink-0">
                  <CreditCard className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-[#1d1d1f] dark:text-white">Gestión de pagos con Stripe</h2>
                  <p className="text-sm text-[#86868b] max-w-xl">
                    Activa el cobro, define precio y moneda de cada curso. Los cambios se sincronizan al instante con /campus-virtual.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="rounded-full bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5">Stripe TEST</span>
                <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-sm font-medium text-[#1d1d1f] dark:text-white px-3 py-1.5 hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors">
                  Stripe <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-black/5 dark:border-white/10 text-left text-xs font-semibold uppercase tracking-wide text-[#86868b]">
                      <th className="px-5 py-3">Curso</th>
                      <th className="px-5 py-3">Precio</th>
                      <th className="px-5 py-3">Moneda</th>
                      <th className="px-5 py-3">Cobro activo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course.id} className="border-b border-black/5 dark:border-white/10 last:border-0">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#1d1d1f] dark:text-white">{course.title}</p>
                          <p className="text-xs text-[#86868b]">
                            {course.category} · US$ {course.price.toFixed(2)}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <input
                            type="number"
                            value={course.price}
                            onChange={(e) => updateCoursePayment(course.id, { price: Number(e.target.value) })}
                            className="w-28 h-10 rounded-lg border border-black/10 dark:border-white/10 bg-transparent px-3 text-sm focus:outline-none focus:border-[#0071e3]"
                          />
                        </td>
                        <td className="px-5 py-4">
                          <Select value={course.currency} onValueChange={(v) => updateCoursePayment(course.id, { currency: v as CampusCourse["currency"] })}>
                            <SelectTrigger className="w-28 h-10 rounded-lg"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="USD">USD</SelectItem>
                              <SelectItem value="EUR">EUR</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={course.stripeActive}
                              onCheckedChange={(checked) => updateCoursePayment(course.id, { stripeActive: checked })}
                            />
                            <span className="text-xs text-[#86868b]">{course.stripeActive ? "Activo" : "Inactivo"}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0071e3]/10 flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-[#0071e3]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1d1d1f] dark:text-white">Historial de pagos</h3>
                    <p className="text-sm text-[#86868b]">Órdenes y sesiones de checkout registradas por el webhook de Stripe.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-sm font-medium text-[#1d1d1f] dark:text-white px-3 py-2 hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors">
                    <Download className="h-3.5 w-3.5" /> Exportar CSV
                  </button>
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-sm font-medium text-[#1d1d1f] dark:text-white px-3 py-2 hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors">
                    <RefreshCw className="h-3.5 w-3.5" /> Actualizar
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-black/5 dark:border-white/10 overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-black/5 dark:border-white/10 text-left text-xs font-semibold uppercase tracking-wide text-[#86868b] bg-[#f5f5f7] dark:bg-white/5">
                      <th className="px-5 py-3">Fecha</th>
                      <th className="px-5 py-3">Curso</th>
                      <th className="px-5 py-3">Alumno</th>
                      <th className="px-5 py-3">Monto</th>
                      <th className="px-5 py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#86868b]">
                        No hay órdenes que coincidan con el filtro.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {visibleCourses.map((course) => (
              <div
                key={course.id}
                className="group rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 hover:border-[#0071e3]/30 shadow-sm overflow-hidden transition-colors"
              >
                <button onClick={() => navigate(`/academy/cursos/${course.id}`)} className="block w-full text-left">
                  <div className="relative aspect-video">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-[#0071e3] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                      {course.category}
                    </span>
                    <span className={`absolute top-3 right-3 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full ${course.published ? "bg-emerald-600" : "bg-[#86868b]"}`}>
                      {course.published ? "Publicado" : "Borrador"}
                    </span>
                  </div>
                </button>
                <div className="p-5">
                  <button onClick={() => navigate(`/academy/cursos/${course.id}`)} className="text-left w-full">
                    <h3 className="font-semibold text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] transition-colors mb-1">{course.title}</h3>
                  </button>
                  <p className="text-sm text-[#86868b] mb-3">Por Mingroup</p>
                  <div className="flex items-center gap-4 text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      {course.rating} <span className="text-[#86868b]">({course.students})</span>
                    </span>
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingCourse(course)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold py-2.5 transition-all"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Editar
                    </button>
                    <button
                      onClick={() => deleteCourse(course.id)}
                      className="w-10 h-10 shrink-0 rounded-full bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-600 flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />

      <CourseFormDialog mode="create" open={createOpen} onOpenChange={setCreateOpen} onSubmit={handleCreate} categories={categories} />
      <CourseFormDialog
        mode="edit"
        open={!!editingCourse}
        onOpenChange={(open) => !open && setEditingCourse(null)}
        course={editingCourse}
        onSubmit={handleUpdate}
        categories={categories}
      />
    </div>
  );
};

export default AdminDashboard;
