import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  GraduationCap,
  Clock,
  PanelRightClose,
  PanelRightOpen,
  Youtube,
  XCircle,
  Award,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useCampus } from "@/contexts/CampusContext";
import { cursosProgramContent } from "@/data/cursosProgramContent";

const CURRENT_STUDENT_ID = "siracida1";
const PLACEHOLDER_VIDEO_ID = "7mq-Iz67J1o";
const PASS_THRESHOLD = 70;

const chunk = <T,>(arr: T[], size: number): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};

const CoursePlayer = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, students, submitExamAttempt } = useCampus();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [activeTab, setActiveTab] = useState("Resumen del curso");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openModule, setOpenModule] = useState(0);
  const [examOpen, setExamOpen] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examResult, setExamResult] = useState<{ score: number; passed: boolean } | null>(null);

  const course = courses.find((c) => c.id === courseId) ?? courses[0];
  const content = cursosProgramContent[course.id];
  const student = students.find((s) => s.id === CURRENT_STUDENT_ID);
  const studentProgress = student?.progress.find((p) => p.courseId === course.id);
  const examAttemptsUsed = studentProgress?.examAttemptsUsed ?? [];
  const attemptsRemaining = Math.max(0, course.examAttempts - examAttemptsUsed.length);
  const bestAttempt = examAttemptsUsed.reduce<{ score: number; passed: boolean } | null>(
    (best, a) => (!best || a.score > best.score ? a : best),
    null,
  );

  const programItems = content?.program ?? [course.description];
  const moduleGroups = chunk(programItems, 3);
  const modules = moduleGroups.map((items, mi) => ({
    title: `Módulo ${mi + 1}`,
    lessons: items.map((title, li) => {
      const globalIndex = mi * 3 + li;
      const completed = studentProgress ? globalIndex === 0 && studentProgress.progress > 0 : globalIndex === 0;
      return { title, completed, videoId: PLACEHOLDER_VIDEO_ID };
    }),
  }));

  const allLessons = modules.flatMap((m) => m.lessons);
  const currentLessonData = allLessons[currentLesson] ?? allLessons[0];
  const completedCount = allLessons.filter((l) => l.completed).length;
  const progressPercentage = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;

  const tabs = ["Resumen del curso", "Presentación PDF", "Audio/Podcast", "Instructor IA", "Infografía", "Learning tools"];

  const openExam = () => {
    setExamAnswers({});
    setExamResult(null);
    setExamOpen(true);
  };

  const handleSubmitExam = () => {
    if (!student) return;
    const total = course.examQuestions.length;
    const correct = course.examQuestions.filter((q) => examAnswers[q.id] === q.correctIndex).length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = score >= PASS_THRESHOLD;
    submitExamAttempt(student.id, course.id, score, passed);
    setExamResult({ score, passed });
  };

  const allAnswered = course.examQuestions.length > 0 && course.examQuestions.every((q) => examAnswers[q.id] !== undefined);

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black">
      <header className="sticky top-0 z-50 border-b border-black/5 dark:border-white/10 bg-white/90 dark:bg-black/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between gap-4">
          <button
            onClick={() => navigate("/campus-virtual")}
            className="flex items-center gap-2 text-[#0071e3] hover:text-[#0077ED] font-semibold text-sm transition-colors min-w-0"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{course.title}</span>
          </button>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] text-xs font-medium px-3 py-1.5">
              <Clock className="h-3.5 w-3.5" />
              Progreso {progressPercentage}%
            </span>
            <button
              onClick={openExam}
              title={`Intentos disponibles: ${attemptsRemaining} de ${course.examAttempts}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-xs font-semibold px-4 py-2 transition-colors"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Examen final · {attemptsRemaining} {attemptsRemaining === 1 ? "intento" : "intentos"}
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            >
              {sidebarOpen ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Video */}
          <div className="rounded-3xl overflow-hidden bg-black border border-black/5 dark:border-white/10 mb-3">
            <div className="relative aspect-video">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${currentLessonData.videoId}`}
                title={currentLessonData.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex items-center justify-end gap-2 px-4 py-2.5 text-xs text-white/50">
              <Youtube className="h-3.5 w-3.5" />
              <a href="#" className="hover:text-white transition-colors">Ver en YouTube</a>
            </div>
          </div>

          {/* Prev/Next */}
          <div className="flex justify-end gap-3 mb-8">
            <button
              onClick={() => currentLesson > 0 && setCurrentLesson(currentLesson - 1)}
              disabled={currentLesson === 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#6e6e73] dark:text-[#a1a1a6] text-sm font-medium px-4 py-2 disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" /> Anterior
            </button>
            <button
              onClick={() => currentLesson < allLessons.length - 1 && setCurrentLesson(currentLesson + 1)}
              disabled={currentLesson === allLessons.length - 1}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-4 py-2 disabled:opacity-30 transition-all"
            >
              Siguiente <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-black/10 dark:border-white/10 mb-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap text-sm font-medium pb-3 border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-[#0071e3] text-[#1d1d1f] dark:text-white"
                    : "border-transparent text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "Resumen del curso" ? (
            <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-8 space-y-8">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071e3] mb-2">
                  <GraduationCap className="h-4 w-4" /> Resumen del curso
                </p>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-1">{course.title}</h2>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6] mb-4">{content?.subtitle ?? course.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] text-xs px-3 py-1.5">
                    <Clock className="h-3.5 w-3.5" /> {course.duration}
                  </span>
                  <span className="rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] text-xs px-3 py-1.5">
                    {course.category}
                  </span>
                  <span className="rounded-full bg-[#f5f5f7] dark:bg-white/5 text-[#6e6e73] dark:text-[#a1a1a6] text-xs px-3 py-1.5">
                    {programItems.length} lecciones
                  </span>
                </div>
              </div>

              <div className="border-t border-black/5 dark:border-white/10 pt-6">
                <p className="text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed mb-6">{course.description}</p>
                {content?.objectives && (
                  <>
                    <h3 className="font-semibold text-[#1d1d1f] dark:text-white mb-3">Lo que aprenderás</h3>
                    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
                      {content.objectives.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3] mt-1.5 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="border-t border-black/5 dark:border-white/10 pt-6">
                <h3 className="font-semibold text-[#1d1d1f] dark:text-white mb-2">Acerca de esta lección</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-sm leading-relaxed">{currentLessonData.title}</p>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-10 text-center text-[#86868b] text-sm">
              Este contenido estará disponible próximamente.
            </div>
          )}
        </div>

        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="lg:w-96 shrink-0">
            <div className="rounded-3xl bg-white dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 overflow-hidden lg:sticky lg:top-24">
              <div className="p-5 border-b border-black/5 dark:border-white/10 flex items-center justify-between">
                <h2 className="font-semibold text-[#1d1d1f] dark:text-white">Contenido del curso</h2>
                <button onClick={() => setSidebarOpen(false)} className="hidden lg:block">
                  <PanelRightClose className="h-4 w-4 text-[#c7c7cc]" />
                </button>
              </div>
              <div className="max-h-[600px] overflow-y-auto">
                {modules.map((module, mi) => (
                  <div key={mi} className="border-b border-black/5 dark:border-white/10 last:border-0">
                    <button
                      onClick={() => setOpenModule(openModule === mi ? -1 : mi)}
                      className="w-full flex items-center justify-between px-5 py-3.5 bg-[#f5f5f7]/60 dark:bg-white/[0.02] hover:bg-[#f5f5f7] dark:hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="text-left">
                        <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white">{module.title}</p>
                        <p className="text-xs text-[#86868b] mt-0.5">
                          {module.lessons.filter((l) => l.completed).length}/{module.lessons.length}
                        </p>
                      </div>
                      <ChevronRight className={`h-4 w-4 text-[#86868b] transition-transform ${openModule === mi ? "rotate-90" : ""}`} />
                    </button>
                    {openModule === mi && (
                      <div>
                        {module.lessons.map((lesson, li) => {
                          const globalIndex = mi * 3 + li;
                          return (
                            <button
                              key={lesson.title}
                              onClick={() => setCurrentLesson(globalIndex)}
                              className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-colors ${
                                currentLesson === globalIndex ? "bg-[#0071e3]/5" : "hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                              }`}
                            >
                              {lesson.completed ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                              ) : (
                                <Circle className="h-4 w-4 text-[#c7c7cc] shrink-0" />
                              )}
                              <span className={`flex-1 text-sm ${currentLesson === globalIndex ? "text-[#0071e3] font-medium" : "text-[#6e6e73] dark:text-[#a1a1a6]"}`}>
                                {lesson.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Exam dialog */}
      <Dialog open={examOpen} onOpenChange={setExamOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold tracking-tight text-[#1d1d1f]">Examen final</DialogTitle>
            <DialogDescription>{course.title}</DialogDescription>
          </DialogHeader>

          {course.examQuestions.length === 0 ? (
            <p className="text-sm text-[#6e6e73] py-6 text-center">
              El examen aún no fue configurado por la administración.
            </p>
          ) : examResult ? (
            <div className="text-center py-4">
              <div
                className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                  examResult.passed ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
                }`}
              >
                {examResult.passed ? <Award className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
              </div>
              <p className="text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-1">{examResult.score}%</p>
              <p className={`text-sm font-medium mb-4 ${examResult.passed ? "text-emerald-600" : "text-red-600"}`}>
                {examResult.passed ? "¡Aprobado!" : "No aprobado (mínimo 70%)"}
              </p>
              <p className="text-xs text-[#86868b] mb-6">
                Intentos usados: {examAttemptsUsed.length} de {course.examAttempts}
              </p>
              <button
                onClick={() => setExamOpen(false)}
                className="rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
              >
                Cerrar
              </button>
            </div>
          ) : attemptsRemaining <= 0 ? (
            <div className="text-center py-6">
              <p className="text-sm text-[#6e6e73] mb-2">Ya usaste tus {course.examAttempts} intentos disponibles.</p>
              {bestAttempt && (
                <p className={`text-sm font-medium ${bestAttempt.passed ? "text-emerald-600" : "text-red-600"}`}>
                  Mejor resultado: {bestAttempt.score}% ({bestAttempt.passed ? "Aprobado" : "No aprobado"})
                </p>
              )}
            </div>
          ) : (
            <div>
              <p className="text-xs text-[#86868b] mb-4">
                {course.examQuestions.length} preguntas · Se aprueba con 70% o más · Te quedan {attemptsRemaining}{" "}
                {attemptsRemaining === 1 ? "intento" : "intentos"}
              </p>
              <div className="space-y-5 mb-6">
                {course.examQuestions.map((q, qi) => (
                  <div key={q.id}>
                    <p className="text-sm font-semibold text-[#1d1d1f] mb-2">
                      {qi + 1}. {q.text}
                    </p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, oi) => (
                        <label
                          key={oi}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm cursor-pointer transition-colors ${
                            examAnswers[q.id] === oi
                              ? "border-[#0071e3] bg-[#0071e3]/5 text-[#1d1d1f]"
                              : "border-black/10 text-[#6e6e73] hover:bg-black/[0.02]"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${q.id}`}
                            checked={examAnswers[q.id] === oi}
                            onChange={() => setExamAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                            className="w-4 h-4 accent-[#0071e3]"
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={handleSubmitExam}
                disabled={!allAnswered}
                className="w-full rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold py-3 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Enviar examen
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CoursePlayer;
