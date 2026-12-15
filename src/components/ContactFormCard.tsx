import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Users, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sendToFormspree } from "@/lib/formspree";

interface ContactFormCardProps {
  serviceName?: string;
  title?: string;
  description?: string;
}

export const ContactFormCard = ({ 
  serviceName,
  title = "Solicitud de Inscripción",
  description = "Complete el siguiente formulario para comenzar su proceso de inscripción. Nuestro equipo se pondrá en contacto con usted a la brevedad."
}: ContactFormCardProps) => {
  const [serviceType, setServiceType] = useState<"consultoria" | "curso">("consultoria");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Por favor complete todos los campos requeridos",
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

    setIsLoading(true);

    try {
      await sendToFormspree({
        _subject: `Solicitud de inscripción - ${serviceName ?? "Web Mingroup"}`,
        Formulario: "Solicitud de inscripción",
        Nombre: formData.name,
        Email: formData.email,
        Teléfono: formData.phone,
        Empresa: formData.company,
        Tipo: serviceType === "consultoria" ? "Consultoría" : "Curso Virtual",
        Servicio: serviceName,
        Mensaje: formData.message,
      });

      toast({
        title: "Solicitud enviada",
        description: "Nos pondremos en contacto contigo pronto. Revisa tu correo para la confirmación."
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: ""
      });
    } catch (error: any) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "Hubo un problema al enviar tu solicitud. Por favor intenta de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-3xl p-6 sticky top-24">
      <h3 className="text-xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white flex items-center gap-2">
        <Users className="w-5 h-5 text-[#0071e3]" />
        {title}
      </h3>
      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-6">
        {description}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-sm">Nombre *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Tu nombre completo"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <Label htmlFor="email" className="text-sm">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="tu@email.com"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <Label htmlFor="phone" className="text-sm">Teléfono</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+52 123 456 7890"
            disabled={isLoading}
          />
        </div>

        <div>
          <Label htmlFor="company" className="text-sm">Empresa</Label>
          <Input
            id="company"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Nombre de tu empresa"
            disabled={isLoading}
          />
        </div>

        <div>
          <Label className="text-sm mb-3 block">¿Qué necesitas? *</Label>
          <RadioGroup value={serviceType} onValueChange={(value: any) => setServiceType(value)} disabled={isLoading}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="consultoria" id="consultoria" />
              <Label htmlFor="consultoria" className="font-normal cursor-pointer">
                Consultoría
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="curso" id="curso" />
              <Label htmlFor="curso" className="font-normal cursor-pointer">
                Curso Virtual
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label htmlFor="message" className="text-sm">Mensaje *</Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Cuéntanos más sobre tus necesidades..."
            rows={4}
            required
            disabled={isLoading}
          />
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            "Enviar Solicitud"
          )}
        </Button>
      </form>
    </div>
  );
};
