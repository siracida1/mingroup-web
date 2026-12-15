import auditorIntegrado from "@/assets/curso-auditor-integrado.png";
import iso9001Sistema from "@/assets/curso-iso-9001-sistema.png";
import tecnicoCalidad from "@/assets/curso-tecnico-calidad.png";
import auditorIso9001 from "@/assets/curso-auditor-iso-9001.png";
import iso14001 from "@/assets/curso-iso-14001.png";
import auditorIso14001 from "@/assets/curso-auditor-iso-14001.png";
import energiaIso50001 from "@/assets/curso-energia-iso50001.png";
import auditorIso50001 from "@/assets/curso-auditor-iso-50001.png";
import expertoSst from "@/assets/curso-experto-sst.png";
import auditorIso45001 from "@/assets/curso-auditor-iso-45001.png";
import iso22000 from "@/assets/curso-iso-22000.png";
import cursoBpm from "@/assets/curso-bpm.png";
import auditorIso39001 from "@/assets/curso-auditor-iso-39001.png";
import gestionRiesgos from "@/assets/curso-gestion-riesgos.png";
import expertoAntisoborno from "@/assets/curso-experto-antisoborno-iso-37001.png";
import auditorLiderIso37301 from "@/assets/curso-auditor-lider-iso-37301.png";
import complianceIso37301 from "@/assets/curso-sistemas-gestion-compliance-iso-37301.png";
import iso27001 from "@/assets/curso-iso-27001.png";
import expertoIso27001 from "@/assets/curso-experto-iso27001.png";
import continuidadNegocio from "@/assets/curso-continuidad-negocio.png";
import iaIso42001 from "@/assets/curso-ia-iso42001.png";
import dataProtection from "@/assets/curso-data-protection.png";

export interface CampusCourse {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  duration: string;
  url: string;
  published: boolean;
  rating: number;
  students: number;
  price: number;
  currency: "USD" | "EUR";
  stripeActive: boolean;
  examAttempts: number;
  examQuestions: ExamQuestion[];
}

export interface ExamQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

