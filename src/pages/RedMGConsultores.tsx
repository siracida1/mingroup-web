import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import {
  TrendingUp,
  Globe2,
  Award,
  Target,
  ShieldCheck,
  Cpu,
  GraduationCap,
  Megaphone,
  Home,
  Rocket,
  Building2,
  Crown,
  ArrowRight,
} from "lucide-react";
import heroVideo from "@/assets/director-asociado/hero-background-5.mp4";
import redOficinasMap from "@/assets/red-oficinas.png";
import consultorsAcademyLogo from "@/assets/director-asociado/consultors-academy-logo-header.png";
import persona1 from "@/assets/director-asociado/persona-1.png";
import persona2 from "@/assets/director-asociado/persona-2.png";
import persona3 from "@/assets/director-asociado/persona-3.png";
import persona4 from "@/assets/director-asociado/persona-4.png";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { Reveal3D, StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";

const community = [
  { photo: persona2, role: "Consultor Asociado", pillar: "Implementación ISO" },
  { photo: persona4, role: "Directora de Agencia Regional", pillar: "Software CRM + IA" },
  { photo: persona3, role: "Director Nacional", pillar: "Marketing Estratégico B2B" },
  { photo: persona1, role: "Consultor recién certificado", pillar: "Formación Consultors Academy" },
];

const kpis = [
  { icon: TrendingUp, value: "+10%", label: "Crecimiento Anual", sub: "Un sector blindado ante las crisis que demanda especialistas." },
  { icon: Globe2, value: "+10", label: "Países", sub: "Cobertura internacional de la red MG." },
  { icon: Award, value: "+17", label: "Años", sub: "Experiencia validando un modelo de negocio rentable." },
  { icon: Target, value: "90%", label: "del Mercado", sub: "Empresas que necesitan implementar ISO, CRM/IA y estrategias B2B." },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Implementación de Normas ISO",
    need: "Las empresas necesitan certificarse para operar y exportar.",
    role: "Auditar, asesorar e implementar sistemas de gestión (Calidad, Medio Ambiente, etc.).",
    income: "Contratos anuales de consultoría de alto ticket.",
  },
  {
    icon: Cpu,
    title: "Desarrollo de Software (CRM + IA)",
    need: "La automatización y la inteligencia artificial ya no son opcionales.",
    role: "Diagnosticar procesos y vender la implementación de software a medida.",
    income: "Venta de licencias, implementación y soporte continuo.",
  },
  {
    icon: GraduationCap,
    title: "E-Learning Corporativo de Normas",
    need: "Formación interna obligatoria para empleados.",
    role: "Desplegar plataformas de formación escalables para tus clientes.",
    income: "Modelo de suscripción por usuario/empleado.",
  },
  {
    icon: Megaphone,
    title: "Marketing Estratégico B2B",
    need: "Las empresas necesitan vender más a otras empresas.",
    role: "Diseñar la estrategia de captación y posicionamiento de tus clientes.",
    income: "Consultoría estratégica mensual de alto valor.",
  },
];

const growthSteps = [
  { icon: Home, title: "Inicio (Home Office)", desc: "Gestiona tu cartera desde donde quieras. Sin costes fijos de oficina." },
  { icon: Rocket, title: "Especialista", desc: "Aumenta tu ticket promedio ofreciendo implementación de ISO y Software." },
  { icon: Building2, title: "Agencia Oficial", desc: "Abre tu despacho, contrata comerciales y construye tu propio equipo local." },
  { icon: Crown, title: "Director Nacional / Internacional", desc: "Abre Agencias Subsidiarias en otros territorios y genera regalías de tu propia red." },
];

const faqs = [
  {
    q: "¿Necesito una gran oficina y empleados?",
    a: "No. El modelo RED MG está diseñado para la era digital. Puedes operar como Agencia (desde casa) o Agencia Oficial (con local), tú eliges. La gestión con clientes locales se realiza vía email, teléfono y reuniones trimestrales. Con clientes internacionales, todo es por videoconferencia. La central de MG se encarga del desarrollo técnico pesado (programación, diseño, plataformas). Tú te encargas de la estrategia y la relación con el cliente.",
  },
  {
    q: "¿Qué hace exactamente RED MG por mí?",
    a: "Te damos acompañamiento administrativo en la gestión de compras y ventas, formación comercial para dominar el proceso de venta consultiva, y ayuda directa en la prospección y el cierre de negocios con tus primeros clientes.",
  },
];

