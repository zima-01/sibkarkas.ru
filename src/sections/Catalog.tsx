import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Ruler, BedDouble, Toilet, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

const Catalog = () => {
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

  const projects = [
    {
      image: '/images/project-1.jpg',
      title: 'Сканди 77',
      area: '77 м²',
      rooms: '3 комнаты',
      toilet: '2 туал.',
      price: 'от 5 600 000 ₽',
      tag: 'Хит продаж',
      photoCount: 3,
    },
    {
      image: '/images/project-2.jpg',
      title: 'Нордик 94',
      area: '94 м²',
      rooms: '4 комнаты',
      toilet: '2 туал.',
      price: 'от 7 200 000 ₽',
      tag: 'Премиум',
      photoCount: 3,
    },
    {
      image: '/images/project-3.jpg',
      title: 'Мини 65',
      area: '65 м²',
      rooms: '2 комнаты',
      toilet: '2 туал.',
      price: 'от 6 000 000 ₽',
      tag: 'Эконом',
      photoCount: 3,
    },
    {
      image: '/images/project-4.jpg',
      title: 'Фэмили 150',
      area: '150 м²',
      rooms: '5 комнат',
      toilet: '2 туал.',
      price: 'от 9 800 000 ₽',
      tag: 'Семейный',
      photoCount: 3,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-padding bg-[#F5F5F0] rounded-[40px] mx-2 sm:mx-4"
    >
      <div className="container-custom">
        {/* Header */}
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#191919] mb-3">
              Каталог наших
              <br />
              <span className="text-[#C49A48]">объектов за 2024 год</span>
            </h2>
            <p className="text-[#6B6560] text-lg">
              Каркасная технология строительства домов в России на пике популярности
            </p>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 bg-[#d4a853] text-[#2C1810] px-6 py-3 rounded-full font-semibold transition-all hover:bg-[#E6B840] hover:-translate-y-0.5 self-start sm:self-auto"
          >
            В каталог
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <Link
              key={index}
              to="/catalog"
              className={`group bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-pointer block ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#191919]/80 via-transparent to-transparent" />
                
                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#D4A853] text-[#191919] text-xs font-semibold px-3 py-1 rounded-full">
                    {project.tag}
                  </span>
                </div>

                {/* Photo Count */}
                <div className="absolute top-4 right-4">
                  <span className="bg-black/50 text-white text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                    <Home className="w-3 h-3" />
                    {project.photoCount} фото
                  </span>
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg mb-1">
                    {project.title}
                  </h3>
                  <p className="text-[#D4A853] font-semibold">{project.price}</p>
                </div>
              </div>

              {/* Details */}
              <div className="p-4">
                <div className="flex items-center gap-4 text-sm text-[#6B6560]">
                  <div className="flex items-center gap-1.5">
                    <Ruler className="w-4 h-4" />
                    {project.area}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BedDouble className="w-4 h-4" />
                    {project.rooms}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Toilet className="w-4 h-4" />
                    {project.toilet}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Catalog;
