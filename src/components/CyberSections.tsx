import { useState, type FormEvent } from "react";
import { Truck, Building2, Briefcase, User, Phone, Mail, ShieldCheck, ArrowRight } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { useToast } from "@/hooks/use-toast";
import { sendToFormspree } from "@/lib/formspree";
import imgLogistica from "@/assets/cadena-suministro.png";
import imgInmobiliaria from "@/assets/office-team.jpg";
import imgGestoria from "@/assets/business-team.jpg";
import imgAutonomo from "@/assets/consultant-professional.png";
import imgEquipo from "@/assets/inteligencia-artificial-2.png";

const CALENDAR_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ29XDWWAVMJTaleKusttw1mpSPDxPo2wdUcKMVVgrvWGaGReqFR4G7AGGI8qJ_AODP2nW2vx4xY?gv=true";
const CALENDAR_SHORT = "https://calendar.app.google/2rbQ12odfh1BDVHJ6";

const stats = [
  {
    value: "59 %",
    text: "de las pymes españolas encuestadas sufrió al menos un ciberataque en los últimos 12 meses.",
    source: "Hiscox, Informe de Ciberpreparación 2025",
    href: "https://www.hiscox.es/informe-de-ciberpreparacion-de-hiscox-2025",
  },
  {
    value: "142.767",
    text: "consultas atendió el servicio 017 de INCIBE en 2025, un 44,9 % más que el año anterior.",
    source: "INCIBE, balance de ciberseguridad 2025",
    href: "https://www.incibe.es/incibe/sala-de-prensa/incibe-detecto-mas-de-122000-incidentes-de-ciberseguridad-en-2025",
  },
  {
    value: "122.223",
    text: "incidentes de ciberseguridad gestionó INCIBE en 2025, un 26 % más que en 2024.",
    source: "INCIBE / España Digital, 2025",
    href: "https://espanadigital.gob.es/actualidad/incibe-gestiono-122223-incidentes-de-ciberseguridad-en-2025-un-26-mas-que-el-ano",
  },
];

const sectors = [
  {
    icon: Truck,
    name: "Logística y transporte",
    image: imgLogistica,
    risk: "Un equipo bloqueado detiene la carga, los albaranes y la comunicación con clientes y transportistas.",
    help: "Protegemos equipos y correo, verificamos las copias y dejamos definido quién decide qué se apaga y a quién se avisa.",
  },
  {
    icon: Building2,
    name: "Inmobiliarias",
    image: imgInmobiliaria,
    risk: "La cartera de clientes, contratos y documentos de identidad es un objetivo valioso y su filtración obliga a dar explicaciones.",
    help: "Controlamos accesos, ciframos portátiles y móviles y preparamos el procedimiento de aviso de brechas.",
  },
  {
    icon: Briefcase,
    name: "Gestorías y despachos",
    image: imgGestoria,
    risk: "Los certificados digitales y los datos de muchos clientes se concentran en pocas personas y equipos.",
    help: "Ordenamos la custodia de certificados, reforzamos el correo con doble factor y documentamos el cumplimiento de protección de datos.",
  },
  {
    icon: User,
    name: "Autónomos y pequeños negocios",
    image: imgAutonomo,
    risk: "Un solo móvil u ordenador concentra la facturación, la banca y los clientes.",
    help: "Aplicamos lo esencial: contraseñas, doble factor, copias y una guía clara de qué hacer ante un fraude.",
  },
];

const tiers = (puestos: number) => {
  if (puestos < 10)
    return {
      name: "Esencial",
      items: ["Protección de equipos y correo", "Copias de seguridad con prueba de restauración", "Plan de respuesta a incidentes de una página"],
    };
  if (puestos < 50)
    return {
      name: "Gestionada",
      items: ["Todo lo del plan Esencial", "Gestión de contraseñas y doble factor", "Simulacros de phishing y formación al equipo", "Acompañamiento en incidentes en horario laboral"],
    };
  return {
    name: "Integral",
    items: ["Todo lo del plan Gestionada", "Documentación de cumplimiento (RGPD / ENS)", "Informe anual de seguridad", "Hoja de ruta hacia ISO/IEC 27001 e ISO/IEC 27701"],
  };
};