const paises = [
  { value: "espana", label: "España" },
  { value: "mexico", label: "México" },
  { value: "argentina", label: "Argentina" },
  { value: "colombia", label: "Colombia" },
  { value: "chile", label: "Chile" },
  { value: "peru", label: "Perú" },
  { value: "venezuela", label: "Venezuela" },
  { value: "ecuador", label: "Ecuador" },
  { value: "bolivia", label: "Bolivia" },
  { value: "paraguay", label: "Paraguay" },
  { value: "uruguay", label: "Uruguay" },
  { value: "costarica", label: "Costa Rica" },
  { value: "panama", label: "Panamá" },
];

const emptyForm = {
  nombre: "",
  apellidos: "",
  email: "",
  telefono: "",
  pais: "",
  provincia: "",
  localidad: "",
  linkedin: "",
  camino: "inversion",
  motivacion: "",
  comunicaciones: false,
  privacidad: false,
};

const fmtUSD = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

interface CalcSliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}

const CalcSlider = ({ label, value, onChange, min, max, step, format }: CalcSliderProps) => (
  <div>
    <div className="flex items-center justify-between mb-2 gap-4">
      <span className="text-sm text-white/70">{label}</span>
      <span className="text-sm font-semibold text-white shrink-0">{format(value)}</span>
    </div>
    <Slider value={[value]} onValueChange={([v]) => onChange(v)} min={min} max={max} step={step} />
  </div>
);

