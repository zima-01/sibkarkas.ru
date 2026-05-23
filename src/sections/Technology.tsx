import { useEffect, useRef, useState } from 'react';
import { Layers, Sun, CheckCircle } from 'lucide-react';

const Technology = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Layers className="w-7 h-7" />,
      title: 'Высокая прочность',
      description:
        'Не подвержены образованию трещин и деформации благодаря гибкой конструкции каркаса. Выдерживают сейсмические нагрузки до 9 баллов.',
    },
    {
      icon: <Sun className="w-7 h-7" />,
      title: 'Теплоизоляция',
      description:
        'Быстро отапливаются и долго сохраняют тепло, обеспечивая экономию на отоплении до 40% в суровых сибирских условиях.',
    },
    {
      icon: <CheckCircle className="w-7 h-7" />,
      title: 'Отсутствие усадки',
      description:
        'В коттедж можно заезжать сразу после отделки, не требуется времени на усадку конструкции. Экономия до 6 месяцев.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="technology"
      className="section-padding bg-[#F9F9F9]"
    >
      <div className="container-custom">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1810] mb-4">
            Строим дома
            <br />
            <span className="text-[#d4a853]">по каркасной технологии</span>
          </h2>
          <p className="text-lg text-[#6B6560] max-w-2xl">
            Каркасные дома получили широкое распространение во всём мире. Некоторые
            из них уже много веков служат людям, доказывая надёжность технологии.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/Ольхон-LOFT-7-1.jpg"
                alt="Строительство каркасного дома"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191919]/30 to-transparent" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#d4a853] text-[#2C1810] px-6 py-4 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold">11+</div>
              <div className="text-sm font-medium">лет опыта</div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group bg-[#191919] rounded-2xl p-6 transition-all duration-500 hover:translate-x-2 cursor-pointer ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-[#d4a853]/20 flex items-center justify-center text-[#d4a853] flex-shrink-0 transition-all group-hover:bg-[#D4A853] group-hover:text-[#2C1810]">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-[#AAA] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
