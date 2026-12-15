import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  campusCourses as initialCourses,
  campusStudents as initialStudents,
  type CampusCourse,
  type CampusStudent,
} from "@/data/campusMockData";

const STORAGE_KEY = "mingroup-campus-state-v2";

interface CampusState {
  courses: CampusCourse[];
  students: CampusStudent[];
}

interface CampusContextValue extends CampusState {
  addCourse: (course: CampusCourse) => void;
  updateCourse: (id: string, patch: Partial<CampusCourse>) => void;
  deleteCourse: (id: string) => void;
  toggleStudentAuthorized: (studentId: string) => void;
  toggleStudentCourseAccess: (studentId: string, courseId: string) => void;
  submitExamAttempt: (studentId: string, courseId: string, score: number, passed: boolean) => void;
  resetToDefaults: () => void;
}

const CampusContext = createContext<CampusContextValue | null>(null);

const loadState = (): CampusState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as CampusState;
  } catch {
    // ignore corrupt storage
  }
  return { courses: initialCourses, students: initialStudents };
};

export const CampusProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<CampusState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addCourse = (course: CampusCourse) => {
    setState((prev) => ({ ...prev, courses: [course, ...prev.courses] }));
  };

  const updateCourse = (id: string, patch: Partial<CampusCourse>) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const deleteCourse = (id: string) => {
    setState((prev) => ({ ...prev, courses: prev.courses.filter((c) => c.id !== id) }));
  };

  const toggleStudentAuthorized = (studentId: string) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) => (s.id === studentId ? { ...s, authorized: !s.authorized } : s)),
    }));
  };

  const toggleStudentCourseAccess = (studentId: string, courseId: string) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) => {
        if (s.id !== studentId) return s;
        const has = s.assignedCourses.includes(courseId);
        return {
          ...s,
          assignedCourses: has ? s.assignedCourses.filter((c) => c !== courseId) : [...s.assignedCourses, courseId],
          progress: has
            ? s.progress.filter((p) => p.courseId !== courseId)
            : [
                ...s.progress,
                {
                  courseId,
                  assignedOn: new Date().toLocaleDateString("es-ES"),
                  progress: 0,
                  modules: [],
                  examAttemptsUsed: [],
                },
              ],
        };
      }),
    }));
  };

  const submitExamAttempt = (studentId: string, courseId: string, score: number, passed: boolean) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          progress: s.progress.map((p) =>
            p.courseId === courseId
              ? {
                  ...p,
                  examAttemptsUsed: [
                    ...p.examAttemptsUsed,
                    { score, passed, takenAt: new Date().toLocaleString("es-ES") },
                  ],
                }
              : p,
          ),
        };
      }),
    }));
  };

  const resetToDefaults = () => {
    setState({ courses: initialCourses, students: initialStudents });
  };

  return (
    <CampusContext.Provider
      value={{
        ...state,
        addCourse,
        updateCourse,
        deleteCourse,
        toggleStudentAuthorized,
        toggleStudentCourseAccess,
        submitExamAttempt,
        resetToDefaults,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
};

export const useCampus = () => {
  const ctx = useContext(CampusContext);
  if (!ctx) throw new Error("useCampus must be used within CampusProvider");
  return ctx;
};
