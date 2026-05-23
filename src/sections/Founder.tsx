import { useEffect, useRef, useState } from 'react';
import { Quote, Award, Building, Users } from 'lucide-react';

const Founder = () => {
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

  const achievements = [
    { icon: <Building className="w-5 h-5" />, value: '30+', label: 'построенных домов' },
    { icon: <Users className="w-5 h-5" />, value: '5', label: 'специалистов в штате' },
    { icon: <Award className="w-5 h-5" />, value: '10', label: 'лет опыта' },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-gradient-to-br from-[#1D1616] to-[#4f4c4c]"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/andreyfoto.jpg"
                alt="Андрей Евсеенко — основатель Сибирский Каркас"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/50 to-transparent" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#D4A853] text-[#2C1810] px-8 py-5 rounded-2xl shadow-xl">
              <div className="text-4xl font-bold">10+</div>
              <div className="text-sm font-medium">лет в строительстве</div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {/* Label */}
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#D4A853] rounded-full" />
              <span className="text-white/80 text-sm font-medium">Основатель компании</span>
            </div>

            {/* Name & Title */}
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Андрей Евсеенко
            </h2>
            <p className="text-[#D4A853] text-lg font-medium mb-6">
              Руководитель проектировщик
            </p>

            {/* Quote */}
            <div className="relative mb-8">
              <Quote className="absolute -top-2 -left-2 w-8 h-8 text-[#D4A853]/30" />
              <blockquote className="text-white/90 text-lg leading-relaxed pl-6 border-l-2 border-[#D4A853]">
                Строительство — это не просто возведение стен, это создание пространства,
                 где рождаются идеи, живут семьи и достигаются цели. Более 7 лет я лично контролирую каждый этап: 
                 от проекта до финальной отделки. Моя философия — <strong>честность, открытость и внимание к деталям.</strong> Вместе с моей командой мы превращаем сложные инженерные задачи в эстетичные и функциональные решения.
                <p>Мои объекты — это дома и реновации, где современные технологии встречаются с проверенными стандартами качества. 
                  Я использую только сертифицированные материалы, а главная награда для меня и моей команды — довольные клиенты, которые рекомендуют нас друзьям.</p> 
                <p>«Каждый объект — как часть моей архитектурной истории. Мы строим не просто здания, мы создаем основу для вашего будущего».</p>
 
              </blockquote>
            </div>

            {/* Bio */}
            <p className="text-white/70 leading-relaxed mb-8">
              Более 10 лет специализируется на 
              каркасном строительстве в сибирском климате. Лично контролирует каждый 
              этап работ и консультирует клиентов по всем вопросам строительства.
            </p>

            {/* Achievements */}
            <div className="grid grid-cols-3 gap-4">
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center transition-all hover:bg-white/15"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D4A853]/20 flex items-center justify-center text-[#D4A853] mx-auto mb-2">
                    {item.icon}
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {item.value}
                  </div>
                  <div className="text-xs text-white/60">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