// Catálogo real tomado de la página de Cursos Online de Mingroup (src/pages/CatalogoCursos.tsx)
export const campusCourses: CampusCourse[] = [
  { id: "auditor-interno-integrado", title: "Auditor Interno Sistemas Integrados", description: "Auditorías de sistemas integrados de gestión", category: "Calidad y Excelencia", duration: "120 horas", image: auditorIntegrado, url: "/cursos/auditor-interno-integrado", published: true, rating: 4.8, students: 189, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "sistemas-gestion-calidad-iso-9001", title: "Sistemas de Gestión de Calidad ISO 9001", description: "Implementación y gestión de sistemas de calidad", category: "Calidad y Excelencia", duration: "60 horas", image: iso9001Sistema, url: "/cursos/sistemas-gestion-calidad-iso-9001", published: true, rating: 4.7, students: 412, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "tecnico-especialista-calidad", title: "Técnico Especialista en Calidad", description: "Especialización técnica en gestión de calidad", category: "Calidad y Excelencia", duration: "80 horas", image: tecnicoCalidad, url: "/cursos/tecnico-especialista-calidad", published: true, rating: 4.6, students: 143, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "auditor-interno-iso-9001", title: "Auditor Interno ISO 9001", description: "Auditorías internas de sistemas de calidad", category: "Calidad y Excelencia", duration: "40 horas", image: auditorIso9001, url: "/cursos/auditor-interno-iso-9001", published: true, rating: 4.7, students: 256, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "gestion-ambiental-iso-14001", title: "Sistemas de Gestión Ambiental ISO 14001", description: "Gestión medioambiental según ISO 14001", category: "Sostenibilidad", duration: "60 horas", image: iso14001, url: "/cursos/gestion-ambiental-iso-14001", published: true, rating: 4.8, students: 201, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "auditor-lider-iso-14001", title: "Auditor Líder ISO 14001", description: "Auditorías de sistemas de gestión ambiental", category: "Sostenibilidad", duration: "40 horas", image: auditorIso14001, url: "/cursos/auditor-lider-iso-14001", published: true, rating: 4.6, students: 98, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "sistemas-gestion-energia-iso-50001", title: "Sistemas de Gestión de Energía ISO 50001", description: "Eficiencia energética y gestión de energía", category: "Sostenibilidad", duration: "60 horas", image: energiaIso50001, url: "/cursos/sistemas-gestion-energia-iso-50001", published: true, rating: 4.7, students: 87, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "auditor-interno-iso-50001", title: "Auditor Interno ISO 50001", description: "Auditorías de sistemas de gestión energética", category: "Sostenibilidad", duration: "40 horas", image: auditorIso50001, url: "/cursos/auditor-interno-iso-50001", published: true, rating: 4.6, students: 64, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "experto-sst-iso-45001", title: "Experto en SST ISO 45001", description: "Especialización en seguridad y salud en el trabajo", category: "Health Management", duration: "100 horas", image: expertoSst, url: "/cursos/experto-sst-iso-45001", published: true, rating: 4.9, students: 178, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "seguridad-salud-iso-45001", title: "Auditor Interno ISO 45001", description: "Auditorías de sistemas de seguridad y salud", category: "Health Management", duration: "40 horas", image: auditorIso45001, url: "/cursos/seguridad-salud-iso-45001", published: true, rating: 4.6, students: 132, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "seguridad-alimentaria-iso-22000", title: "Auditor Interno ISO 22000", description: "Auditorías de seguridad alimentaria", category: "Seguridad Alimentaria", duration: "80 horas", image: iso22000, url: "/cursos/seguridad-alimentaria-iso-22000", published: true, rating: 4.7, students: 156, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "experto-seguridad-alimentaria-iso-22000", title: "Experto en Seguridad Alimentaria ISO 22000", description: "Especialización en gestión de inocuidad alimentaria", category: "Seguridad Alimentaria", duration: "100 horas", image: iso22000, url: "/cursos/experto-seguridad-alimentaria-iso-22000", published: true, rating: 4.8, students: 91, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "buenas-practicas-manufactura", title: "Buenas Prácticas de Manufactura (BPM)", description: "Implementación estratégica con enfoque peligro-riesgo", category: "Seguridad Alimentaria", duration: "40 horas", image: cursoBpm, url: "/cursos/buenas-practicas-manufactura", published: true, rating: 4.6, students: 112, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "auditor-interno-iso-39001", title: "Auditor Interno ISO 39001", description: "Auditorías de seguridad vial", category: "Seguridad Alimentaria", duration: "40 horas", image: auditorIso39001, url: "/cursos/auditor-interno-iso-39001", published: true, rating: 4.5, students: 47, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "gestion-riesgos-iso-31000", title: "Gestión de Riesgos ISO 31000", description: "Gestión estratégica de riesgos organizacionales", category: "Riesgos y Cumplimiento", duration: "60 horas", image: gestionRiesgos, url: "/cursos/gestion-riesgos-iso-31000", published: true, rating: 4.8, students: 167, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "experto-antisoborno-iso-37001", title: "Experto Anti-Soborno ISO 37001", description: "Sistemas anti-soborno y compliance", category: "Riesgos y Cumplimiento", duration: "80 horas", image: expertoAntisoborno, url: "/cursos/experto-antisoborno-iso-37001", published: true, rating: 4.7, students: 73, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "auditor-lider-iso-37301", title: "Auditor Líder ISO 37301", description: "Auditorías de sistemas de compliance", category: "Riesgos y Cumplimiento", duration: "40 horas", image: auditorLiderIso37301, url: "/cursos/auditor-lider-iso-37301", published: true, rating: 4.6, students: 58, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "sistemas-gestion-compliance-iso-37301", title: "Sistemas de Gestión Compliance ISO 37301", description: "Gestión de cumplimiento normativo", category: "Riesgos y Cumplimiento", duration: "60 horas", image: complianceIso37301, url: "/cursos/sistemas-gestion-compliance-iso-37301", published: true, rating: 4.7, students: 84, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "auditor-interno-iso-27001", title: "Auditor Interno ISO 27001", description: "Auditorías de seguridad de la información", category: "Cybersecurity", duration: "40 horas", image: iso27001, url: "/cursos/auditor-interno-iso-27001", published: true, rating: 4.8, students: 203, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "experto-iso-27001", title: "Experto ISO 27001", description: "Especialización en ciberseguridad", category: "Cybersecurity", duration: "100 horas", image: expertoIso27001, url: "/cursos/experto-iso-27001", published: true, rating: 4.9, students: 145, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "continuidad-negocio-iso-22301", title: "Continuidad de Negocio ISO 22301", description: "Gestión de continuidad y resiliencia", category: "Gestión Empresarial", duration: "60 horas", image: continuidadNegocio, url: "/cursos/continuidad-negocio-iso-22301", published: true, rating: 4.6, students: 69, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "inteligencia-artificial-iso-42001", title: "Inteligencia Artificial ISO 42001", description: "Gestión de sistemas de IA", category: "Gestión Empresarial", duration: "60 horas", image: iaIso42001, url: "/cursos/inteligencia-artificial-iso-42001", published: true, rating: 4.9, students: 211, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
  { id: "data-protection-officer", title: "Data Protection Officer", description: "Delegado de protección de datos", category: "Cybersecurity", duration: "80 horas", image: dataProtection, url: "/cursos/data-protection-officer", published: true, rating: 4.7, students: 118, price: 0, currency: "USD", stripeActive: false, examAttempts: 2, examQuestions: [] },
];

export interface CampusLessonRecord {
  title: string;
  completed: boolean;
  completedAt?: string;
}

export interface CampusModuleRecord {
  title: string;
  lessons: CampusLessonRecord[];
}

export interface ExamAttemptRecord {
  score: number;
  passed: boolean;
  takenAt: string;
}

export interface CampusStudentCourseProgress {
  courseId: string;
  assignedOn: string;
  progress: number;
  modules: CampusModuleRecord[];
  examAttemptsUsed: ExamAttemptRecord[];
}

export interface CampusStudent {
  id: string;
  username: string;
  email: string;
  phone?: string;
  address?: string;
  country?: string;
  registeredOn: string;
  authorized: boolean;
  courseAtSignup?: string;
  assignedCourses: string[];
  progress: CampusStudentCourseProgress[];
}

const defaultModules = (doneFirst: boolean): CampusModuleRecord[] => [
  {
    title: "Introducción al Curso",
    lessons: [
      { title: "Bienvenida al curso", completed: doneFirst, completedAt: doneFirst ? "11/8, 22:23" : undefined },
      { title: "Objetivos del curso", completed: false },
      { title: "Materiales necesarios", completed: false },
    ],
  },
  {
    title: "Fundamentos",
    lessons: [
      { title: "Conceptos básicos", completed: false },
      { title: "Mejores prácticas", completed: false },
      { title: "Casos de estudio", completed: false },
    ],
  },
  {
    title: "Práctica",
    lessons: [
      { title: "Ejercicio práctico 1", completed: false },
      { title: "Ejercicio práctico 2", completed: false },
      { title: "Proyecto final", completed: false },
    ],
  },
];

export const campusStudents: CampusStudent[] = [
  {
    id: "info",
    username: "info",
    email: "info@mingroup.online",
    registeredOn: "4/8/2026",
    authorized: false,
    assignedCourses: [],
    progress: [],
  },
  {
    id: "siracida1",
    username: "siracida1",
    email: "siracida1@gmail.com",
    phone: "+34614239420",
    address: "Jocs Florals 6 Urb Els Massos de comaruga",
    country: "España",
    registeredOn: "4/8/2026",
    authorized: true,
    courseAtSignup: "Sistemas de Gestión de Calidad ISO 9001",
    assignedCourses: ["auditor-interno-iso-9001", "sistemas-gestion-calidad-iso-9001"],
    progress: [
      {
        courseId: "auditor-interno-iso-9001",
        assignedOn: "11/8/2026",
        progress: 11,
        modules: defaultModules(true),
        examAttemptsUsed: [],
      },
      {
        courseId: "sistemas-gestion-calidad-iso-9001",
        assignedOn: "11/8/2026",
        progress: 0,
        modules: defaultModules(false),
        examAttemptsUsed: [],
      },
    ],
  },
];
