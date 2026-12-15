import { Leaf, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Default to light mode
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
      setShowPopup(true);
    }
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="flex items-center gap-2 px-3 py-2 rounded-full border border-border bg-background hover:bg-secondary transition-colors duration-200"
        aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      >
        {isDark ? (
          <>
            <Sun className="h-4 w-4 text-amber-500" />
            <span className="text-xs font-medium text-foreground hidden sm:inline">Modo claro</span>
          </>
        ) : (
          <>
            <Leaf className="h-4 w-4 text-sustainability-green" />
            <span className="text-xs font-medium text-foreground hidden sm:inline">Modo oscuro</span>
          </>
        )}
      </button>

      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-lg bg-background border-border">
          <button 
            onClick={() => setShowPopup(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Cerrar</span>
          </button>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-sustainability-green" />
              <span className="text-2xl font-bold text-sustainability-green">MG</span>
            </div>
            
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-foreground">
                Comprometidos con la reducción de las emisiones de carbono
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                Diseñamos y desarrollamos nuestro sitio web en modo oscuro, ya que reduce el consumo de energía en un promedio del 35% y prolonga la vida útil de la pantalla de su dispositivo.
              </p>
              <p>
                Sin embargo, el modo claro está disponible para mejorar la accesibilidad, ya que facilita y hace más cómoda la lectura.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
