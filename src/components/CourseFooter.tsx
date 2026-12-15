export const CourseFooter = () => {
  return (
    <footer className="bg-foreground text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-sm">Sobre Mingroup</h4>
            <p className="text-xs opacity-80">
              Líder en formación profesional y consultoría en sistemas de gestión
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-sm">Recursos</h4>
            <ul className="space-y-2 text-xs opacity-80">
              <li>Centro de Ayuda</li>
              <li>Términos y Condiciones</li>
              <li>Política de Privacidad</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-sm">Contacto</h4>
            <p className="text-xs opacity-80">
              ¿Necesitas ayuda? Contacta con nuestro equipo de soporte
            </p>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-6 pt-6 text-center">
          <p className="text-xs opacity-80">
            &copy; {new Date().getFullYear()} Mingroup. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
