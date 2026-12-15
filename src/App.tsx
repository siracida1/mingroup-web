import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Navigate } from "react-router-dom";
import RedOficinas from "./pages/RedOficinas";
import RedMGConsultores from "./pages/RedMGConsultores";
import FranquiciasExpansion from "./pages/FranquiciasExpansion";
import ISO9001 from "./pages/consultoria/ISO9001";
import ISO17025 from "./pages/consultoria/ISO17025";
import ContinuidadNegocio from "./pages/consultoria/ContinuidadNegocio";
import ISO14001 from "./pages/consultoria/ISO14001";
import ISO45001 from "./pages/consultoria/ISO45001";
import ISO22000 from "./pages/consultoria/ISO22000";
import FSSC22000 from "./pages/consultoria/FSSC22000";
import ISO27001 from "./pages/consultoria/ISO27001";
import Ciberseguridad from "./pages/consultoria/Ciberseguridad";
import ISO20000 from "./pages/consultoria/ISO20000";
import ISO13485 from "./pages/consultoria/ISO13485";
import ISO21001 from "./pages/consultoria/ISO21001";
import ISO26000 from "./pages/consultoria/ISO26000";
import ISO14064 from "./pages/consultoria/ISO14064";
import HACCP from "./pages/consultoria/HACCP";
import RGPD from "./pages/consultoria/RGPD";
import ENS from "./pages/consultoria/ENS";
import ISO50001 from "./pages/consultoria/ISO50001";
import ISO31000 from "./pages/consultoria/ISO31000";
import ISO37001 from "./pages/consultoria/ISO37001";
import ISO37301 from "./pages/consultoria/ISO37301";
import ISO28000 from "./pages/consultoria/ISO28000";
import ISO39001 from "./pages/consultoria/ISO39001";
import BPM from "./pages/consultoria/BPM";
import NOM251 from "./pages/consultoria/NOM251";
import ISO27701 from "./pages/consultoria/ISO27701";
import ISO22301 from "./pages/consultoria/ISO22301";
import ISO42001 from "./pages/consultoria/ISO42001";
import FormacionVirtual from "./pages/formacion/FormacionVirtual";
import CalidadExcelencia from "./pages/formacion/CalidadExcelencia";
import Sostenibilidad from "./pages/formacion/Sostenibilidad";
import HealthManagement from "./pages/formacion/HealthManagement";
import SeguridadAlimentaria from "./pages/formacion/SeguridadAlimentaria";
import RiesgosCumplimiento from "./pages/formacion/RiesgosCumplimiento";
import GestionEmpresarial from "./pages/formacion/GestionEmpresarial";
import Auditorias from "./pages/formacion/Auditorias";
import VentasAtencion from "./pages/formacion/VentasAtencion";
import Marketing from "./pages/formacion/Marketing";
import Cybersecurity from "./pages/formacion/Cybersecurity";
import Inscripcion from "./pages/Inscripcion";
import AutomatizacionDigital from "./pages/AutomatizacionDigital";
import DesarrolloSoftware from "./pages/DesarrolloSoftware";
import LivelumSoftwareISO from "./pages/LivelumSoftwareISO";
import AuditorInternoIntegrado from "./pages/cursos/AuditorInternoIntegrado";
import SistemasGestionCalidad from "./pages/cursos/SistemasGestionCalidad";
import TecnicoEspecialistaCalidad from "./pages/cursos/TecnicoEspecialistaCalidad";
import AuditorInternoISO9001 from "./pages/cursos/AuditorInternoISO9001";
import GestionAmbientalISO14001 from "./pages/cursos/GestionAmbientalISO14001";
import AuditorLiderISO14001 from "./pages/cursos/AuditorLiderISO14001";
import SistemasGestionEnergiaISO50001 from "./pages/cursos/SistemasGestionEnergiaISO50001";
import AuditorInternoISO50001 from "./pages/cursos/AuditorInternoISO50001";
import ExpertoSSTISO45001 from "./pages/cursos/ExpertoSSTISO45001";
import SeguridadSaludISO45001 from "./pages/cursos/SeguridadSaludISO45001";
import SeguridadAlimentariaISO22000 from "./pages/cursos/SeguridadAlimentariaISO22000";
import ExpertoSeguridadAlimentariaISO22000 from "./pages/cursos/ExpertoSeguridadAlimentariaISO22000";
import AuditorInternoISO39001 from "./pages/cursos/AuditorInternoISO39001";
import GestionRiesgosISO31000 from "./pages/cursos/GestionRiesgosISO31000";
import ExpertoAntisobornoISO37001 from "./pages/cursos/ExpertoAntisobornoISO37001";
import AuditorLiderISO37301 from "./pages/cursos/AuditorLiderISO37301";
import SistemasGestionComplianceISO37301 from "./pages/cursos/SistemasGestionComplianceISO37301";
import AuditorInternoISO27001 from "./pages/cursos/AuditorInternoISO27001";
import ExpertoISO27001 from "./pages/cursos/ExpertoISO27001";
import ContinuidadNegocioISO22301 from "./pages/cursos/ContinuidadNegocioISO22301";
import InteligenciaArtificialISO42001 from "./pages/cursos/InteligenciaArtificialISO42001";
import DataProtectionOfficer from "./pages/cursos/DataProtectionOfficer";
import BuenasPracticasManufactura from "./pages/cursos/BuenasPracticasManufactura";
import CatalogoCursos from "./pages/CatalogoCursos";
import CampusLogin from "./pages/CampusLogin";
import CampusDashboard from "./pages/CampusDashboard";
import CampusVirtual from "./pages/CampusVirtual";
import CampusPerfil from "./pages/CampusPerfil";
import CoursePlayer from "./pages/CoursePlayer";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminStudents from "./pages/AdminStudents";
import AdminStudentDetail from "./pages/AdminStudentDetail";
import AdminCourseEditor from "./pages/AdminCourseEditor";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { CampusProvider } from "./contexts/CampusContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <CampusProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/red-oficinas" element={<RedOficinas />} />
            <Route path="/red-mg-consultores" element={<RedMGConsultores />} />
            <Route path="/franquicias-expansion" element={<FranquiciasExpansion />} />
            
            <Route path="/consultoria/iso-9001" element={<ISO9001 />} />
            <Route path="/consultoria/iso-17025" element={<ISO17025 />} />
            <Route path="/consultoria/continuidad-negocio" element={<ContinuidadNegocio />} />
            <Route path="/consultoria/iso-14001" element={<ISO14001 />} />
            <Route path="/consultoria/iso-45001" element={<ISO45001 />} />
            <Route path="/consultoria/iso-22000" element={<ISO22000 />} />
            <Route path="/consultoria/fssc-22000" element={<FSSC22000 />} />
            <Route path="/consultoria/iso-27001" element={<ISO27001 />} />
            <Route path="/consultoria/ciberseguridad" element={<Ciberseguridad />} />
            <Route path="/consultoria/iso-20000-1" element={<ISO20000 />} />
            <Route path="/consultoria/iso-13485" element={<ISO13485 />} />
            <Route path="/consultoria/iso-21001" element={<ISO21001 />} />
            <Route path="/consultoria/iso-26000" element={<ISO26000 />} />
            <Route path="/consultoria/iso-14064" element={<ISO14064 />} />
            <Route path="/consultoria/haccp" element={<HACCP />} />
            <Route path="/consultoria/rgpd-proteccion-datos" element={<RGPD />} />
            <Route path="/consultoria/ens" element={<ENS />} />
            <Route path="/consultoria/iso-50001" element={<ISO50001 />} />
            <Route path="/consultoria/iso-31000" element={<ISO31000 />} />
            <Route path="/consultoria/iso-37001" element={<ISO37001 />} />
            <Route path="/consultoria/iso-37301" element={<ISO37301 />} />
            <Route path="/consultoria/iso-28000" element={<ISO28000 />} />
            <Route path="/consultoria/iso-39001" element={<ISO39001 />} />
            <Route path="/consultoria/bpm" element={<BPM />} />
            <Route path="/consultoria/nom-251" element={<NOM251 />} />
            <Route path="/consultoria/iso-27701" element={<ISO27701 />} />
            <Route path="/consultoria/iso-22301" element={<ISO22301 />} />
            <Route path="/consultoria/iso-42001" element={<ISO42001 />} />
            <Route path="/formacion/formacion-virtual" element={<FormacionVirtual />} />
            <Route path="/formacion/calidad-excelencia" element={<CalidadExcelencia />} />
            <Route path="/formacion/sostenibilidad" element={<Sostenibilidad />} />
            <Route path="/formacion/health-management" element={<HealthManagement />} />
            <Route path="/formacion/seguridad-alimentaria" element={<SeguridadAlimentaria />} />
            <Route path="/formacion/riesgos-cumplimiento" element={<RiesgosCumplimiento />} />
            <Route path="/formacion/gestion-empresarial" element={<GestionEmpresarial />} />
            <Route path="/formacion/auditorias" element={<Auditorias />} />
            <Route path="/formacion/ventas-atencion" element={<VentasAtencion />} />
            <Route path="/formacion/marketing" element={<Marketing />} />
            <Route path="/formacion/cybersecurity" element={<Cybersecurity />} />
            <Route path="/inscripcion" element={<Inscripcion />} />
            <Route path="/automatizacion-digital" element={<AutomatizacionDigital />} />
            <Route path="/desarrollo-software" element={<DesarrolloSoftware />} />
            <Route path="/livelum-software-iso" element={<LivelumSoftwareISO />} />
            
            {/* Rutas de Cursos */}
            <Route path="/cursos/auditor-interno-integrado" element={<AuditorInternoIntegrado />} />
            <Route path="/cursos/sistemas-gestion-calidad" element={<Navigate to="/cursos/sistemas-gestion-calidad-iso-9001" replace />} />
            <Route path="/cursos/sistemas-gestion-calidad-iso-9001" element={<SistemasGestionCalidad />} />
            <Route path="/cursos/tecnico-especialista-calidad" element={<TecnicoEspecialistaCalidad />} />
            <Route path="/cursos/auditor-interno-iso-9001" element={<AuditorInternoISO9001 />} />
            <Route path="/cursos/gestion-ambiental-iso-14001" element={<GestionAmbientalISO14001 />} />
            <Route path="/cursos/auditor-lider-iso-14001" element={<AuditorLiderISO14001 />} />
            <Route path="/cursos/sistemas-gestion-energia-iso-50001" element={<SistemasGestionEnergiaISO50001 />} />
            <Route path="/cursos/auditor-interno-iso-50001" element={<AuditorInternoISO50001 />} />
            <Route path="/cursos/experto-sst-iso-45001" element={<ExpertoSSTISO45001 />} />
            <Route path="/cursos/seguridad-salud-iso-45001" element={<SeguridadSaludISO45001 />} />
            <Route path="/cursos/seguridad-alimentaria-iso-22000" element={<SeguridadAlimentariaISO22000 />} />
            <Route path="/cursos/experto-seguridad-alimentaria-iso-22000" element={<ExpertoSeguridadAlimentariaISO22000 />} />
            <Route path="/cursos/buenas-practicas-manufactura" element={<BuenasPracticasManufactura />} />
            <Route path="/cursos/auditor-interno-iso-39001" element={<AuditorInternoISO39001 />} />
            <Route path="/cursos/gestion-riesgos-iso-31000" element={<GestionRiesgosISO31000 />} />
            <Route path="/cursos/experto-antisoborno-iso-37001" element={<ExpertoAntisobornoISO37001 />} />
            <Route path="/cursos/auditor-lider-iso-37301" element={<AuditorLiderISO37301 />} />
            <Route path="/cursos/sistemas-gestion-compliance-iso-37301" element={<SistemasGestionComplianceISO37301 />} />
            <Route path="/cursos/auditor-interno-iso-27001" element={<AuditorInternoISO27001 />} />
            <Route path="/cursos/experto-iso-27001" element={<ExpertoISO27001 />} />
            <Route path="/cursos/continuidad-negocio-iso-22301" element={<ContinuidadNegocioISO22301 />} />
            <Route path="/cursos/inteligencia-artificial-iso-42001" element={<InteligenciaArtificialISO42001 />} />
            <Route path="/cursos/data-protection-officer" element={<DataProtectionOfficer />} />
            <Route path="/catalogo-cursos" element={<CatalogoCursos />} />
          <Route path="/campus-login" element={<CampusLogin />} />
          <Route path="/campus-dashboard" element={<CampusDashboard />} />
          <Route path="/campus-virtual" element={<CampusVirtual />} />
          <Route path="/campus-perfil" element={<CampusPerfil />} />
          <Route path="/academy-login" element={<AdminLogin />} />
          <Route path="/academy" element={<AdminDashboard />} />
          <Route path="/academy/dashboard" element={<AdminAnalytics />} />
          <Route path="/academy/alumnos" element={<AdminStudents />} />
          <Route path="/academy/alumnos/:studentId" element={<AdminStudentDetail />} />
          <Route path="/academy/cursos/:courseId" element={<AdminCourseEditor />} />
          <Route path="/course-player/:courseId" element={<CoursePlayer />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <WhatsAppButton />
        </BrowserRouter>
      </TooltipProvider>
      </CampusProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
