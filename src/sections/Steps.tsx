import { useEffect, useRef, useState } from 'react';
import { Clock, ArrowRight } from 'lucide-react';

const Steps = () => {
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

  const steps = [
    {
      number: '01',
      title: 'Консультация и проект',
      description:
        'Встречаемся на участке или в офисе, обсуждаем ваши пожелания, подбираем оптимальный проект дома под ваш бюджет и участок',
      time: '1-3 дня',
    },
    {
      number: '02',
      title: 'Договор и строительство',
      description:
        'Заключаем договор с фиксированной сметой, получаем разрешения и приступаем к строительству с еженедельными фотоотчётами',
      time: '45-65 дней',
    },
    {
      number: '03',
      title: 'Сдача и заселение',
      description:
        'Проводим финальную проверку качества работ, подписываем акт приёма и передаём ключи от готового дома с полным пакетом документов',
      time: '1-2 дня',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="steps"
      className="section-padding bg-white"
    >
      <div className="container-custom">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1810] mb-4">
            Три шага до <span className="text-[#D4A853]">нового дома</span>
          </h2>
          <p className="text-lg text-[#6B6560] max-w-2xl mx-auto">
            Простой и прозрачный процесс от первой встречи до заселения
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-16 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-[#D4A853]/30 via-[#D4A853] to-[#D4A853]/30" />

          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                <div className="bg-[#F8F4EC] rounded-3xl p-8 border border-[#E8E2DA] h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#D4A853]/30 group">
                  {/* Step Number */}
                  <div className="relative mb-8">
                    <div className="w-20 h-20 rounded-full bg-[#2C1810] flex items-center justify-center text-white text-2xl font-bold shadow-lg transition-all duration-300 group-hover:bg-[#D4A853] group-hover:text-[#2C1810] group-hover:scale-110">
                      {step.number}
                    </div>
                    {/* Ring Effect */}
                    <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-[#D4A853] opacity-0 scale-100 transition-all duration-300 group-hover:opacity-100 group-hover:scale-125" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#2C1810] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[#6B6560] leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Time Badge */}
                  <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm text-[#6B6560] border border-[#E8E2DA]">
                    <Clock className="w-4 h-4 text-[#D4A853]" />
                    {step.time}
                  </div>
                </div>

                {/* Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-12 -right-4 w-8 h-8 bg-[#D4A853] rounded-full items-center justify-center text-white z-10 shadow-lg">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;
