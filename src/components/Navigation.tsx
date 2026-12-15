import { Button } from "@/components/ui/button";
import { ChevronDown, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import mingroupLogo from "@/assets/mingroup-logo-header-new.png";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export const Navigation = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="bg-background/80 backdrop-blur-xl border-b border-black/5 dark:border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <img src={mingroupLogo} alt="Mingroup Logo" className="h-9 w-9 object-contain" />
            </Link>
            
            <NavigationMenu className="hidden md:block">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t('nav.consulting')}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid grid-cols-4 w-[1200px] gap-6 p-6 rounded-lg">
                      {/* Columna 1: Calidad y Sostenibilidad */}
                      <li className="space-y-6">
                        <div>
                          <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.quality')}</h4>
                          <Link to="/consultoria/iso-9001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso9001')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-13485">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">ISO 13485 · Productos Sanitarios</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-21001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">ISO 21001 · Organizaciones Educativas</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-17025">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso17025')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/continuidad-negocio">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.continuity')}</div>
                            </NavigationMenuLink>
                          </Link>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.sustainability')}</h4>
                          <Link to="/consultoria/iso-14001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso14001')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-14064">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">ISO 14064 · Huella de Carbono</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-26000">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">ISO 26000 · Responsabilidad Social</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-50001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso50001')}</div>
                            </NavigationMenuLink>
                          </Link>
                        </div>
                      </li>

                      {/* Columna 2: Health y Seguridad Alimentaria */}
                      <li className="space-y-6">
                        <div>
                          <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.health')}</h4>
                          <Link to="/consultoria/iso-45001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso45001')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-39001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso39001')}</div>
                            </NavigationMenuLink>
                          </Link>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.food')}</h4>
                          <Link to="/consultoria/iso-22000">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso22000')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/fssc-22000">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.fssc22000')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/bpm">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.bpm')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/haccp">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">HACCP / APPCC · Inocuidad Alimentaria</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/nom-251">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.nom251')}</div>
                            </NavigationMenuLink>
                          </Link>
                        </div>
                      </li>

                      {/* Columna 3: Riesgos */}
                      <li>
                        <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.risk')}</h4>
                        <Link to="/consultoria/iso-31000">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.iso31000')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/consultoria/iso-37001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.iso37001')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/consultoria/iso-37301">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.iso37301')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/consultoria/iso-28000">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.iso28000')}</div>
                          </NavigationMenuLink>
                        </Link>
                      </li>

                      {/* Columna 4: Cybersecurity y Expansión */}
                      <li className="space-y-6">
                        <div>
                          <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.cyber')}</h4>
                          <Link to="/consultoria/ciberseguridad">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">Ciberseguridad para Pymes</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-27001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso27001')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-27701">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso27701')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-20000-1">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">ISO/IEC 20000-1 · Gestión de Servicios TI</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/ens">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">ENS · Esquema Nacional de Seguridad</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/rgpd-proteccion-datos">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">RGPD · Protección de Datos</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-22301">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso22301')}</div>
                            </NavigationMenuLink>
                          </Link>
                          <Link to="/consultoria/iso-42001">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.iso42001')}</div>
                            </NavigationMenuLink>
                          </Link>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.expansion')}</h4>
                          <Link to="/franquicias-expansion">
                            <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                              <div className="text-sm font-medium leading-relaxed">{t('nav.franchises')}</div>
                            </NavigationMenuLink>
                          </Link>
                        </div>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t('nav.training')}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid grid-cols-3 w-[1100px] gap-4 p-6 rounded-lg">
                      <li>
                        <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.quality')}</h4>
                        <Link to="/cursos/auditor-interno-integrado">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIntegrated')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/sistemas-gestion-calidad-iso-9001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.qualityManagement')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/tecnico-especialista-calidad">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.qualitySpecialist')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/auditor-interno-iso-9001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso9001')}</div>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      
                      <li>
                        <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.sustainability')}</h4>
                        <Link to="/cursos/gestion-ambiental-iso-14001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.environmentalManagement')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/auditor-lider-iso-14001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso14001')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/sistemas-gestion-energia-iso-50001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.energyManagement')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/auditor-interno-iso-50001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso50001')}</div>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      
                      <li>
                        <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.health')}</h4>
                        <Link to="/cursos/experto-sst-iso-45001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.expertSst')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/seguridad-salud-iso-45001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso45001')}</div>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      
                      <li>
                        <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.foodSafety')}</h4>
                        <Link to="/cursos/seguridad-alimentaria-iso-22000">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso22000')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/experto-seguridad-alimentaria-iso-22000">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.expertFoodSafety')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/buenas-practicas-manufactura">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.goodManufacturing')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/auditor-interno-iso-39001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso39001')}</div>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      
                      <li>
                        <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.risk')}</h4>
                        <Link to="/cursos/gestion-riesgos-iso-31000">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.riskManagement')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/experto-antisoborno-iso-37001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.expertAntisoborno')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/auditor-lider-iso-37301">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso37301')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/sistemas-gestion-compliance-iso-37301">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.complianceManagement')}</div>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      
                      <li>
                        <h4 className="text-xs font-semibold text-primary mb-3 px-3">{t('nav.category.cyber')}</h4>
                        <Link to="/cursos/auditor-interno-iso-27001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.auditorIso27001')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/experto-iso-27001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.expertIso27001')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/continuidad-negocio-iso-22301">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.businessContinuity')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/inteligencia-artificial-iso-42001">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.aiIso42001')}</div>
                          </NavigationMenuLink>
                        </Link>
                        <Link to="/cursos/data-protection-officer">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl transition-colors duration-150">
                            <div className="text-sm font-medium leading-relaxed">{t('nav.dataProtection')}</div>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>


                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t('nav.software')}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-2 p-4 rounded-lg">
                      <li>
                        <Link to="/desarrollo-software">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl">
                            <div className="text-sm font-medium">{t('nav.customSoftware')}</div>
                            <p className="text-xs text-muted-foreground">{t('nav.customSoftwareDesc')}</p>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      <li>
                        <Link to="/automatizacion-digital">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl">
                            <div className="text-sm font-medium">{t('nav.digitalAutomation')}</div>
                            <p className="text-xs text-muted-foreground">{t('nav.digitalAutomationDesc')}</p>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      <li>
                        <Link to="/livelum-software-iso">
                          <NavigationMenuLink className="block p-3 hover:bg-secondary rounded-xl">
                            <div className="text-sm font-medium">{t('nav.livelum')}</div>
                            <p className="text-xs text-muted-foreground">{t('nav.livelumDesc')}</p>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link to="/red-oficinas">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      {t('nav.offices')}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span className="uppercase">{language === 'es' ? 'ESP' : language === 'en' ? 'ENG' : 'POR'}</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-background border border-border">
                <DropdownMenuItem onClick={() => setLanguage('es')}>
                  🇪🇸 ESP
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('en')}>
                  🇬🇧 ENG
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('pt')}>
                  🇧🇷 POR
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <ThemeToggle />
            <Link to="/inscripcion">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                {t('nav.contact')}
              </Button>
            </Link>
            <Link to="/catalogo-cursos">
              <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">
                {t('nav.campus')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
