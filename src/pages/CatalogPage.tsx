import { useEffect, useRef } from 'react';
import { ArrowLeft, Ruler, BedDouble, Home, Check, Toilet } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../sections/Navigation';

export interface Project {
  id: number;
  image: string;
  gallery: string[];
  title: string;
  area: string;
  rooms: string;
  price: string;
  tag: string;
  description: string;
  features: string[];
  toilet?: string;
  specifications?: {
    wallMaterial?: string;
    foundation?: string;
    roofing?: string;
    ceilingHeight?: string;
    insulation?: string;
    warranty?: string;
    buildTime?: string;
  };
  detailedDescription?: string;
}

const CatalogPage = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      image: '/images/project-1.jpg',
      gallery: [
        '/images/project-1.jpg',
        '/images/project-2.jpg',
        '/images/project-3.jpg',
        '/images/project-3.jpg',
        '/images/project-3.jpg',
        '/images/project-3.jpg',
        '/images/project-3.jpg',

      ],
      title: 'Сканди 77',
      area: '77 м²',
      rooms: '3 комнаты',
      toilet: '2 туалета',
      price: 'от 5 600 000 ₽',
      tag: 'Хит продаж',
      description:
        'Современный скандинавский дом с панорамными окнами и террасой. Идеально подходит для небольшой семьи.',
      features: [
        'Панорамные окна',
        'Терраса 15 м²',
        'Каркас из сухого бруса',
        'Утепление 200 мм',
      ],
      detailedDescription: `Дом "Сканди 77" воплощает в себе лучшие традиции скандинавского дизайна и современные технологии строительства. 
      
Панорамные окна наполняют пространство естественным светом, а просторная терраса станет любимым местом для утреннего кофе или вечерних посиделок с семьей.

Каркас из сухого строганого бруса обеспечивает идеальную геометрию и минимальную усадку. Утепление толщиной 200 мм позволяет комфортно проживать в доме круглый год, существенно экономя на отоплении.`,
      specifications: {
        wallMaterial: 'Сухой строганый брус 150х150 мм',
        foundation: 'Свайно-винтовой фундамент',
        roofing: 'Мягкая черепица',
        ceilingHeight: '2.8 м (первый этаж)',
        insulation: 'Rockwool 200 мм',
        warranty: '5 лет на конструкцию',
        buildTime: '3-4 недели',
      },
    },
    {
      id: 2,
      image: '/images/project-2.jpg',
      gallery: [
        '/images/project-2.jpg',
        '/images/project-1.jpg',
        '/images/project-4.jpg',
      ],
      title: 'Нордик 94',
      area: '94 м²',
      rooms: '4 комнаты',
      toilet: '2 туалета',
      price: 'от 7 200 000 ₽',
      tag: 'Премиум',
      description:
        'Двухэтажный дом с современным дизайном и большой террасой. Просторная планировка для комфортной жизни.',
      features: [
        'Два этажа',
        'Терраса 25 м²',
        'Высокие потолки 3 м',
        'Мансарда с окнами',
      ],
      detailedDescription: `"Нордик 94" – это двухэтажный дом для тех, кто ценит пространство и комфорт. Современный дизайн фасада сочетается с продуманной планировкой внутренних помещений.

На первом этаже расположены просторная кухня-гостиная, санузел и котельная. Второй этаж вмещает 4 спальни и второй санузел.`,
      specifications: {
        wallMaterial: 'Клееный брус 200х200 мм',
        foundation: 'Монолитная плита',
        roofing: 'Металлочерепица',
        ceilingHeight: '3 м',
        insulation: 'Rockwool 250 мм',
        warranty: '7 лет на конструкцию',
        buildTime: '5-6 недель',
      },
    },
    {
      id: 3,
      image: '/images/project-3.jpg',
      gallery: [
        '/images/project-3.jpg',
        '/images/project-1.jpg',
        '/images/project-2.jpg',
      ],
      title: 'Мини 65',
      area: '65 м²',
      rooms: '2 комнаты',
      toilet: '2 туалета',
      price: 'от 6 000 000 ₽',
      tag: 'Эконом',
      description:
        'Компактный минималистичный дом для пары или небольшой семьи. Оптимальное соотношение цены и качества.',
      features: [
        'Минималистичный дизайн',
        'Панорамное остекление',
        'Энергоэффективность',
        'Быстрое строительство',
      ],
      specifications: {
        wallMaterial: 'Каркас из сухой доски 150х50 мм',
        foundation: 'Свайно-винтовой',
        roofing: 'Профнастил',
        ceilingHeight: '2.5 м',
        insulation: 'Rockwool 150 мм',
        warranty: '3 года на конструкцию',
        buildTime: '2-3 недели',
      },
    },
    {
      id: 4,
      image: '/images/project-4.jpg',
      gallery: [
        '/images/project-4.jpg',
        '/images/project-2.jpg',
        '/images/project-3.jpg',
      ],
      title: 'Фэмили 150',
      area: '150 м²',
      rooms: '5 комнат',
      toilet: '2 туалета',
      price: 'от 9 800 000 ₽',
      tag: 'Семейный',
      description:
        'Просторный семейный дом с гаражом и ландшафтным дизайном. Всё для большой семьи.',
      features: [
        'Гараж на 2 машины',
        '5 спален',
        'Кабинет',
        'Большая кухня-гостиная',
      ],
      specifications: {
        wallMaterial: 'Газобетон 400 мм + облицовка кирпичом',
        foundation: 'Монолитная плита',
        roofing: 'Керамическая черепица',
        ceilingHeight: '2.9 м',
        insulation: 'Пеноплекс 100 мм',
        warranty: '10 лет на конструкцию',
        buildTime: '8-10 недель',
      },
    },
    {
      id: 5,
      image: '/images/hero-house.jpg',
      gallery: [
        '/images/hero-house.jpg',
        '/images/project-1.jpg',
        '/images/project-4.jpg',
      ],
      title: 'Барн 120',
      area: '120 м²',
      rooms: '4 комнаты',
      toilet: '2 туалета',
      price: 'от 8 500 000 ₽',
      tag: 'Новинка',
      description:
        'Стильный дом в стиле барнхаус с высокими потолками и панорамными окнами.',
      features: [
        'Стиль барнхаус',
        'Высокие потолки',
        'Панорамные окна',
        'Терраса',
      ],
      specifications: {
        wallMaterial: 'ЛСТК + утеплитель',
        foundation: 'Свайный',
        roofing: 'Фальцевая кровля',
        ceilingHeight: '3.2 м',
        insulation: 'Rockwool 200 мм',
        warranty: '5 лет на конструкцию',
        buildTime: '4-5 недель',
      },
    },
    {
      id: 6,
      image: '/images/technology.jpg',
      gallery: [
        '/images/technology.jpg',
        '/images/project-2.jpg',
        '/images/project-3.jpg',
      ],
      title: 'Классик 85',
      area: '85 м²',
      rooms: '3 комнаты',
      toilet: '2 туалета',
      price: 'от 6 800 000 ₽',
      tag: 'Классика',
      description:
        'Классический каркасный дом с традиционной планировкой и современными материалами.',
      features: [
        'Классический дизайн',
        '3 спальни',
        'Веранда',
        'Кладовая',
      ],
      specifications: {
        wallMaterial: 'Каркасная технология с ОСБ',
        foundation: 'Ленточный мелкозаглубленный',
        roofing: 'Металлочерепица',
        ceilingHeight: '2.7 м',
        insulation: 'Rockwool 150 мм',
        warranty: '5 лет на конструкцию',
        buildTime: '3-4 недели',
      },
    },
  ];

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-[#FAF7F2]">
        {/* Header */}
        <header className="bg-[#191919] text-white py-6 sticky top-0 z-40">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">На главную</span>
              </Link>
              <Link to="/" className="text-2xl font-bold font-['Montserrat']">
                СИБ<span className="text-[#D4A853]">КАРКАС</span>
              </Link>
              <a
                href="tel:+79999999999"
                className="hidden sm:flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <span>+7 (999) 999-99-99</span>
              </a>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <section ref={sectionRef} className="py-12">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1810] mb-4">
                Каталог <span className="text-[#d4a853]">проектов</span>
              </h1>
              <p className="text-lg text-[#6B6560] max-w-2xl mx-auto">
                Выберите подходящий проект дома из нашей коллекции. Каждый проект 
                можно адаптировать под ваши потребности.
              </p>
            </div>

            {/* Projects Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={`/catalog/${project.id}`}
                  state={{ project }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl block"
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 via-transparent to-transparent" />

                    {/* Tag */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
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
                    </div>

                    {/* Gallery Indicator */}
                    <div className="absolute top-4 right-4">
                      <span className="bg-black/50 text-white text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                        <Home className="w-3 h-3" />
                        {project.gallery.length} фото
                      </span>
                    </div>

                    {/* Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-white font-bold text-xl mb-1">
                        {project.title}
                      </h3>
                      <p className="text-[#D4A853] font-semibold text-lg">
                        {project.price}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <div className="flex items-center gap-4 text-sm text-[#6B6560] mb-4">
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

                    <p className="text-[#6B6560] text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-sm text-[#2C1810]"
                        >
                          <Check className="w-4 h-4 text-[#D4A853] flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-5 pt-4 border-t border-[#E8E2DA]">
                      <span className="text-[#6a5429] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                        Смотреть детали
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
              <p className="text-[#6B6560] mb-4">
                Не нашли подходящий проект? Мы можем разработать индивидуальный проект 
                специально для вас.
              </p>
              <Link
                to="/#contacts"
                className="inline-flex items-center gap-3 bg-[#D4A853] text-white px-8 py-4 rounded-full font-semibold transition-all hover:bg-[#BE974A] hover:-translate-y-1"
              >
                Получить консультацию
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default CatalogPage;