const RedMGConsultores = () => {
  const { toast } = useToast();
  const location = useLocation();
  const [form, setForm] = useState(emptyForm);
  const [isLoading, setIsLoading] = useState(false);

  // Calculadora de ingresos — valores de referencia del mercado sudamericano
  const [isoContratos, setIsoContratos] = useState(8);
  const [isoTicket, setIsoTicket] = useState(5000);
  const [softwareClientes, setSoftwareClientes] = useState(6);
  const [softwareImplementacion, setSoftwareImplementacion] = useState(3000);
  const [softwareMensual, setSoftwareMensual] = useState(400);
  const [elearningClientes, setElearningClientes] = useState(6);
  const [elearningEmpleados, setElearningEmpleados] = useState(60);
  const [elearningPrecioAnual, setElearningPrecioAnual] = useState(90);
  const [marketingClientes, setMarketingClientes] = useState(4);
  const [marketingMensual, setMarketingMensual] = useState(2000);
  const [comisionPct, setComisionPct] = useState(15);

  const isoTotal = isoContratos * isoTicket;
  const softwareTotal = softwareClientes * softwareImplementacion + softwareClientes * softwareMensual * 12;
  const elearningTotal = elearningClientes * elearningEmpleados * elearningPrecioAnual;
  const marketingTotal = marketingClientes * marketingMensual * 12;
  const subtotalAnual = isoTotal + softwareTotal + elearningTotal + marketingTotal;
  const comisionRed = subtotalAnual * (comisionPct / 100);
  const totalAnual = subtotalAnual + comisionRed;

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
    }
  }, [location.hash]);

  const scrollToChoice = () => {
    document.getElementById("elige-camino")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToForm = () => {
    document.getElementById("solicitar-info")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre || !form.apellidos || !form.email || !form.telefono || !form.pais || !form.provincia || !form.localidad) {
      toast({ title: "Faltan datos", description: "Completa todos los campos obligatorios (*) para continuar.", variant: "destructive" });
      return;
    }
    if (!form.privacidad) {
      toast({ title: "Falta tu consentimiento", description: "Debes aceptar la política de privacidad para enviar la candidatura.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/xdenpyoa", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Nombre: form.nombre,
          Apellidos: form.apellidos,
          Email: form.email,
          Teléfono: form.telefono,
          País: paises.find((p) => p.value === form.pais)?.label ?? form.pais,
          Provincia: form.provincia,
          Localidad: form.localidad,
          LinkedIn: form.linkedin,
          "Camino de interés": form.camino === "inversion" ? "Inversión Directa (Franquicia)" : "Master en Ventas B2B",
          Motivación: form.motivacion,
          "Acepta comunicaciones": form.comunicaciones ? "Sí" : "No",
        }),
      });
      if (response.ok) {
        toast({ title: "Candidatura enviada", description: "Un asesor de RED MG se pondrá en contacto contigo a la brevedad." });
        setForm(emptyForm);
      } else {
        toast({ title: "No se pudo enviar", description: "Hubo un problema al enviar tu candidatura. Intenta nuevamente.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Error de conexión", description: "Revisa tu conexión a internet e intenta nuevamente.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEOHead
        title="Conviértete en Consultor B2B de Alto Nivel | Red Internacional MG"
        description="Únete a la élite de la consultoría estratégica. Dos caminos, un mismo destino: tu libertad financiera y profesional."
        canonical="/red-mg-consultores"
      />
      <Navigation />

      <main className="flex-1">
        {/* SECCIÓN 1: HERO */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-black">
          <ParallaxLayer className="absolute inset-0" speed={0.25}>
            <video
              className="w-full h-full object-cover opacity-50"
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
            />
            <div
              className="absolute inset-0 opacity-10 mix-blend-luminosity"
              style={{ backgroundImage: `url(${redOficinasMap})`, backgroundSize: "cover", backgroundPosition: "center" }}
            />
          </ParallaxLayer>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40 pointer-events-none" />
          <div className="container mx-auto px-4 relative z-10 py-24">
            <StaggerGroup className="max-w-3xl mx-auto text-center" stagger={0.12}>
              <StaggerItem>
                <p className="text-sm md:text-base font-semibold tracking-[0.2em] uppercase text-amber-400 mb-5">
                  Red Internacional MG Consultores
                </p>
              </StaggerItem>
              <StaggerItem>
                <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6">
                  Transforma tu Experiencia en una Consultora Rentable con Proyección Global.
                </h1>
              </StaggerItem>
              <StaggerItem>
                <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto mb-10">
                  El mercado B2B está demandando expertos que guíen a las empresas en su transformación digital,
                  normativa y estratégica. No se trata de vender servicios, se trata de liderar el cambio. Con{" "}
                  <strong className="text-white">RED MG</strong>, no empiezas de cero: te unes a una red internacional
                  con metodología probada y un portafolio de alto impacto.
                </p>
              </StaggerItem>
              <StaggerItem>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={scrollToChoice}
                    className="w-full sm:w-auto rounded-full bg-amber-500 hover:bg-amber-600 text-white font-semibold text-base px-8 py-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Quiero ser Director Asociado
                  </button>
                  <button
                    onClick={scrollToChoice}
                    className="w-full sm:w-auto rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base px-8 py-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Quiero Formarme como Consultor
                  </button>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* Video Red de Oficinas */}
        <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="relative w-full rounded-[28px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/0lQ922XLhL8?controls=1&modestbranding=1&rel=0"
                  title="Red de Oficinas Mingroup"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: OPORTUNIDAD DE MERCADO */}
        <section className="py-24 md:py-32 bg-white dark:bg-black">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-5">
                Por Qué la Consultoría B2B es la Profesión del Futuro
              </h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                Mientras otros sectores se estancan, el nuestro crece a ritmo de dos dígitos. Las empresas ya no
                necesitan "proveedores", necesitan socios estratégicos que implementen tecnología, estándares de
                calidad y estrategias comerciales de precisión.
              </p>
            </div>
            <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.08}>
              {kpis.map((kpi) => (
                <StaggerItem key={kpi.label}>
                  <Tilt3D max={10} className="h-full">
                    <div className="h-full rounded-3xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#0071e3] flex items-center justify-center mx-auto mb-5">
                        <kpi.icon className="w-7 h-7 text-white" />
                      </div>
                      <p className="text-3xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-1">{kpi.value}</p>
                      <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-2">{kpi.label}</p>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{kpi.sub}</p>
                    </div>
                  </Tilt3D>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* SECCIÓN 3: MODELO DE NEGOCIO */}
        <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-5">
                Un Portafolio de Alto Ticket, No Servicios de Bajo Costo
              </h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                Olvídate de la publicidad masiva y los microservicios. En RED MG ofrecemos soluciones corporativas
                de alto valor que generan contratos recurrentes y márgenes significativos.
              </p>
            </div>

            <StaggerGroup className="grid md:grid-cols-2 gap-6 mb-16" stagger={0.1}>
              {pillars.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <Tilt3D max={6} className="h-full">
                    <div className="h-full rounded-3xl bg-white dark:bg-black border border-black/5 dark:border-white/10 shadow-[0_2px_24px_-6px_rgba(0,0,0,0.08)] p-8">
                      <div className="w-14 h-14 rounded-2xl bg-[#0071e3] flex items-center justify-center mb-5">
                        <pillar.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-4">{pillar.title}</h3>
                      <div className="space-y-2.5 text-sm">
                        <p className="text-[#6e6e73] dark:text-[#a1a1a6]"><span className="font-semibold text-[#1d1d1f] dark:text-white">La necesidad: </span>{pillar.need}</p>
                        <p className="text-[#6e6e73] dark:text-[#a1a1a6]"><span className="font-semibold text-[#1d1d1f] dark:text-white">Tu rol: </span>{pillar.role}</p>
                        <p className="text-[#6e6e73] dark:text-[#a1a1a6]"><span className="font-semibold text-[#0071e3]">Ingreso: </span>{pillar.income}</p>
                      </div>
                    </div>
                  </Tilt3D>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Calculadora de ingresos */}
            <div className="rounded-[28px] bg-[#1d1d1f] p-8 md:p-10 max-w-5xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 mb-2 text-center">
                Calculadora en base a valores de mercado de América del Sur
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white text-center mb-2">
                Calcula tu Ingreso Anual como Director Asociado
              </h3>
              <p className="text-sm text-white/50 text-center max-w-2xl mx-auto mb-10">
                Ajusta los controles según tu ritmo de captación de clientes. Los valores por defecto reflejan
                honorarios promedio de consultoría ISO, implementación de software CRM, licencias de e-learning
                corporativo y retainers de marketing B2B vigentes en Argentina, Colombia, Perú y Chile.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-10">
                {/* ISO */}
                <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#0071e3] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-base font-semibold text-white">Implementación de Normas ISO</h4>
                  </div>
                  <div className="space-y-5">
                    <CalcSlider label="Contratos cerrados por año" value={isoContratos} onChange={setIsoContratos} min={1} max={24} step={1} format={(v) => `${v}`} />
                    <CalcSlider label="Ticket promedio por contrato" value={isoTicket} onChange={setIsoTicket} min={2000} max={10000} step={500} format={fmtUSD} />
                  </div>
                  <p className="text-right text-sm font-semibold text-amber-400 mt-4">{fmtUSD(isoTotal)} / año</p>
                </div>

                {/* Software */}
                <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#0071e3] flex items-center justify-center shrink-0">
                      <Cpu className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-base font-semibold text-white">Desarrollo de Software (CRM + IA)</h4>
                  </div>
                  <div className="space-y-5">
                    <CalcSlider label="Clientes activos" value={softwareClientes} onChange={setSoftwareClientes} min={1} max={20} step={1} format={(v) => `${v}`} />
                    <CalcSlider label="Implementación promedio" value={softwareImplementacion} onChange={setSoftwareImplementacion} min={1000} max={5000} step={250} format={fmtUSD} />
                    <CalcSlider label="Cuota mensual recurrente / cliente" value={softwareMensual} onChange={setSoftwareMensual} min={200} max={800} step={50} format={fmtUSD} />
                  </div>
                  <p className="text-right text-sm font-semibold text-amber-400 mt-4">{fmtUSD(softwareTotal)} / año</p>
                </div>

                {/* E-learning */}
                <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#0071e3] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-base font-semibold text-white">E-Learning Corporativo</h4>
                  </div>
                  <div className="space-y-5">
                    <CalcSlider label="Clientes corporativos" value={elearningClientes} onChange={setElearningClientes} min={1} max={20} step={1} format={(v) => `${v}`} />
                    <CalcSlider label="Empleados promedio por cliente" value={elearningEmpleados} onChange={setElearningEmpleados} min={10} max={300} step={10} format={(v) => `${v}`} />
                    <CalcSlider label="Precio anual por empleado" value={elearningPrecioAnual} onChange={setElearningPrecioAnual} min={60} max={120} step={5} format={fmtUSD} />
                  </div>
                  <p className="text-right text-sm font-semibold text-amber-400 mt-4">{fmtUSD(elearningTotal)} / año</p>
                </div>

                {/* Marketing */}
                <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#0071e3] flex items-center justify-center shrink-0">
                      <Megaphone className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-base font-semibold text-white">Marketing Estratégico B2B</h4>
                  </div>
                  <div className="space-y-5">
                    <CalcSlider label="Clientes en retainer mensual" value={marketingClientes} onChange={setMarketingClientes} min={1} max={15} step={1} format={(v) => `${v}`} />
                    <CalcSlider label="Honorario mensual promedio" value={marketingMensual} onChange={setMarketingMensual} min={800} max={4000} step={100} format={fmtUSD} />
                  </div>
                  <p className="text-right text-sm font-semibold text-amber-400 mt-4">{fmtUSD(marketingTotal)} / año</p>
                </div>
              </div>

              <div className="rounded-3xl bg-white/5 border border-white/10 p-6 mb-8">
                <CalcSlider
                  label="Comisiones de Red y Up-selling (% sobre facturación)"
                  value={comisionPct}
                  onChange={setComisionPct}
                  min={10}
                  max={25}
                  step={1}
                  format={(v) => `${v}%`}
                />
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">Subtotal facturación de los 4 pilares</span>
                  <span className="text-sm font-semibold text-white shrink-0">{fmtUSD(subtotalAnual)}</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">Comisiones de Red y Up-selling ({comisionPct}%)</span>
                  <span className="text-sm font-semibold text-white shrink-0">{fmtUSD(comisionRed)}</span>
                </div>
              </div>

              <div className="text-center rounded-2xl bg-amber-500/10 border border-amber-500/30 py-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-400 mb-1">
                  Estimado de Ingreso Anual — Director Asociado RED MG
                </p>
                <p className="text-3xl md:text-4xl font-semibold tracking-tight text-white">{fmtUSD(totalAnual)}</p>
              </div>
              <p className="text-xs text-white/30 text-center mt-4">
                Estimación orientativa a partir de rangos de mercado para consultoría ISO, implementación de CRM,
                plataformas de e-learning corporativo y consultoría de marketing B2B en América del Sur. No
                constituye una proyección garantizada de ingresos.
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 4: TU FUTURO EN LA RED */}
        <section className="py-24 md:py-32 bg-white dark:bg-black">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-5">
                No Solo Un Trabajo: Un Plan de Carrera Empresarial
              </h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                Tu Agencia RED MG puede crecer al nivel que tú te propongas. No tienes techo. Tienes un ecosistema.
              </p>
            </div>

            <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16" stagger={0.08}>
              {growthSteps.map((step, i) => (
                <StaggerItem key={step.title}>
                  <Tilt3D max={10} className="h-full">
                    <div className="relative h-full rounded-3xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6">
                      <span className="absolute top-4 right-5 text-3xl font-semibold tracking-tight text-black/[0.06] dark:text-white/10">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-[#0071e3] flex items-center justify-center mb-4">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-base font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{step.desc}</p>
                    </div>
                  </Tilt3D>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div className="max-w-3xl mx-auto text-center border-l-4 border-amber-500 pl-6 md:border-l-0 md:pl-0">
              <p className="text-xl md:text-2xl font-medium italic text-[#1d1d1f] dark:text-white">
                "Trabajando en equipo haremos que tu Agencia RED MG sea el referente en consultoría estratégica de
                tu región."
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 5: ELIGE TU CAMINO */}
        <section id="elige-camino" className="py-24 md:py-32 bg-white dark:bg-black">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-5">
                Dos Maneras de Acceder a la Élite de la Consultoría
              </h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6]">
                Elige la vía que mejor se adapte a tu situación financiera y experiencia actual.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Card A: Inversión */}
              <div className="rounded-[28px] bg-[#1d1d1f] p-8 md:p-10">
                <span className="inline-block bg-amber-500 text-white text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full mb-5">
                  Vía del Emprendedor
                </span>
                <h3 className="text-2xl font-semibold tracking-tight text-white mb-2">Inversión Directa</h3>
                <p className="text-sm text-white/60 mb-6">
                  Para perfiles comerciales o gerentes listos para facturar desde el primer mes.
                </p>
                <ul className="space-y-3 text-sm text-white/80 mb-8">
                  <li><span className="font-semibold text-white">Modelo: </span>Franquicia / Director Asociado.</li>
                  <li><span className="font-semibold text-white">Inversión: </span>Canon de inicio + Royalty mensual.</li>
                  <li><span className="font-semibold text-white">Velocidad: </span>Alta. Inicio inmediato de operaciones.</li>
                  <li><span className="font-semibold text-white">Soporte: </span>15 días de acompañamiento sincrónico intensivo + soporte en la gestión de tus primeros clientes.</li>
                  <li><span className="font-semibold text-white">Acceso: </span>Portafolio completo de MG (ISO, Software, E-learning, MKT).</li>
                </ul>
                <a
                  href="https://calendar.app.google/2rbQ12odfh1BDVHJ6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3.5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Quiero Invertir y Montar mi Agencia
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-400 mb-3 text-center">
                    Agenda tu llamada de admisión
                  </p>
                  <div className="rounded-2xl overflow-hidden bg-white">
                    <iframe
                      src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ29XDWWAVMJTaleKusttw1mpSPDxPo2wdUcKMVVgrvWGaGReqFR4G7AGGI8qJ_AODP2nW2vx4xY?gv=true"
                      title="Agenda tu llamada de admisión"
                      className="w-full"
                      style={{ height: 560, border: 0 }}
                    />
                  </div>
                  <a
                    href="https://calendar.app.google/2rbQ12odfh1BDVHJ6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs text-white/50 hover:text-white/80 underline underline-offset-4 mt-3 transition-colors"
                  >
                    ¿No carga el calendario? Abrilo en una pestaña nueva
                  </a>
                </div>
              </div>

              {/* Card B: Formación */}
              <div className="rounded-[28px] bg-[#0071e3] p-8 md:p-10">
                <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full mb-5">
                  Vía del Experto
                </span>
                <h3 className="text-2xl font-semibold tracking-tight text-white mb-2">Formación de Alto Rendimiento</h3>
                <p className="text-sm text-white/70 mb-4">
                  Para profesionales que quieren dominar el arte de la venta consultiva antes de emprender.
                </p>
                <a
                  href="https://consultorsacademy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white rounded-2xl px-4 py-3 mb-6 hover:scale-[1.02] transition-transform"
                >
                  <img src={consultorsAcademyLogo} alt="Consultors Academy" className="h-6 w-auto object-contain" />
                  <span className="text-[11px] font-semibold text-[#0071e3] uppercase tracking-wide border-l border-black/10 pl-3">
                    Alianza oficial
                  </span>
                </a>
                <ul className="space-y-3 text-sm text-white/90 mb-6">
                  <li><span className="font-semibold text-white">Inversión: </span>Matrícula del Master en Venta y Negociación B2B de Consultors Academy — 16 horas, 8 módulos.</li>
                  <li><span className="font-semibold text-white">Velocidad: </span>Progresiva. Aprendes y luego ejecutas.</li>
                  <li><span className="font-semibold text-white">Contenido: </span>Formación 100% asincrónica (a tu ritmo): prospección, buyer persona, manejo de objeciones, psicología de venta y cierre de contratos corporativos, con framework de CRM + IA.</li>
                  <li><span className="font-semibold text-white">Beneficio clave: </span>al finalizar, obtienes la certificación y la posibilidad de formar parte de la red como Director Asociado.</li>
                </ul>
                <a
                  href="https://consultorsacademy.com/master-ventas-b2b#course-hero"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white underline underline-offset-4 mb-6 transition-colors"
                >
                  Ver el programa completo en Consultors Academy
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://consultorsacademy.com/master-ventas-b2b#course-hero"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/90 text-[#0071e3] font-semibold px-6 py-3.5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Quiero Formarme Primero
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 5.5: COMUNIDAD */}
        <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-5">
                Profesionales que Ya Lideran su Propia Consultora
              </h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6]">
                Distintos perfiles, un mismo modelo: la Red Internacional MG.
              </p>
            </div>
            <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.08}>
              {community.map((person) => (
                <StaggerItem key={person.role}>
                  <Tilt3D max={8} className="h-full">
                    <div className="h-full rounded-3xl bg-white dark:bg-black border border-black/5 dark:border-white/10 overflow-hidden">
                      <div className="aspect-[4/5] bg-[#e8e8ed] dark:bg-white/5">
                        <img src={person.photo} alt={person.role} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-5">
                        <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1">{person.role}</p>
                        <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">{person.pillar}</p>
                      </div>
                    </div>
                  </Tilt3D>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* SECCIÓN 6: FAQ */}
        <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center text-[#1d1d1f] dark:text-white mb-16">
              ¿Cómo es el Trabajo Real?
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-3xl bg-white dark:bg-black border border-black/5 dark:border-white/10 p-8">
                  <h3 className="text-lg font-semibold tracking-tight text-[#0071e3] mb-3">"{faq.q}"</h3>
                  <p className="text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 7: LLAMADA FINAL + FORM */}
        <section id="solicitar-info" className="py-24 md:py-32 bg-black relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: `url(${redOficinasMap})`, backgroundSize: "cover", backgroundPosition: "center" }}
          />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
                El Momento de Liderar es Ahora
              </h2>
              <p className="text-lg text-white/70 leading-relaxed">
                La Inteligencia Artificial, la estandarización de procesos (ISO) y la transformación digital están
                redefiniendo el mundo empresarial. Las empresas necesitan guías. Necesitan consultores. Necesitan a
                alguien como tú, respaldado por una red de 17 años de experiencia. No dejes pasar la oportunidad de
                construir un negocio sólido, con visión de futuro y en el sector más rentable del siglo XXI.
              </p>
            </div>

            <div className="max-w-2xl mx-auto rounded-[28px] bg-white p-8 md:p-10">
              <h3 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] text-center mb-8">
                Participa en el Proceso de Selección
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="nombre">Nombre *</Label>
                    <Input id="nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required disabled={isLoading} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="apellidos">Apellidos *</Label>
                    <Input id="apellidos" value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} required disabled={isLoading} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email">E-mail de Contacto *</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required disabled={isLoading} />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="telefono">Teléfono de Contacto (WhatsApp) *</Label>
                  <Input id="telefono" type="tel" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} required disabled={isLoading} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="pais">País *</Label>
                    <Select value={form.pais} onValueChange={(v) => setForm({ ...form, pais: v })} disabled={isLoading}>
                      <SelectTrigger id="pais">
                        <SelectValue placeholder="Selecciona un país" />
                      </SelectTrigger>
                      <SelectContent>
                        {paises.map((p) => (
                          <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="provincia">Provincia *</Label>
                    <Input id="provincia" value={form.provincia} onChange={(e) => setForm({ ...form, provincia: e.target.value })} required disabled={isLoading} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="localidad">Localidad *</Label>
                  <Input id="localidad" value={form.localidad} onChange={(e) => setForm({ ...form, localidad: e.target.value })} required disabled={isLoading} />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="linkedin">Perfil de LinkedIn</Label>
                  <Input id="linkedin" placeholder="https://linkedin.com/in/..." value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} disabled={isLoading} />
                </div>

                <div className="space-y-2">
                  <Label>¿Qué camino te interesa? *</Label>
                  <RadioGroup value={form.camino} onValueChange={(v) => setForm({ ...form, camino: v })} disabled={isLoading}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="inversion" id="camino-inversion" />
                      <Label htmlFor="camino-inversion" className="font-normal cursor-pointer">Inversión Directa (Franquicia)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="formacion" id="camino-formacion" />
                      <Label htmlFor="camino-formacion" className="font-normal cursor-pointer">Master en Ventas B2B</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="motivacion">
                    ¿Qué te motiva a emprender un proyecto empresarial en el sector de la consultoría, formación y
                    auditoría en los sistemas de gestión normalizados?
                  </Label>
                  <Textarea id="motivacion" rows={4} value={form.motivacion} onChange={(e) => setForm({ ...form, motivacion: e.target.value })} disabled={isLoading} />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="comunicaciones"
                      checked={form.comunicaciones}
                      onCheckedChange={(checked) => setForm({ ...form, comunicaciones: checked === true })}
                      disabled={isLoading}
                    />
                    <Label htmlFor="comunicaciones" className="text-sm font-normal cursor-pointer">
                      Consiento recibir comunicaciones digitales de MINGROUP
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="privacidad"
                      checked={form.privacidad}
                      onCheckedChange={(checked) => setForm({ ...form, privacidad: checked === true })}
                      required
                      disabled={isLoading}
                    />
                    <Label htmlFor="privacidad" className="text-sm font-normal cursor-pointer">
                      Acepto la Política de privacidad *
                    </Label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-full bg-amber-500 hover:bg-amber-600 text-white font-semibold text-base py-4 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                >
                  {isLoading ? "Enviando..." : "SOLICITAR INFORMACIÓN SELECTA"}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <a
        href="https://mingroup.online"
        className="fixed bottom-8 right-8 z-50 inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white text-sm font-semibold px-5 py-3 shadow-lg hover:shadow-xl transition-all"
        title="Volver al inicio de Mingroup"
      >
        <Home className="h-4 w-4" />
        mingroup.online
      </a>
    </div>
  );
};

export default RedMGConsultores;
