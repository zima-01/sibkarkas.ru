import { useEffect, useRef, useState } from 'react';
import { HardHat, Wrench, Ruler, Award, Users, TrendingUp } from 'lucide-react';

const Team = () => {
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

  const teamFeatures = [
    { icon: <HardHat className="w-5 h-5" />, text: 'Опыт каждого специалиста — от 5 лет' },
    { icon: <Award className="w-5 h-5" />, text: 'Регулярное повышение квалификации' },
    { icon: <Wrench className="w-5 h-5" />, text: 'Собственная производственная база' },
    { icon: <Ruler className="w-5 h-5" />, text: 'Многоуровневый контроль качества' },
  ];

  const teamMembers = [
    {
      role: 'Руководитель-проектировщик',
      experience: '7 лет стажа',
      description: 'Лично участвует в строительстве, гарантируя надежность узлов на десятилетия',
      image: '/images/Team/Andrey.png'
    },
    {
      role: 'Ведущий мастер-столяр',
      experience: 'Богатый опыт',
      description: 'Владеет собственной мастерской для филигранной точности деревянных элементов',
      image: '/images/Team/Aleksey.png'

    },
    {
      role: 'Специалист по префаб-технологиям',
      experience: '7+ лет, 5 лет в Финляндии',
      description: 'Внедряет европейские стандарты и северные решения',
      image: '/images/Team/dmitriy.png'

    },
    {
      role: 'Молодой специалист',
      experience: 'Свежий взгляд',
      description: 'Сочетает инновационные подходы с опытом команды',
      image: '/images/founder.jpg'

    }
  ];

return (
    <section
      ref={sectionRef}
      id="team"
      className="py-24 bg-[#F5F5F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Content - Левый блок (текст) */}
          <div
            className={`order-2 lg:order-1 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            {/* Label */}
            <div className="inline-flex items-center gap-2 bg-[#D4A853]/15 backdrop-blur-sm px-5 py-2.5 rounded-full mb-8">
              <span className="w-2.5 h-2.5 bg-[#D4A853] rounded-full animate-pulse" />
              <span className="text-[#2C1810] text-sm font-semibold tracking-wide">Кто мы</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C1810] mb-6 leading-tight">
              Профессионалы
              <br />
              <span className="text-[#D4A853] relative inline-block">
                своего дела
                <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 200 4" fill="none">
                  <path d="M0 2 L200 2" stroke="#D4A853" strokeWidth="3" strokeDasharray="6 6"/>
                </svg>
              </span>
            </h2>

            {/* Main description */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-[#2C1810] mb-4 leading-relaxed">
                Объединение мастеров, для которых каркасное домостроение стало делом жизни
              </h3>
              <p className="text-[#5A5248] leading-relaxed">
                Мы — славянская команда, объединённая общей целью: создавать надёжные, 
                тёплые и долговечные дома. В основе нашего подхода — не просто технологии, 
                а личный опыт и ответственность каждого специалиста за результат.
              </p>
            </div>

            {/* Team Members Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {teamMembers.map((member, index) => (
                <div 
                  key={index}
                  className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-[#D4A853]/20 hover:border-[#D4A853]/40 transition-all hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#D4A853]/20 flex items-center justify-center flex-shrink-0 mt-0.5 overflow-hidden">
                      {member.image ? (
                       <img 
                         src={member.image} 
                          alt={member.role}
                         className="w-full h-full object-cover"
                       />
                       ) : (
                      <Users className="w-4 h-4 text-[#D4A853]" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C1810] text-sm mb-0.5">{member.role}</h4>
                      <p className="text-xs text-[#D4A853] font-medium mb-1">{member.experience}</p>
                      <p className="text-xs text-[#6B6560] leading-relaxed">{member.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="border-l-4 border-[#D4A853] pl-5">
              <p className="text-[#5A5248] italic leading-relaxed">
                «Вместе мы создаём дома, в которых хочется жить — где каждая деталь продумана, 
                каждый узел надёжен, а тепло сохраняется на долгие годы»
              </p>
              <p className="text-[#D4A853] font-semibold mt-2 text-sm">
                — Команда СИБКАРКАС
              </p>
            </div>
          </div>

          {/* Image and Advantages - Правый блок (фото + преимущества) */}
          <div
            className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="sticky top-8">
              {/* Фотография */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-6">
                <img
                  src="/images/sitting-roofman.jpg"
                  alt="Команда Сибирский Каркас"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/60 via-transparent to-transparent" />
                
              </div>

              {/* Key advantages - ТЕПЕРЬ ПОД ФОТОГРАФИЕЙ */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#D4A853]/10">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#D4A853]" />
                  <h4 className="font-semibold text-[#2C1810]">Наши преимущества</h4>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {teamFeatures.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-[#2C1810] group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#D4A853]/15 flex items-center justify-center text-[#D4A853] group-hover:bg-[#D4A853]/25 transition-colors">
                        {feature.icon}
                      </div>
                      <span className="text-sm font-medium">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;