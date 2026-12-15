import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Bot, Zap, TrendingUp, Shield, Clock, Target, Brain, Workflow } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import automatizacionWorkflow from "@/assets/automatizacion-workflow.png";
import n8nWorkflow from "@/assets/n8n-workflow.png";

const AutomatizacionDigital = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.45] dark:opacity-[0.5]"
          style={{
            backgroundImage: `url(${automatizacionWorkflow})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/10 dark:from-black/10 to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0071e3]/10">
                <Bot className="w-8 h-8 text-[#0071e3]" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Automatización Digital de Procesos con IA
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Transforma tu empresa con soluciones inteligentes que optimizan procesos,
              reducen costos y potencian la productividad mediante Inteligencia Artificial
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-16">

              {/* Introduction */}
              <div>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">
                  Revoluciona tu Negocio con IA
                </h2>
                <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-4 leading-relaxed">
                  La automatización digital impulsada por Inteligencia Artificial está transformando
                  la manera en que las empresas operan. Implementamos soluciones personalizadas que
                  integran IA en tus procesos clave, permitiéndote tomar decisiones más inteligentes,
                  reducir errores humanos y liberar a tu equipo para tareas de mayor valor.
                </p>
                <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                  Desde chatbots inteligentes hasta análisis predictivo, nuestras soluciones de
                  automatización con IA te ayudan a mantener una ventaja competitiva en el mercado digital.
                </p>
              </div>

              {/* Benefits Grid */}
              <div>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8 text-[#1d1d1f] dark:text-white">
                  Beneficios de la Automatización con IA
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-[#0071e3]/10 p-3 rounded-2xl">
                          <TrendingUp className="w-6 h-6 text-[#0071e3]" />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Aumento de Productividad</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Automatiza tareas repetitivas y libera hasta un 40% del tiempo de tu equipo
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-[#0071e3]/10 p-3 rounded-2xl">
                          <Target className="w-6 h-6 text-[#0071e3]" />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Precisión y Calidad</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Reduce errores humanos hasta en un 90% con procesos automatizados
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-[#0071e3]/10 p-3 rounded-2xl">
                          <Clock className="w-6 h-6 text-[#0071e3]" />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Rapidez en Ejecución</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Procesa información y ejecuta acciones 24/7 sin interrupciones
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-[#0071e3]/10 p-3 rounded-2xl">
                          <Shield className="w-6 h-6 text-[#0071e3]" />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Seguridad y Cumplimiento</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Garantiza trazabilidad y cumplimiento normativo en todos los procesos
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Services */}
              <div>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8 text-[#1d1d1f] dark:text-white">
                  Nuestras Soluciones de IA
                </h2>
                <div className="space-y-6">
                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Brain className="w-8 h-8 text-[#0071e3] flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Chatbots y Asistentes Virtuales Inteligentes</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Implementamos chatbots con procesamiento de lenguaje natural que entienden
                            y responden a consultas complejas, mejorando la atención al cliente 24/7
                            y reduciendo la carga de trabajo de tu equipo.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Workflow className="w-8 h-8 text-[#0071e3] flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Automatización Inteligente de Procesos (RPA + IA)</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Combinamos RPA con machine learning para automatizar procesos complejos que
                            requieren toma de decisiones, análisis de documentos y aprendizaje continuo.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <TrendingUp className="w-8 h-8 text-[#0071e3] flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Análisis Predictivo y Business Intelligence</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Utilizamos algoritmos de IA para analizar grandes volúmenes de datos,
                            identificar patrones y predecir tendencias, permitiéndote tomar decisiones
                            estratégicas basadas en datos reales.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Zap className="w-8 h-8 text-[#0071e3] flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Automatización de Marketing y Ventas</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Implementamos sistemas de IA que personalizan campañas de marketing,
                            segmentan audiencias inteligentemente y optimizan el embudo de ventas
                            en tiempo real.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Shield className="w-8 h-8 text-[#0071e3] flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Sistemas de Detección y Prevención de Fraudes</h3>
                          <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                            Desarrollamos soluciones de IA que monitorizan transacciones y comportamientos
                            en tiempo real, detectando anomalías y patrones sospechosos para prevenir fraudes.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Workflow Visualization */}
              <div className="bg-white dark:bg-black rounded-[28px] border border-black/5 dark:border-white/10 p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white text-center">
                  Automatización de Flujos de Trabajo
                </h2>
                <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] text-center mb-8">
                  Conectamos tus aplicaciones y automatizamos procesos complejos sin código
                </p>
                <div className="rounded-[28px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]">
                  <img
                    src={n8nWorkflow}
                    alt="Ejemplo de flujo de trabajo automatizado"
                    className="w-full h-auto"
                  />
                </div>
              </div>

              {/* Implementation Process */}
              <div>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8 text-[#1d1d1f] dark:text-white">
                  Proceso de Implementación
                </h2>
                <div className="space-y-4">
                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 border-l-4 border-l-[#0071e3] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">1. Análisis y Diagnóstico</h3>
                      <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                        Evaluamos tus procesos actuales e identificamos oportunidades de automatización con IA
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 border-l-4 border-l-[#0071e3] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">2. Diseño de Solución Personalizada</h3>
                      <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                        Creamos una estrategia de automatización adaptada a tus necesidades específicas
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 border-l-4 border-l-[#0071e3] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">3. Desarrollo e Integración</h3>
                      <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                        Implementamos las soluciones de IA integrándolas con tus sistemas existentes
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 border-l-4 border-l-[#0071e3] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">4. Capacitación y Soporte</h3>
                      <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                        Entrenamos a tu equipo y proporcionamos soporte continuo para garantizar el éxito
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-black/5 dark:border-white/10 border-l-4 border-l-[#0071e3] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] bg-white dark:bg-black">
                    <CardContent className="pt-6">
                      <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">5. Optimización Continua</h3>
                      <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                        Monitoreamos el rendimiento y optimizamos continuamente los sistemas de IA
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <ContactFormCard
                  title="¿Interesado en Automatización con IA?"
                  description="Contacta con nuestros expertos para una consulta gratuita"
                  serviceName="Automatización Digital de Procesos"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default AutomatizacionDigital;
