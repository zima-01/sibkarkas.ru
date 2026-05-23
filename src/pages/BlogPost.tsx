import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Tag,} from 'lucide-react';
import Navigation from '../sections/Navigation';

const allPosts = [
  {
    id: 1,
    title: '5 ошибок при выборе каркасного дома',
    slug: '5-oshibok-pri-vybore-karkasnogo-doma',
    content: `
      <p>Выбор каркасного дома — ответственное решение, которое повлияет на комфорт вашей семьи на десятилетия. К сожалению, многие будущие владельцы допускают ошибки, которые потом приходится дорого исправлять.</p>
      
      <h2>Ошибка 1: Экономия на проекте</h2>
      <p>Многие пытаются сэкономить на проектировании, скачивая готовые решения из интернета. Это приводит к тому, что дом не учитывает особенности вашего участка: рельеф, тип грунта, розу ветров. Профессиональный проект — это не просто чертежи, а документ, который гарантирует безопасность и долговечность конструкции.</p>
      <p>Наши специалисты всегда разрабатывают индивидуальные проекты с учетом всех особенностей участка и пожеланий клиента.</p>
      
      <h2>Ошибка 2: Неправильный выбор материалов</h2>
      <p>Экономия на материалах для каркасного дома — самая распространенная и опасная ошибка. Использование сырой древесины приводит к усадке, деформации и появлению щелей. Некачественный утеплитель теряет свои свойства уже через пару лет.</p>
      <p>Мы используем только камерную сушку и проверенных поставщиков материалов.</p>
      
      <h2>Ошибка 3: Отсутствие грамотной вентиляции</h2>
      <p>Каркасный дом — это герметичная конструкция. Без правильно спроектированной вентиляции в доме будет духота, повышенная влажность и риск появления плесени. Приточно-вытяжная вентиляция с рекуперацией — обязательный элемент современного каркасного дома.</p>
      
      <h2>Ошибка 4: Доверие непроверенным строителям</h2>
      <p>Каркасный дом требует высокой квалификации рабочих. Ошибки в узлах соединений, неправильная пароизоляция, отсутствие ветрозащиты — все это делает дом холодным и недолговечным. Всегда проверяйте портфолио и отзывы.</p>
      
      <h2>Ошибка 5: Экономия на отделке и инженерии</h2>
      <p>Дом — это не только стены и крыша. Качественная отделка, современная электрика, надежный водопровод и канализация — это то, что делает дом действительно комфортным для жизни. Наши клиенты получают дом "под ключ" с полной готовностью к заселению.</p>
    `,
    date: 'Март 15, 2024',
    readTime: 7,
    image: '/images/blog/preview1.png',
    category: 'советы',
    tags: ['ошибки', 'выбор', 'советы', 'строительство'],
    author: {
      name: 'Андрей Евсеенко',
      role: 'Главный проектировщик',
      avatar: '/images/blog/Andrey.png'
    }
  },
  {
    id: 2,
    title: 'Почему каркасные дома идеальны для сибирского климата?',
    slug: 'pochemu-karkasnye-doma-idealny-dlya-sibiri',
    content: `
      <p>Сибирский климат известен своими экстремальными температурами: от -40°C зимой до +35°C летом. Каркасные дома отлично справляются с этими вызовами благодаря современным технологиям и материалам.</p>
      
      <h2>Теплоэффективность</h2>
      <p>Благодаря современным утеплителям, каркасные дома отлично сохраняют тепло зимой и прохладу летом. Стены такого дома "дышат", обеспечивая комфортный микроклимат. При правильном утеплении затраты на отопление каркасного дома на 30-40% ниже, чем у кирпичного или брусового.</p>
      
      <h2>Быстрота строительства</h2>
      <p>В сибирских условиях важно построить дом быстро, пока позволяют погодные условия. Каркасный дом возводится за 2-3 месяца, включая отделку. Это особенно актуально в регионах с коротким строительным сезоном.</p>
      
      <h2>Сейсмостойкость и устойчивость к подвижкам грунта</h2>
      <p>Каркасные конструкции хорошо выдерживают подвижки грунта, что актуально для некоторых регионов Сибири. Легкий вес каркасного дома позволяет использовать менее мощный и дорогой фундамент.</p>
      
      <h2>Экологичность и здоровый микроклимат</h2>
      <p>В каркасных домах используются только экологичные материалы. Древесина создает особую атмосферу уюта и комфорта. Правильная вентиляция обеспечивает постоянный приток свежего воздуха.</p>
    `,
    date: 'March 10, 2024',
    readTime: 5,
    image: '/images/blog/siberia.jpg',
    category: 'технологии',
    tags: ['сибирь', 'утепление', 'климат', 'технологии'],
    author: {
      name: 'Андрей Евсеенко',
      role: 'Главный проектировщик',
      avatar: '/images/blog/Andrey.png'
    }
  },
  {
    id: 3,
    title: 'Безопасность прежде всего: защита вашего каркасного дома',
    slug: 'bezopasnost-karkasnogo-doma',
    content: `
      <p>Безопасность дома — это не только прочная конструкция, но и современные системы защиты. В этой статье мы расскажем, как обезопасить свой каркасный дом от различных угроз.</p>
      
      <h2>Пожарная безопасность</h2>
      <p>Современные каркасные дома обрабатываются антипиренами — составами, предотвращающими возгорание. Кроме того, используются негорючие утеплители (каменная вата). Электропроводка прокладывается в металлических рукавах.</p>
      
      <h2>Биологическая защита</h2>
      <p>Антисептическая обработка защищает древесину от гниения, плесени и насекомых. Это обязательный этап при строительстве каркасного дома. Гарантия на обработку составляет 25-30 лет.</p>
      
      <h2>Системы безопасности</h2>
      <p>Современные каркасные дома могут быть оснащены системами видеонаблюдения, датчиками движения, сигнализацией. Все это интегрируется в умный дом и управляется со смартфона.</p>
      
      <h2>Структурная безопасность</h2>
      <p>Правильно спроектированный и собранный каркас выдерживает ураганный ветер до 50 м/с и снеговые нагрузки до 500 кг/м². Это выше нормативных требований для большинства регионов.</p>
    `,
    date: 'February 15, 2024',
    readTime: 9,
    image: '/images/blog/security.jpg',
    category: 'советы',
    tags: ['безопасность', 'защита', 'технологии'],
    author: {
      name: 'Sam Pitak',
      role: 'Эксперт по безопасности',
      avatar: '/images/authors/sam.jpg'
    }
  }
];

