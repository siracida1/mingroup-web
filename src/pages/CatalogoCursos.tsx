import { useState, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";

// Importar todas las imágenes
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
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroCatalogo from "@/assets/formacion-profesional.png";

// Lista completa de cursos
const courses = [
  {
    id: 1,
    title: "Auditor Interno Sistemas Integrados",
    category: "Calidad y Excelencia",
    duration: "120 horas",
    image: auditorIntegrado,
    url: "/cursos/auditor-interno-integrado",
    description: "Auditorías de sistemas integrados de gestión"
  },
  {
    id: 2,
    title: "Sistemas de Gestión de Calidad ISO 9001",
    category: "Calidad y Excelencia",
    duration: "60 horas",
    image: iso9001Sistema,
    url: "/cursos/sistemas-gestion-calidad-iso-9001",
    description: "Implementación y gestión de sistemas de calidad"
  },
  {
    id: 3,
    title: "Técnico Especialista en Calidad",
    category: "Calidad y Excelencia",
    duration: "80 horas",
    image: tecnicoCalidad,
    url: "/cursos/tecnico-especialista-calidad",
    description: "Especialización técnica en gestión de calidad"
  },
  {
    id: 4,
    title: "Auditor Interno ISO 9001",
    category: "Calidad y Excelencia",
    duration: "40 horas",
    image: auditorIso9001,
    url: "/cursos/auditor-interno-iso-9001",
    description: "Auditorías internas de sistemas de calidad"
  },
  {
    id: 5,
    title: "Sistemas de Gestión Ambiental ISO 14001",
    category: "Sostenibilidad",
    duration: "60 horas",
    image: iso14001,
    url: "/cursos/gestion-ambiental-iso-14001",
    description: "Gestión medioambiental según ISO 14001"
  },
  {
    id: 6,
    title: "Auditor Líder ISO 14001",
    category: "Sostenibilidad",
    duration: "40 horas",
    image: auditorIso14001,
    url: "/cursos/auditor-lider-iso-14001",
    description: "Auditorías de sistemas de gestión ambiental"
  },
  {
    id: 7,
    title: "Sistemas de Gestión de Energía ISO 50001",
    category: "Sostenibilidad",
    duration: "60 horas",
    image: energiaIso50001,
    url: "/cursos/sistemas-gestion-energia-iso-50001",
    description: "Eficiencia energética y gestión de energía"
  },
  {
    id: 8,
    title: "Auditor Interno ISO 50001",
    category: "Sostenibilidad",
    duration: "40 horas",
    image: auditorIso50001,
    url: "/cursos/auditor-interno-iso-50001",
    description: "Auditorías de sistemas de gestión energética"
  },
  {
    id: 9,
    title: "Experto en SST ISO 45001",
    category: "Health Management",
    duration: "100 horas",
    image: expertoSst,
    url: "/cursos/experto-sst-iso-45001",
    description: "Especialización en seguridad y salud en el trabajo"
  },
  {
    id: 10,
    title: "Auditor Interno ISO 45001",
    category: "Health Management",
    duration: "40 horas",
    image: auditorIso45001,
    url: "/cursos/seguridad-salud-iso-45001",
    description: "Auditorías de sistemas de seguridad y salud"
  },
  {
    id: 11,
    title: "Auditor Interno ISO 22000",
    category: "Seguridad Alimentaria",
    duration: "80 horas",
    image: iso22000,
    url: "/cursos/seguridad-alimentaria-iso-22000",
    description: "Auditorías de seguridad alimentaria"
  },
  {
    id: 12,
    title: "Experto en Seguridad Alimentaria ISO 22000",
    category: "Seguridad Alimentaria",
    duration: "100 horas",
    image: iso22000,
    url: "/cursos/experto-seguridad-alimentaria-iso-22000",
    description: "Especialización en gestión de inocuidad alimentaria"
  },
  {
    id: 13,
    title: "Buenas Prácticas de Manufactura (BPM)",
    category: "Seguridad Alimentaria",
    duration: "40 horas",
    image: cursoBpm,
    url: "/cursos/buenas-practicas-manufactura",
    description: "Implementación estratégica con enfoque peligro-riesgo"
  },
  {
    id: 14,
    title: "Auditor Interno ISO 39001",
    category: "Seguridad Alimentaria",
    duration: "40 horas",
    image: auditorIso39001,
    url: "/cursos/auditor-interno-iso-39001",
    description: "Auditorías de seguridad vial"
  },
  {
    id: 15,
    title: "Gestión de Riesgos ISO 31000",
    category: "Riesgos y Cumplimiento",
    duration: "60 horas",
    image: gestionRiesgos,
    url: "/cursos/gestion-riesgos-iso-31000",
    description: "Gestión estratégica de riesgos organizacionales"
  },
  {
    id: 16,
    title: "Experto Anti-Soborno ISO 37001",
    category: "Riesgos y Cumplimiento",
    duration: "80 horas",
    image: expertoAntisoborno,
    url: "/cursos/experto-antisoborno-iso-37001",
    description: "Sistemas anti-soborno y compliance"
  },
  {
    id: 17,
    title: "Auditor Líder ISO 37301",
    category: "Riesgos y Cumplimiento",
    duration: "40 horas",
    image: auditorLiderIso37301,
    url: "/cursos/auditor-lider-iso-37301",
    description: "Auditorías de sistemas de compliance"
  },
  {
    id: 18,
    title: "Sistemas de Gestión Compliance ISO 37301",
    category: "Riesgos y Cumplimiento",
    duration: "60 horas",
    image: complianceIso37301,
    url: "/cursos/sistemas-gestion-compliance-iso-37301",
    description: "Gestión de cumplimiento normativo"
  },
  {
    id: 19,
    title: "Auditor Interno ISO 27001",
    category: "Cybersecurity",
    duration: "40 horas",
    image: iso27001,
    url: "/cursos/auditor-interno-iso-27001",
    description: "Auditorías de seguridad de la información"
  },
  {
    id: 20,
    title: "Experto ISO 27001",
    category: "Cybersecurity",
    duration: "100 horas",
    image: expertoIso27001,
    url: "/cursos/experto-iso-27001",
    description: "Especialización en ciberseguridad"
  },
  {
    id: 21,
    title: "Continuidad de Negocio ISO 22301",
    category: "Gestión Empresarial",
    duration: "60 horas",
    image: continuidadNegocio,
    url: "/cursos/continuidad-negocio-iso-22301",
    description: "Gestión de continuidad y resiliencia"
  },
  {
    id: 22,
    title: "Inteligencia Artificial ISO 42001",
    category: "Gestión Empresarial",
    duration: "60 horas",
    image: iaIso42001,
    url: "/cursos/inteligencia-artificial-iso-42001",
    description: "Gestión de sistemas de IA"
  },
  {
    id: 23,
    title: "Data Protection Officer",
    category: "Cybersecurity",
    duration: "80 horas",
    image: dataProtection,
    url: "/cursos/data-protection-officer",
    description: "Delegado de protección de datos"
  }
];

const categories = [
  "Todas las categorías",
  "Calidad y Excelencia",
  "Sostenibilidad",
  "Health Management",
  "Seguridad Alimentaria",
  "Riesgos y Cumplimiento",
  "Cybersecurity",
  "Gestión Empresarial"
];

const CatalogoCursos = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas las categorías");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "Todas las categorías" || 
                             course.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroCatalogo} />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Catálogo de Cursos</h1>
              <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
                Explora nuestra oferta completa de formación en sistemas de gestión
              </p>
            </div>
            <Link to="/campus-login">
              <Button variant="outline" size="sm" className="gap-2 rounded-full">
                <LogIn className="h-4 w-4" />
                Iniciar Sesión
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Filtros y Búsqueda */}
      <section className="py-8 bg-[#f5f5f7] dark:bg-[#1d1d1f] border-b border-black/5 dark:border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Búsqueda */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6e6e73] dark:text-[#a1a1a6] w-4 h-4" />
              <Input
                type="text"
                placeholder="Buscar cursos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>

            {/* Filtro por Categoría */}
            <div className="w-full md:w-80 flex items-center gap-2">
              <Filter className="text-[#6e6e73] dark:text-[#a1a1a6] w-4 h-4" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent className="bg-background z-50">
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Resultados */}
          <div className="mt-4">
            <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
              Mostrando {filteredCourses.length} de {courses.length} cursos
            </p>
          </div>
        </div>
      </section>

      {/* Grid de Cursos */}
      <section className="py-24 md:py-32 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                No se encontraron cursos con los criterios seleccionados
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("Todas las categorías");
                }}
              >
                Limpiar filtros
              </Button>
            </div>
          ) : (
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.05}>
              {filteredCourses.map((course) => (
                <StaggerItem key={course.id}>
                  <Tilt3D max={8} className="h-full">
                    <Link
                      to={course.url}
                      className="group h-full block bg-card border border-black/5 dark:border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="aspect-video bg-gradient-subtle overflow-hidden relative">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 right-3">
                          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                            {course.duration}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="mb-2">
                          <Badge variant="outline" className="text-xs">
                            {course.category}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-semibold tracking-tight mb-2 text-foreground group-hover:text-[#0071e3] transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] line-clamp-2">
                          {course.description}
                        </p>
                      </div>
                    </Link>
                  </Tilt3D>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default CatalogoCursos;
