import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AdminHeader } from "@/components/AdminHeader";
import {
  GraduationCap,
  Eye,
  Link2,
  ClipboardList,
  Award,
  BookOpen,
  Save,
  Plus,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
} from "lucide-react";
import { useCampus } from "@/contexts/CampusContext";
import { cursosProgramContent } from "@/data/cursosProgramContent";
import type { ExamQuestion } from "@/data/campusMockData";

const emptyDraft = (): ExamQuestion => ({
  id: crypto.randomUUID(),
  text: "",
  options: ["", "", "", ""],
  correctIndex: 0,
});

const AdminCourseEditor = () => {
  const { courseId } = useParams();
  const { courses, updateCourse } = useCampus();
  const course = courses.find((c) => c.id === courseId) ?? courses[0];
  const content = cursosProgramContent[course.id];

  const [description, setDescription] = useState(course.description);
  const [duration, setDuration] = useState(course.duration);
  const [attempts, setAttempts] = useState(course.examAttempts);
  const [savedAttempts, setSavedAttempts] = useState(false);

  const [questions, setQuestions] = useState<ExamQuestion[]>(course.examQuestions);
  const [draft, setDraft] = useState<ExamQuestion | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savedExam, setSavedExam] = useState(false);

  const handleSaveOverview = () => {
    updateCourse(course.id, { description, duration });
  };

  const handleSaveAttempts = () => {
    updateCourse(course.id, { examAttempts: attempts });
    setSavedAttempts(true);
    setTimeout(() => setSavedAttempts(false), 1500);
  };

  const startAddQuestion = () => {
    setDraft(emptyDraft());
    setEditingId(null);
  };

  const startEditQuestion = (q: ExamQuestion) => {
    setDraft({ ...q, options: [...q.options] });
    setEditingId(q.id);
  };

  const cancelDraft = () => {
    setDraft(null);
    setEditingId(null);
  };

  const saveDraftQuestion = () => {
    if (!draft) return;
    const cleanOptions = draft.options.map((o) => o.trim());
    if (!draft.text.trim() || cleanOptions.some((o) => !o)) return;
    const finalQuestion = { ...draft, text: draft.text.trim(), options: cleanOptions };
    setQuestions((prev) =>
      editingId ? prev.map((q) => (q.id === editingId ? finalQuestion : q)) : [...prev, finalQuestion],
    );
    setDraft(null);
    setEditingId(null);
  };

  const deleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleSaveExam = () => {
    updateCourse(course.id, { examQuestions: questions });
    setSavedExam(true);
    setTimeout(() => setSavedExam(false), 1500);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <AdminHeader />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">Gestión de Curso</h1>
          <Link
            to="/academy"
            className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-5 py-2.5 transition-all"
          >
            Volver a Cursos
          </Link>
        </div>

        {/* Course hero */}
        <div className="relative rounded-3xl overflow-hidden mb-6">
          <img src={course.image} alt={course.title} className="w-full h-56 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className={`inline-block text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-2 ${course.published ? "bg-emerald-500" : "bg-[#86868b]"}`}>
              {course.published ? "Publicado" : "Borrador"}
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-1">{course.title}</h2>
            <p className="text-white/70 text-sm max-w-xl">
              Edita el contenido y los recursos. Los cambios se reflejan al alumno en {course.url}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
            <span className="font-medium text-[#1d1d1f] dark:text-white">Instructor:</span> Mingroup &nbsp;·&nbsp;
            <span className="font-medium text-[#1d1d1f] dark:text-white">Estudiantes inscritos:</span> {course.students}
          </div>
          <div className="flex gap-2">
            <Link
              to={course.url}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-xs font-semibold px-4 py-2 transition-colors"
            >
              <GraduationCap className="h-3.5 w-3.5" /> Ver como alumno
            </Link>
            <Link
              to={`/course-player/${course.id}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-[#1d1d1f] dark:text-white text-xs font-semibold px-4 py-2 hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
            >
              <Eye className="h-3.5 w-3.5" /> Vista Previa (Aula Virtual)
            </Link>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-2xl bg-[#0071e3]/5 border border-[#0071e3]/15 p-4 mb-8 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
          <Link2 className="h-4 w-4 text-[#0071e3] shrink-0 mt-0.5" />
          <p>
            Este curso está enlazado con el sitio público (<span className="text-[#0071e3]">{course.url}</span>) y con el Campus
            Virtual. Los cambios que guardes aquí se muestran a los alumnos automáticamente.
          </p>
        </div>

        {/* Overview editor */}
        <section className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6 mb-6">
          <h3 className="font-semibold text-[#1d1d1f] dark:text-white mb-5">Resumen del curso (Overview del alumno)</h3>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1.5 block">Duración</label>
              <input
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-4 text-sm text-[#1d1d1f] dark:text-white focus:outline-none focus:border-[#0071e3]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1.5 block">Categoría</label>
              <input
                value={course.category}
                readOnly
                className="w-full h-11 rounded-xl border border-black/10 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/5 px-4 text-sm text-[#6e6e73] dark:text-[#a1a1a6]"
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1.5 block">Descripción / Acerca de este curso</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-transparent p-4 text-sm text-[#1d1d1f] dark:text-white focus:outline-none focus:border-[#0071e3] resize-none"
            />
          </div>

          {content?.objectives && (
            <div className="mb-5">
              <label className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-2 block">Lo que aprenderá el alumno</label>
              <ul className="space-y-1.5">
                {content.objectives.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3] mt-1.5 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={handleSaveOverview}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-5 py-2.5 transition-colors"
            >
              <Save className="h-4 w-4" /> Guardar resumen
            </button>
          </div>
        </section>

        {/* Final exam */}
        <section className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#0071e3]/10 flex items-center justify-center">
              <ClipboardList className="h-5 w-5 text-[#0071e3]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1d1d1f] dark:text-white">Examen final del curso</h3>
              <p className="text-xs text-[#86868b]">Preguntas de opción múltiple. Se aprueba con más de 7 sobre 10 (≥70%).</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#f5f5f7] dark:bg-white/5 p-4 flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white">Intentos máximos del examen</p>
              <p className="text-xs text-[#86868b]">Cuántas veces puede rendir el examen cada alumno (1 a 10).</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <input
                type="number"
                min={1}
                max={10}
                value={attempts}
                onChange={(e) => setAttempts(Number(e.target.value))}
                className="w-16 h-10 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-black text-center text-sm text-[#1d1d1f] dark:text-white"
              />
              <button
                onClick={handleSaveAttempts}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-xs font-semibold text-[#1d1d1f] dark:text-white px-3 py-2 hover:bg-white dark:hover:bg-black transition-colors"
              >
                <Save className="h-3.5 w-3.5" /> {savedAttempts ? "Guardado ✓" : "Guardar"}
              </button>
            </div>
          </div>

          {/* Question bank */}
          {questions.length > 0 && (
            <div className="space-y-3 mb-5">
              {questions.map((q, qi) => (
                <div key={q.id} className="rounded-2xl bg-[#f5f5f7] dark:bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white">
                      {qi + 1}. {q.text}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => startEditQuestion(q)}
                        className="w-8 h-8 rounded-lg bg-[#0071e3]/10 hover:bg-[#0071e3]/20 text-[#0071e3] flex items-center justify-center transition-colors"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => deleteQuestion(q.id)}
                        className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-600 flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <div
                        key={oi}
                        className={`flex items-center gap-2 text-sm rounded-xl px-3 py-2 ${
                          oi === q.correctIndex
                            ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-medium"
                            : "bg-white dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6]"
                        }`}
                      >
                        {oi === q.correctIndex && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                        {opt}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Draft form */}
          {draft ? (
            <div className="rounded-2xl border border-[#0071e3]/30 bg-[#0071e3]/5 p-4 mb-5 space-y-3">
              <div>
                <label className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1.5 block">Pregunta</label>
                <input
                  value={draft.text}
                  onChange={(e) => setDraft({ ...draft, text: e.target.value })}
                  placeholder="Ej: ¿Cuál es el objetivo principal de ISO 9001?"
                  className="w-full h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-black px-4 text-sm text-[#1d1d1f] dark:text-white focus:outline-none focus:border-[#0071e3]"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {draft.options.map((opt, oi) => (
                  <label key={oi} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correct-option"
                      checked={draft.correctIndex === oi}
                      onChange={() => setDraft({ ...draft, correctIndex: oi })}
                      className="w-4 h-4 accent-[#0071e3] shrink-0"
                    />
                    <input
                      value={opt}
                      onChange={(e) => {
                        const options = [...draft.options];
                        options[oi] = e.target.value;
                        setDraft({ ...draft, options });
                      }}
                      placeholder={`Opción ${oi + 1}`}
                      className="flex-1 h-10 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-black px-3 text-sm text-[#1d1d1f] dark:text-white focus:outline-none focus:border-[#0071e3]"
                    />
                  </label>
                ))}
              </div>
              <p className="text-xs text-[#86868b]">Marca con el círculo cuál es la opción correcta.</p>
              <div className="flex justify-end gap-2">
                <button
                  onClick={cancelDraft}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-sm font-semibold text-[#1d1d1f] dark:text-white px-4 py-2 hover:bg-white dark:hover:bg-black transition-colors"
                >
                  <X className="h-3.5 w-3.5" /> Cancelar
                </button>
                <button
                  onClick={saveDraftQuestion}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-4 py-2 transition-colors"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> {editingId ? "Actualizar pregunta" : "Agregar pregunta"}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <button
                onClick={startAddQuestion}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 text-sm font-semibold text-[#1d1d1f] dark:text-white px-4 py-2.5 hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
              >
                <Plus className="h-4 w-4" /> Añadir pregunta
              </button>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveExam}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-4 py-2.5 transition-colors"
            >
              <Save className="h-4 w-4" /> {savedExam ? "Examen guardado ✓" : "Guardar examen"}
            </button>
            <span className="text-xs text-[#86868b]">{questions.length} pregunta(s) en el banco</span>
          </div>
        </section>

        {/* Certificates */}
        <section className="rounded-3xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 p-6 mb-8">
          <h3 className="flex items-center gap-2 font-semibold text-[#1d1d1f] dark:text-white mb-1">
            <Award className="h-5 w-5 text-amber-500" /> Certificados de finalización
          </h3>
          <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-4">Sube el certificado en PDF/imagen por alumno. El alumno podrá descargarlo desde su Campus Virtual.</p>
          <p className="text-sm text-[#86868b] italic">
            {course.students > 0 ? `${course.students} alumnos inscritos.` : "Aún no hay alumnos asignados a este curso."}
          </p>
        </section>

        {/* Real program modules (from the public course page) */}
        {content?.program && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-[#0071e3]" />
              <h2 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">Programa Formativo</h2>
            </div>
            <p className="text-sm text-[#86868b] mb-4">
              Contenido real tomado de la página pública del curso ({course.url}). Se agrupa en módulos para el reproductor del Campus Virtual.
            </p>
            <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 divide-y divide-black/5 dark:divide-white/10">
              {content.program.map((item, i) => (
                <div key={item} className="flex items-start gap-3 px-5 py-3.5">
                  <span className="text-xs font-semibold text-[#0071e3] shrink-0 mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm text-[#1d1d1f] dark:text-white">{item}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminCourseEditor;