const BlogPost = () => {
  const { slug } = useParams();
  const post = allPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-white pt-32 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-black mb-4">Article not found</h1>
            <Link to="/blog" className="text-[#E85002] hover:underline">
              Back to blog
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white pt-24">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back button */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#646464] hover:text-[#E85002] transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            Назад в блог
          </Link>

          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-4 text-[#646464] mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime} мин чтения</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-black mb-6">
              {post.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-4 py-6 border-y border-gray-100">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#E85002] to-[#C10801] flex items-center justify-center text-white font-bold text-lg">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-black">{post.author.name}</div>
                <div className="text-sm text-[#A7A7A7]">{post.author.role}</div>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="mb-8 rounded-2xl overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-auto object-cover"
              onError={(e) => {
                // Скрываем битое изображение и показываем заглушку
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent && !parent.querySelector('.fallback')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'fallback w-full h-64 flex items-center justify-center text-gray-400';
                    fallback.textContent = '🖼️ Изображение недоступно';
                    parent.appendChild(fallback);
      }
              }}
            />
          </div>

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none prose-headings:text-black prose-headings:font-bold prose-headings:mt-8 prose-headings:mb-4 prose-p:text-[#333333] prose-p:leading-relaxed prose-p:mb-4 prose-strong:text-black prose-a:text-[#E85002] prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-5 h-5 text-[#A7A7A7]" />
              <span className="font-semibold text-black">Теги:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="text-sm text-[#646464] bg-gray-100 px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Share buttons */}
          <div className="mt-8 flex items-center gap-4">
            <span className="font-semibold text-black">Поделиться:</span>
            <button className="p-2 rounded-full bg-gray-100 hover:bg-[#D4A853] hover:text-white transition-colors">
              {/* Telegram */}
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9.04 15.46l-.38 5.35c.54 0 .78-.23 1.06-.5l2.55-2.44 5.29 3.87c.97.54 1.66.26 1.92-.9l3.48-16.3h.01c.31-1.45-.52-2.01-1.46-1.66L1.64 9.27c-1.4.54-1.38 1.32-.24 1.67l4.98 1.55L17.7 6.6c.54-.36 1.03-.16.62.2"/>
              </svg>
            </button>
            <button className="p-2 rounded-full bg-gray-100 hover:bg-[#D4A853] hover:text-white transition-colors">
              {/* VK */}
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.5 17h-1c-4 0-6.3-2.7-6.4-7h2.1c.1 3 1.4 4.3 2.5 4.6V10h2v2.7c1-.1 2-1.3 2.3-2.7h2c-.2 1.6-1.4 2.8-2.3 3.3.9.4 2.3 1.5 2.8 3.7h-2.2c-.3-1.3-1.2-2.3-2.6-2.4V17z"/>
              </svg>
            </button>
          </div>

          {/* Navigation between posts */}
          <div className="mt-12 pt-8 border-t border-gray-200 flex justify-between">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-[#D4A853] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#e1b248] transition-colors"
            >
              ← Все статьи 
            </Link>
          </div>
        </article>
      </div>
    </>
  );
};

export default BlogPost;