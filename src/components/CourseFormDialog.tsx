import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Upload, Trash2, CreditCard } from "lucide-react";
import type { CampusCourse } from "@/data/campusMockData";

interface CourseFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  course?: CampusCourse | null;
  categories: string[];
  onSubmit: (data: Omit<CampusCourse, "id"> & { id?: string }) => void;
}

const emptyForm = {
  title: "",
  description: "",
  category: "Calidad y Excelencia",
  duration: "",
  image: "",
  rating: "4,8",
  students: "0",
  price: "0",
  currency: "USD" as CampusCourse["currency"],
  stripeActive: false,
  published: true,
};

export const CourseFormDialog = ({ open, onOpenChange, mode, course, categories, onSubmit }: CourseFormDialogProps) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (open && course) {
      setForm({
        title: course.title,
        description: course.description,
        category: course.category,
        duration: course.duration,
        image: course.image,
        rating: String(course.rating).replace(".", ","),
        students: String(course.students),
        price: String(course.price),
        currency: course.currency,
        stripeActive: course.stripeActive,
        published: course.published,
      });
    } else if (open && !course) {
      setForm(emptyForm);
    }
  }, [open, course]);

  const slug = form.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({
      id: mode === "edit" ? course?.id : undefined,
      title: form.title,
      description: form.description || "—",
      image: form.image || course?.image || "",
      category: form.category,
      duration: form.duration || "—",
      url: course?.url ?? `/cursos/${slug}`,
      rating: Number(form.rating.replace(",", ".")) || 0,
      students: Number(form.students) || 0,
      price: Number(form.price) || 0,
      currency: form.currency,
      stripeActive: form.stripeActive,
      published: form.published,
      examAttempts: course?.examAttempts ?? 2,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">
            {mode === "create" ? "Nuevo curso" : "Editar curso"}
          </DialogTitle>
          <DialogDescription>Los cambios se reflejan en el panel del profesor y en el aula del alumno.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Título *</label>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Ej: Auditor Interno ISO 9001"
              required
              className="w-full h-11 rounded-xl border-2 border-[#0071e3]/40 px-4 text-sm focus:outline-none focus:border-[#0071e3]"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Slug (URL: /cursos/&lt;slug&gt;)</label>
            <input
              readOnly
              value={mode === "edit" ? course?.id ?? slug : slug}
              placeholder="auditor-interno-iso-9001"
              className="w-full h-11 rounded-xl border border-black/10 px-4 text-sm text-[#6e6e73] bg-[#f5f5f7]"
            />
            {mode === "edit" && (
              <p className="text-xs text-[#0071e3] mt-1">El slug no se puede cambiar para no romper enlaces existentes.</p>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Descripción</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={2}
              className="w-full rounded-xl border border-black/10 p-3 text-sm focus:outline-none focus:border-[#0071e3] resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Categoría</label>
              <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                <SelectTrigger className="h-11 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Estado</label>
              <Select value={form.published ? "published" : "draft"} onValueChange={(v) => setForm((f) => ({ ...f, published: v === "published" }))}>
                <SelectTrigger className="h-11 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="published">Publicado</SelectItem>
                  <SelectItem value="draft">Borrador</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Imagen de portada</label>
            <div className="flex gap-2 mb-2">
              <input
                value={form.image}
                onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                placeholder="Pega una URL o sube un archivo"
                className="flex-1 h-11 rounded-xl border border-black/10 px-4 text-sm focus:outline-none focus:border-[#0071e3]"
              />
              <button type="button" className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-4 text-sm font-medium text-[#1d1d1f] shrink-0">
                <Upload className="h-4 w-4" /> Subir
              </button>
            </div>
            {form.image && (
              <div>
                <img src={form.image} alt="Portada" className="w-full h-32 object-cover rounded-xl mb-2" />
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, image: "" }))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-4 py-2 text-sm font-medium text-[#1d1d1f] hover:bg-black/[0.02] transition-colors"
                >
                  <Trash2 className="h-4 w-4" /> Quitar imagen
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Duración</label>
              <input
                value={form.duration}
                onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                placeholder="Ej: 60 horas"
                className="w-full h-11 rounded-xl border border-black/10 px-3 text-sm focus:outline-none focus:border-[#0071e3]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Rating (0-5)</label>
              <input
                value={form.rating}
                onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))}
                className="w-full h-11 rounded-xl border border-black/10 px-3 text-sm focus:outline-none focus:border-[#0071e3]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Alumnos</label>
              <input
                value={form.students}
                onChange={(e) => setForm((f) => ({ ...f, students: e.target.value }))}
                className="w-full h-11 rounded-xl border border-black/10 px-3 text-sm focus:outline-none focus:border-[#0071e3]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Precio (en la moneda seleccionada)</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                className="w-full h-11 rounded-xl border border-black/10 px-4 text-sm focus:outline-none focus:border-[#0071e3]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] mb-1.5 block">Moneda</label>
              <Select value={form.currency} onValueChange={(v) => setForm((f) => ({ ...f, currency: v as CampusCourse["currency"] }))}>
                <SelectTrigger className="h-11 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD — Dólar</SelectItem>
                  <SelectItem value="EUR">EUR — Euro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="text-xs text-[#86868b] -mt-2">
            Se muestra en /campus-virtual en el botón Comprar. Mínimo de cobro: 0,50.
          </p>

          <div className="flex items-center gap-3 rounded-2xl bg-[#0071e3]/5 border border-[#0071e3]/15 p-4">
            <Switch
              checked={form.stripeActive}
              onCheckedChange={(checked) => setForm((f) => ({ ...f, stripeActive: checked }))}
            />
            <div>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-[#1d1d1f]">
                <CreditCard className="h-4 w-4 text-[#0071e3]" /> Cobro con Stripe activo
              </p>
              <p className="text-xs text-[#6e6e73] mt-1">
                Cuando está activo, los alumnos ven el botón Comprar con el precio y son redirigidos al checkout embebido de Stripe. Si está desactivado, el curso queda bloqueado hasta que un admin lo asigne manualmente.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-full border border-black/10 text-[#1d1d1f] text-sm font-semibold px-5 py-2.5 hover:bg-black/[0.02] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
            >
              {mode === "create" ? "Crear curso" : "Guardar cambios"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
