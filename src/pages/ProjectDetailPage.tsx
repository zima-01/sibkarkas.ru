import { useEffect, useState,} from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Phone, Mail, X } from 'lucide-react';
import Navigation from '../sections/Navigation';
import type { Project } from './CatalogPage';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const project = location.state?.project as Project;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const nextImage = () => {
    if (project) {
      setCurrentImageIndex((prev) => 
        prev === project.gallery.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (project) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? project.gallery.length - 1 : prev - 1
      );
    }
  };

  const openModal = (index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

// Обработчик для десктопной версии
const handleContactClick = () => {
  navigate('/');
  // Даем время на загрузку страницы и затем прокручиваем
  setTimeout(() => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, 100);
};

  // Обработчики свайпов для мобильной версии
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) {
      // Свайп влево - следующее фото
      nextImage();
    }
    if (touchStart - touchEnd < -50) {
      // Свайп вправо - предыдущее фото
      prevImage();
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  if (!project) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#191919] mb-4">Проект не найден</h2>
            <Link to="/catalog" className="text-[#D4A853] hover:underline">
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-[#FAF7F2]">
        <div className="container mx-auto px-6 py-10">
          {/* Кнопка назад */}
          <Link 
            to="/catalog" 
            className="inline-flex items-center gap-2 text-[#6a5429] hover:text-[#BE974A] mb-6 mt-16 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад в каталог
          </Link>
          
          {/* Заголовок */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span
                className={`text-sm font-semibold px-3 py-1 rounded-full ${
                  project.tag === 'Хит продаж'
                    ? 'bg-red-500 text-white'
                    : project.tag === 'Премиум'
                    ? 'bg-purple-500 text-white'
                    : project.tag === 'Новинка'
                    ? 'bg-green-500 text-white'
                    : 'bg-[#F26076] text-white'
                }`}
              >
                {project.tag}
              </span>
              <span className="text-[#D4A853] font-semibold text-2xl">
                {project.price}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#191919]">
              {project.title}
            </h1>
          </div>

          {/* Галерея: основное фото слева + миниатюры справа */}
          <div className="grid lg:grid-cols-3 gap-6 mb-10">
            {/* Основное фото */}
            <div 
              className="lg:col-span-2 relative bg-[#1a1a1a] rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => openModal(currentImageIndex)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={project.gallery[currentImageIndex]}
                alt={`${project.title} - фото ${currentImageIndex + 1}`}
                className="w-full h-[400px] lg:h-[500px] object-contain"
              />
              
              {/* Стрелка влево */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              {/* Стрелка вправо */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Счетчик фото */}
              <div className="absolute bottom-3 right-3 bg-black/50 text-white px-2 py-1 rounded-lg text-sm">
                {currentImageIndex + 1} / {project.gallery.length}
              </div>

              {/* Индикатор нажатия для увеличения */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="bg-black/50 text-white px-3 py-1.5 rounded-full text-sm">
                  Нажмите для увеличения
                </span>
              </div>
            </div>

            {/* Миниатюры справа - скролл если много фото */}
            <div className="lg:col-span-1">
              <div className={`grid grid-cols-3 lg:grid-cols-1 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar`}>
                {project.gallery.map((image, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative rounded-xl overflow-hidden aspect-square transition-all duration-300 ${
                      currentImageIndex === idx
                        ? 'ring-2 ring-[#D4A853] ring-offset-2'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${project.title} миниатюра ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Информация о проекте */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Левая колонка - описание */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h2 className="text-2xl font-bold text-[#191919] mb-4">
                  Описание проекта
                </h2>
                <div className="prose prose-lg max-w-none text-[#6B6560]">
                  <p className="whitespace-pre-line leading-relaxed">
                    {project.detailedDescription || project.description}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-[#191919] mb-4">
                  Особенности
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[#191919]">
                      <svg className="w-5 h-5 text-[#D4A853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Правая колонка - характеристики и контакты */}
            <div>
              {project.specifications && (
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                  <h3 className="text-xl font-bold text-[#191919] mb-4">
                    Технические характеристики
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                      <span className="text-[#6B6560]">Площадь:</span>
                      <span className="font-semibold text-[#191919]">{project.area}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                      <span className="text-[#6B6560]">Комнаты:</span>
                      <span className="font-semibold text-[#191919]">{project.rooms}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                      <span className="text-[#6B6560]">Санузлы:</span>
                      <span className="font-semibold text-[#191919]">{project.toilet}</span>
                    </div>
                    {project.specifications.wallMaterial && (
                      <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                        <span className="text-[#6B6560]">Материал стен:</span>
                        <span className="font-semibold text-[#191919] text-right">
                          {project.specifications.wallMaterial}
                        </span>
                      </div>
                    )}
                    {project.specifications.foundation && (
                      <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                        <span className="text-[#6B6560]">Фундамент:</span>
                        <span className="font-semibold text-[#191919] text-right">
                          {project.specifications.foundation}
                        </span>
                      </div>
                    )}
                    {project.specifications.roofing && (
                      <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                        <span className="text-[#6B6560]">Кровля:</span>
                        <span className="font-semibold text-[#191919] text-right">
                          {project.specifications.roofing}
                        </span>
                      </div>
                    )}
                    {project.specifications.ceilingHeight && (
                      <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                        <span className="text-[#6B6560]">Высота потолков:</span>
                        <span className="font-semibold text-[#191919]">
                          {project.specifications.ceilingHeight}
                        </span>
                      </div>
                    )}
                    {project.specifications.insulation && (
                      <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                        <span className="text-[#6B6560]">Утепление:</span>
                        <span className="font-semibold text-[#191919]">
                          {project.specifications.insulation}
                        </span>
                      </div>
                    )}
                    {project.specifications.warranty && (
                      <div className="flex justify-between py-2 border-b border-[#E8E2DA]">
                        <span className="text-[#6B6560]">Гарантия:</span>
                        <span className="font-semibold text-[#191919]">
                          {project.specifications.warranty}
                        </span>
                      </div>
                    )}
                    {project.specifications.buildTime && (
                      <div className="flex justify-between py-2">
                        <span className="text-[#6B6560]">Срок строительства:</span>
                        <span className="font-semibold text-[#191919]">
                          {project.specifications.buildTime}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="bg-gradient-to-br from-[#191919] to-[#1a0f0a] rounded-2xl p-6 text-white sticky top-24">
                <h3 className="text-xl font-bold mb-2">Нужна консультация?</h3>
                <p className="text-white/70 text-sm mb-4">
                  Ответим на все вопросы, поможем с выбором и рассчитаем стоимость
                </p>
      <button
    onClick={handleContactClick}
    className="block w-full bg-[#D4A853] text-center py-3 rounded-xl font-semibold hover:bg-[#BE974A] transition-colors mb-3"
  >
    Связаться с нами
  </button>                <div className="space-y-2 text-sm">
                  <a href="tel:+79087737878" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                    +7 908 773 78 78
                  </a>
                  <a href="mailto:sib.karkas@yandex.ru" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                    sib.karkas@yandex.ru
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Модальное окно для полноэкранного просмотра */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeModal}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {/* Кнопка закрытия */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Изображение */}
            <img
              src={project.gallery[currentImageIndex]}
              alt={`${project.title} - полноэкранный режим`}
              className="max-w-full max-h-full object-contain"
            />

            {/* Стрелка влево */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Стрелка вправо */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Счетчик */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
              {currentImageIndex + 1} / {project.gallery.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectDetailPage;