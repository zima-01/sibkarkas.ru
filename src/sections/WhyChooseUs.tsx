import { useEffect, useRef, useState } from 'react';
import { 
  Award, 
  Clock, 
  Shield, 
  Users, 
  ClipboardCheck, 
  Headphones 
} from 'lucide-react';

const WhyChooseUs = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const reasons = [
    {
      icon: <Award className="w-8 h-8" />,
      title: '11 лет опыта',
      description:
        'Более десятилетия строим каркасные дома в сибирском климате. Знаем все нюансы и особенности региона.',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Точные сроки',
      description:
        'Фиксируем сроки строительства в договоре. Среднее время возведения дома — всего 65 дней.',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Гарантия 7 лет',
      description:
        'Предоставляем расширенную гарантию на все конструктивные элементы и инженерные системы.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Своя бригада',
      description:
        'Работаем только своими проверенными специалистами. Не привлекаем случайных подрядчиков.',
    },
    {
      icon: <ClipboardCheck className="w-8 h-8" />,
      title: 'Фиксированная смета',
      description:
        'Цена в договоре не меняется в процессе строительства. Никаких скрытых платежей и доплат.',
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: 'Сопровождение',
      description:
        'Персональный менеджер на всех этапах. Регулярные фотоотчёты и консультации 24/7.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-[#EEEEEE]"
    >
      <div className="container-custom">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1810] mb-4">
            Почему выбирают <span className="text-[#D4A853]">нас</span>
          </h2>
          <p className="text-lg text-[#6B6560] max-w-2xl mx-auto">
            За 11 лет работы мы построили более 180 домов и заслужили доверие 
            сотен семей в Сибири
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`group bg-white rounded-3xl p-8 border border-[#E8E2DA] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-[#D4A853]/30 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-[#D4A853]/10 flex items-center justify-center text-[#D4A853] mb-6 transition-all duration-300 group-hover:bg-[#D4A853] group-hover:text-[#2C1810]">
                {reason.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#2C1810] mb-3">
                {reason.title}
              </h3>
              <p className="text-[#6B6560] leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
