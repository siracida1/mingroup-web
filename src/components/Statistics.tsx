import { useEffect, useRef, useState } from "react";
import { Users, Briefcase, Globe, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";

interface StatItemProps {
  icon: React.ElementType;
  value: number;
  label: string;
  suffix?: string;
}

const StatItem = ({ icon: Icon, value, label, suffix = "" }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-center group">
      <div className="flex justify-center mb-4">
        <div className="p-5 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-9 h-9 text-[#2997ff]" />
        </div>
      </div>
      <div className="text-5xl md:text-6xl font-semibold tracking-tight text-white mb-2 animate-fade-in">
        {count}{suffix}
      </div>
      <div className="text-base text-white/55">{label}</div>
    </div>
  );
};

export const Statistics = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const stats = [
    {
      icon: Users,
      value: 500,
      labelKey: "stats.clients",
      suffix: "+"
    },
    {
      icon: Briefcase,
      value: 1200,
      labelKey: "stats.projects",
      suffix: "+"
    },
    {
      icon: Globe,
      value: 3,
      labelKey: "stats.countries",
      suffix: ""
    },
    {
      icon: Award,
      value: 17,
      labelKey: "stats.experience",
      suffix: "+"
    }
  ];

  return (
    <section
      ref={ref}
      className={`py-24 md:py-32 bg-black transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      aria-labelledby="stats-heading"
    >
      <div className="container mx-auto px-6">
        <header className="text-center mb-16">
          <h2 id="stats-heading" className="text-4xl md:text-6xl font-semibold tracking-tight mb-4 text-white">
            {t('stats.title')}
          </h2>
          <p className="text-xl text-white/55 max-w-3xl mx-auto">
            {t('stats.subtitle')}
          </p>
        </header>

        <div role="list" aria-label="Estadísticas de Mingroup">
        <StaggerGroup className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12" stagger={0.08}>
          {stats.map((stat, index) => (
            <StaggerItem key={index}>
              <Tilt3D max={10}>
                <StatItem
                  icon={stat.icon}
                  value={stat.value}
                  label={t(stat.labelKey)}
                  suffix={stat.suffix}
                />
              </Tilt3D>
            </StaggerItem>
          ))}
        </StaggerGroup>
        </div>
      </div>
    </section>
  );
};
