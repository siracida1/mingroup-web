import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Building2, Mail, Phone, User, MessageSquare } from "lucide-react";
import contactBackground from "@/assets/contact-background.webp";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { sendToFormspree } from "@/lib/formspree";
import contactTeam from "@/assets/office-team.jpg";

const Inscripcion = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    email: "",
    telefono: "",
    empresa: "",
    cargo: "",
    pais: "",
    ciudad: "",
    programa: "",
    nivelEducativo: "",
    experiencia: "",
    comoNosConociste: "",
    mensaje: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.nombre || !formData.apellidos || !formData.email || !formData.telefono) {
      toast({
        title: "Error",
        description: "Por favor complete todos los campos obligatorios",
        variant: "destructive"
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Error",
        description: "Por favor ingrese un email válido",
        variant: "destructive"
      });
      return;
    }

    try {
      await sendToFormspree({
        _subject: "Contacto / Inscripción - Web Mingroup",
        Formulario: "Contacto / Inscripción",
        Nombre: formData.nombre,
        Apellidos: formData.apellidos,
        Email: formData.email,
        Teléfono: formData.telefono,
        Empresa: formData.empresa,
        Cargo: formData.cargo,
        País: formData.pais,
        Ciudad: formData.ciudad,
        Programa: formData.programa,
        "Nivel educativo": formData.nivelEducativo,
        Experiencia: formData.experiencia,
        "Cómo nos conociste": formData.comoNosConociste,
        Mensaje: formData.mensaje,
      });
    } catch {
      toast({
        title: "Error",
        description: "Hubo un problema al enviar tu solicitud. Por favor intenta de nuevo.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Solicitud enviada",
      description: "Gracias por tu inscripción. Nos pondremos en contacto contigo pronto."
    });

    // Reset form
    setFormData({
      nombre: "",
      apellidos: "",
      email: "",
      telefono: "",
      empresa: "",
      cargo: "",
      pais: "",
      ciudad: "",
      programa: "",
      nivelEducativo: "",
      experiencia: "",
      comoNosConociste: "",
      mensaje: ""
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <BackToHome />
      
      {/* Hero Section */}
      <section className="pt-32 pb-24 md:pb-32 px-4 relative overflow-hidden">
        <ParallaxLayer className="absolute inset-0" speed={0.25}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${contactBackground})`,
              filter: 'brightness(0.7)'
            }}
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60" />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-white">
            Contacto
          </h1>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 md:py-32 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <img
              src={contactTeam}
              alt="Equipo de Mingroup atendiendo a un cliente"
              className="w-full h-72 md:h-80 object-cover rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]"
            />
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-3">Hablemos de tu proyecto</h2>
              <p className="text-muted-foreground mb-5">Cuéntanos qué necesitas y un asesor de Mingroup te responderá a la brevedad.</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> <a href="https://wa.me/34614239420" target="_blank" rel="noopener noreferrer" className="hover:text-primary">+34 614 23 94 20</a></li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> <a href="mailto:info@mingroup.online" className="hover:text-primary">info@mingroup.online</a></li>
              </ul>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-8 bg-card p-8 md:p-12 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">

            {/* Personal Information */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-black/5 dark:border-white/10">
                <User className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">Información Personal</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="nombre">Nombre *</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Ingrese su nombre"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="apellidos">Apellidos *</Label>
                  <Input
                    id="apellidos"
                    value={formData.apellidos}
                    onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
                    placeholder="Ingrese sus apellidos"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="email">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="telefono">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Teléfono *
                  </Label>
                  <Input
                    id="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="+52 123 456 7890"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="pais">País</Label>
                  <Input
                    id="pais"
                    value={formData.pais}
                    onChange={(e) => setFormData({ ...formData, pais: e.target.value })}
                    placeholder="Ingrese su país"
                  />
                </div>

                <div>
                  <Label htmlFor="ciudad">Ciudad</Label>
                  <Input
                    id="ciudad"
                    value={formData.ciudad}
                    onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                    placeholder="Ingrese su ciudad"
                  />
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-black/5 dark:border-white/10">
                <Building2 className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">Información Profesional</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="empresa">Empresa/Organización</Label>
                  <Input
                    id="empresa"
                    value={formData.empresa}
                    onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                    placeholder="Nombre de su empresa"
                  />
                </div>

                <div>
                  <Label htmlFor="cargo">Cargo</Label>
                  <Input
                    id="cargo"
                    value={formData.cargo}
                    onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                    placeholder="Su cargo actual"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="experiencia">Años de Experiencia</Label>
                <Select value={formData.experiencia} onValueChange={(value) => setFormData({ ...formData, experiencia: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione años de experiencia" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-2">0-2 años</SelectItem>
                    <SelectItem value="3-5">3-5 años</SelectItem>
                    <SelectItem value="6-10">6-10 años</SelectItem>
                    <SelectItem value="11-15">11-15 años</SelectItem>
                    <SelectItem value="16+">Más de 16 años</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Academic Information */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-black/5 dark:border-white/10">
                <User className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">Información Académica</h2>
              </div>

              <div>
                <Label htmlFor="nivelEducativo">Nivel Educativo</Label>
                <Select value={formData.nivelEducativo} onValueChange={(value) => setFormData({ ...formData, nivelEducativo: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione su nivel educativo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="secundaria">Secundaria</SelectItem>
                    <SelectItem value="preparatoria">Preparatoria</SelectItem>
                    <SelectItem value="licenciatura">Licenciatura</SelectItem>
                    <SelectItem value="maestria">Maestría</SelectItem>
                    <SelectItem value="doctorado">Doctorado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="programa">Programa de Interés</Label>
                <Select value={formData.programa} onValueChange={(value) => setFormData({ ...formData, programa: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione un programa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consultoria-iso9001">Consultoría ISO 9001</SelectItem>
                    <SelectItem value="consultoria-iso14001">Consultoría ISO 14001</SelectItem>
                    <SelectItem value="consultoria-iso45001">Consultoría ISO 45001</SelectItem>
                    <SelectItem value="consultoria-iso27001">Consultoría ISO 27001</SelectItem>
                    <SelectItem value="formacion-calidad">Formación en Calidad</SelectItem>
                    <SelectItem value="formacion-sostenibilidad">Formación en Sostenibilidad</SelectItem>
                    <SelectItem value="formacion-seguridad">Formación en Seguridad</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="comoNosConociste">¿Cómo nos conociste?</Label>
                <Select value={formData.comoNosConociste} onValueChange={(value) => setFormData({ ...formData, comoNosConociste: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione una opción" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="google">Google</SelectItem>
                    <SelectItem value="redes-sociales">Redes Sociales</SelectItem>
                    <SelectItem value="recomendacion">Recomendación</SelectItem>
                    <SelectItem value="evento">Evento/Conferencia</SelectItem>
                    <SelectItem value="publicidad">Publicidad</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Additional Comments */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-black/5 dark:border-white/10">
                <MessageSquare className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">Información Adicional</h2>
              </div>

              <div>
                <Label htmlFor="mensaje">Mensaje o Consulta</Label>
                <Textarea
                  id="mensaje"
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  placeholder="Cuéntanos más sobre tus objetivos y expectativas..."
                  rows={6}
                />
              </div>
            </div>

            <div className="pt-6">
              <Button type="submit" size="lg" className="w-full md:w-auto px-12">
                Enviar Solicitud
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                * Campos obligatorios
              </p>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Inscripcion;