export const CyberSections = () => {
  const { toast } = useToast();
  const [puestos, setPuestos] = useState(10);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ nombre: "", telefono: "", email: "", empresa: "", acepta: false });
  const tier = tiers(puestos);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.nombre || !form.telefono || !form.email || !form.acepta) {
      toast({ title: "Faltan datos", description: "Completa nombre, teléfono y correo, y acepta la política de privacidad.", variant: "destructive" });
      return;
    }
    setSending(true);
    try {
      await sendToFormspree({
        _subject: "Pedido de llamada - Ciberseguridad para Pymes",
        Formulario: "Ciberseguridad para Pymes - pedir llamada",
        Nombre: form.nombre,
        Teléfono: form.telefono,
        Email: form.email,
        Empresa: form.empresa,
        "Puestos de trabajo": String(puestos),
        "Plan orientativo": tier.name,
      });
      toast({ title: "Solicitud enviada", description: "Te llamaremos en menos de 24 horas laborables." });
      setForm({ nombre: "", telefono: "", email: "", empresa: "", acepta: false });
    } catch {
      toast({ title: "No se pudo enviar", description: "Inténtalo de nuevo o escríbenos por WhatsApp.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  const input =
    "w-full rounded-xl bg-white border border-black/10 px-4 py-2.5 text-sm text-[#1d1d1f] outline-none focus:ring-2 focus:ring-[#0071e3] disabled:opacity-60";

  return (
    <>
      {/* Cifras de riesgo */}
      <section className="py-24 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-4">El riesgo es real y está en aumento</h2>
            <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6]">Datos de fuentes públicas sobre ciberataques a empresas en España.</p>
          </div>
          <StaggerGroup className="grid md:grid-cols-3 gap-6" stagger={0.1}>
            {stats.map((s) => (
              <StaggerItem key={s.value}>
                <Tilt3D max={6} className="h-full">
                  <div className="h-full rounded-3xl bg-white dark:bg-black border border-black/5 dark:border-white/10 p-8">
                    <p className="text-5xl font-semibold tracking-tight text-[#0071e3] mb-3">{s.value}</p>
                    <p className="text-[#1d1d1f] dark:text-white mb-4">{s.text}</p>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] underline underline-offset-4">
                      Fuente: {s.source}
                    </a>
                  </div>
                </Tilt3D>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Sectores */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-4">Cada sector se rompe por un punto distinto</h2>
            <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6]">Así adaptamos la protección y la respuesta a tu actividad.</p>
          </div>
          <StaggerGroup className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto" stagger={0.08}>
            {sectors.map((s) => (
              <StaggerItem key={s.name}>
                <Tilt3D max={6} className="h-full">
                  <div className="h-full rounded-3xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 overflow-hidden">
                    <img src={s.image} alt={s.name} loading="lazy" className="w-full h-44 object-cover" />
                    <div className="p-8">
                    <div className="w-12 h-12 rounded-2xl bg-[#0071e3] flex items-center justify-center mb-5">
                      <s.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-3">{s.name}</h3>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-3"><span className="font-semibold text-[#1d1d1f] dark:text-white">El riesgo: </span>{s.risk}</p>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]"><span className="font-semibold text-[#0071e3]">Qué hacemos: </span>{s.help}</p>
                    </div>
                  </div>
                </Tilt3D>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Banda visual */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center max-w-6xl">
          <img src={imgEquipo} alt="Protección y monitorización de la seguridad de su empresa" loading="lazy" className="rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full" />
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-4">Protección antes, respuesta durante</h2>
            <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-4">Un seguro paga después del golpe. Nosotros trabajamos para que el golpe no llegue y, si llega, para que tu equipo sepa qué hacer en los primeros minutos.</p>
            <ul className="space-y-2 text-[#6e6e73] dark:text-[#a1a1a6]">
              <li>• Equipos y correo protegidos</li>
              <li>• Copias que se prueban de verdad</li>
              <li>• Un plan escrito y una persona de contacto con nombre</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Calculadora de plan */}
      <section className="py-24 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-4">¿Qué plan encaja con tu empresa?</h2>
            <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6]">Indica cuántas personas trabajan con ordenador. Un puesto es una persona y su equipo de trabajo. La cuota se presupuesta a medida.</p>
          </div>
          <div className="max-w-3xl mx-auto rounded-[28px] bg-[#1d1d1f] p-8 md:p-10 text-white">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-white/70">Puestos de trabajo</span>
              <span className="text-2xl font-semibold">{puestos}</span>
            </div>
            <input type="range" min={1} max={250} step={1} value={puestos} onChange={(e) => setPuestos(Number(e.target.value))} className="w-full accent-[#0071e3]" aria-label="Puestos de trabajo" />
            <div className="mt-8 rounded-2xl bg-white/5 border border-white/10 p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#2997ff] mb-2">Plan orientativo</p>
              <p className="text-2xl font-semibold mb-4 flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-[#2997ff]" /> {tier.name}</p>
              <ul className="space-y-2 text-sm text-white/80">
                {tier.items.map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </div>
            <a href="#pedir-llamada" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white font-semibold px-6 py-3.5 transition-colors">
              Pedir cotización a medida <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Llamada + calendario */}
      <section id="pedir-llamada" className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-4">Hablemos antes de que ocurra</h2>
            <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6]">Llamada de 30 minutos, sin compromiso: vemos tu empresa, cómo te pueden atacar y si encajamos. Respuesta en menos de 24 horas laborables.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto items-start">
            <form onSubmit={submit} className="rounded-3xl bg-[#f5f5f7] dark:bg-[#1d1d1f] p-8 space-y-4">
              <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white">Pedir una llamada</h3>
              <input className={input} placeholder="Nombre y apellidos *" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} disabled={sending} required />
              <input className={input} placeholder="Teléfono para llamarte *" type="tel" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} disabled={sending} required />
              <input className={input} placeholder="Correo *" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} disabled={sending} required />
              <input className={input} placeholder="Empresa" value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} disabled={sending} />
              <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">Puestos de trabajo indicados: {puestos} · Plan orientativo: {tier.name}</p>
              <label className="flex items-start gap-2 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                <input type="checkbox" className="mt-0.5" checked={form.acepta} onChange={(e) => setForm({ ...form, acepta: e.target.checked })} disabled={sending} />
                <span>Acepto que Mingroup use mis datos para atender mi solicitud y llamarme. Puedes pedir acceso, corrección o borrado escribiendo a info@mingroup.online.</span>
              </label>
              <button type="submit" disabled={sending} className="w-full rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white font-semibold py-3.5 transition-colors disabled:opacity-60">
                {sending ? "Enviando..." : "Pedir una llamada"}
              </button>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                <a href="https://wa.me/34614239420" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#0071e3]"><Phone className="w-4 h-4" /> +34 614 23 94 20</a>
                <a href="mailto:info@mingroup.online" className="inline-flex items-center gap-2 hover:text-[#0071e3]"><Mail className="w-4 h-4" /> info@mingroup.online</a>
              </div>
            </form>
            <div>
              <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-3">O elige tú la hora en el calendario</p>
              <div className="rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 bg-white">
                <iframe src={CALENDAR_URL} title="Agenda una llamada" className="w-full" style={{ height: 560, border: 0 }} />
              </div>
              <a href={CALENDAR_SHORT} target="_blank" rel="noopener noreferrer" className="block text-center text-xs text-[#6e6e73] dark:text-[#a1a1a6] underline underline-offset-4 mt-3">
                ¿No carga el calendario? Ábrelo en una pestaña nueva
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
