import { ArrowRight, Clock, Shield, Home } from 'lucide-react';

const Hero = () => {
  const stats = [
    {
      icon: <Clock className="w-5 h-5" />,
      value: '65',
      suffix: '~',
      label: 'дней средний срок строительства',
      gradient: 'from-[#D4A853] to-[#E8D5A3]',
    },
    {
      icon: <Shield className="w-5 h-5" />,
      value: '5',
      suffix: '',
      label: 'лет гарантии на построенный дом',
      gradient: 'from-[#4A7C59] to-[#6B9E7C]',
    },
    {
      icon: <Home className="w-5 h-5" />,
      value: '30+',
      suffix: '',
      label: 'домов построено с 2019 года',
      gradient: 'from-[#5B8DB8] to-[#7BA3C8]',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/project-2.jpg"
          alt="Каркасный дом в сибирском лесу"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#191919]/90 via-[#191919]/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Готовый каркасный дом от{' '}
              <span className="text-[#D4A853]">100 м²</span> под ключ за{' '}
              <span className="text-[#D4A853]">2 месяца</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-white/80 max-w-xl mb-8 leading-relaxed">
              Построим продуманный и экологичный дом с повышенной теплоэффективностью 
              для вашей комфортной семейной жизни в сибирском климате
            </p>

            {/* CTA Button */}
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
               }
              }}
              className="inline-flex items-center gap-3 bg-[#d4a853] text-[#2C1810] px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:bg-[#E6B840] hover:-translate-y-1 hover:shadow-xl group"
            >
              Оставить заявку
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-4 mt-12">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 transition-all duration-300 hover:bg-white/15 hover:-translate-y-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white mb-3`}
                  >
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-sm text-white/70 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Floating Card */}
          <div className="hidden lg:flex justify-end">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl animate-float max-w-xs">
              <div className="text-sm text-[#6B6560] mb-2">Телефон для связи</div>
              <a
                href="tel:+79087737878"
                className="text-2xl font-bold text-[#2C1810] hover:text-[#D4A853] transition-colors"
              >
                +7 908 773 78 78
              </a>
              <div className="mt-4 pt-4 border-t border-[#E8E2DA]">
                <div className="flex items-center gap-2 text-sm text-[#6B6560]">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Принимаем звонки с 9:00 до 20:00
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:block">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
