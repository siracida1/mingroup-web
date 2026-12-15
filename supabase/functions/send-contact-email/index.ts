import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceType: string;
  serviceName?: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, company, serviceType, serviceName, message }: ContactEmailRequest = await req.json();

    console.log("Received contact form submission:", { name, email, serviceType, serviceName });

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      throw new Error("Email service is not configured");
    }

    // Email content for the team
    const teamEmailHtml = `
      <h1>Nueva solicitud de contacto</h1>
      <h2>Datos del contacto:</h2>
      <ul>
        <li><strong>Nombre:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Teléfono:</strong> ${phone || 'No proporcionado'}</li>
        <li><strong>Empresa:</strong> ${company || 'No proporcionada'}</li>
        <li><strong>Tipo de servicio:</strong> ${serviceType}</li>
        ${serviceName ? `<li><strong>Servicio específico:</strong> ${serviceName}</li>` : ''}
      </ul>
      <h2>Mensaje:</h2>
      <p>${message}</p>
      <hr>
      <p><em>Este mensaje fue enviado desde el formulario de contacto de MinGroup</em></p>
    `;

    // Send email to both recipients using Resend API
    const teamEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "MinGroup <onboarding@resend.dev>",
        to: ["info@mingroup.online", "siracida1@gmail.com"],
        subject: `Nueva solicitud: ${serviceType} - ${name}`,
        html: teamEmailHtml,
        reply_to: email,
      }),
    });

    if (!teamEmailResponse.ok) {
      const errorData = await teamEmailResponse.text();
      console.error("Failed to send team email:", errorData);
      throw new Error(`Failed to send email: ${errorData}`);
    }

    const teamEmailData = await teamEmailResponse.json();
    console.log("Team notification email sent:", teamEmailData);

    // Send confirmation email to the user
    const userEmailHtml = `
      <h1>¡Gracias por contactarnos, ${name}!</h1>
      <p>Hemos recibido tu solicitud y nuestro equipo se pondrá en contacto contigo a la brevedad.</p>
      <h2>Resumen de tu solicitud:</h2>
      <ul>
        <li><strong>Tipo de servicio:</strong> ${serviceType}</li>
        ${serviceName ? `<li><strong>Servicio:</strong> ${serviceName}</li>` : ''}
      </ul>
      <p><strong>Tu mensaje:</strong></p>
      <p>${message}</p>
      <hr>
      <p>Saludos cordiales,<br>El equipo de MinGroup</p>
      <p><a href="https://mingroup.online">www.mingroup.online</a></p>
    `;

    const userEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "MinGroup <onboarding@resend.dev>",
        to: [email],
        subject: "Hemos recibido tu solicitud - MinGroup",
        html: userEmailHtml,
      }),
    });

    if (!userEmailResponse.ok) {
      const errorData = await userEmailResponse.text();
      console.error("Failed to send user confirmation email:", errorData);
      // Don't throw here, team email was sent successfully
    } else {
      const userEmailData = await userEmailResponse.json();
      console.log("User confirmation email sent:", userEmailData);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Emails sent successfully"
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
