import { Link } from 'react-router-dom';
import { Search, TrendingUp, Clock } from 'lucide-react';
import { useState } from 'react';
import Navigation from '../sections/Navigation';

const allPosts = [
  {
    id: 1,
    title: '5 ошибок при выборе каркасного дома',
    slug: '5-oshibok-pri-vybore-karkasnogo-doma',
    excerpt: 'Рассказываем о самых частых ошибках, которые допускают будущие владельцы каркасных домов, и как их избежать.',
    date: 'Март 15, 2024',
    readTime: 7,
    image: '/images/blog/preview1.png',
    category: 'советы',
    tags: ['ошибки', 'выбор', 'советы'],
    author: {
      name: 'Алексей Иванов',
      role: 'Главный инженер'
    }
  },
  {
    id: 2,
    title: 'Почему каркасные дома идеальны для сибирского климата?',
    slug: 'pochemu-karkasnye-doma-idealny-dlya-sibiri',
    excerpt: 'Разбираем особенности каркасного строительства в суровых сибирских условиях и почему это оптимальный выбор.',
    date: 'Март 10, 2024',
    readTime: 5,
    image: '/images/blog/preview2.png',
    category: 'технологии',
    tags: ['сибирь', 'утепление', 'климат'],
    author: {
      name: 'Мария Сидорова',
      role: 'Архитектор'
    }
  },
  {
    id: 3,
    title: 'Современные утеплители: что выбрать для каркасного дома?',
    slug: 'sovremennye-utepliteli-dlya-karkasnogo-doma',
    excerpt: 'Сравнение популярных утеплителей: минеральная вата, Эковата, ППУ. Плюсы, минусы и рекомендации.',
    date: 'Апрель 5, 2024',
    readTime: 8,
    image: '/images/blog/preview3.png',
    category: 'технологии',
    tags: ['утеплители', 'материалы', 'сравнение'],
    author: {
      name: 'Сергей Петров',
      role: 'Технолог'
    }
  },
  {
    id: 4,
    title: 'Сколько стоит построить каркасный дом под ключ?',
    slug: 'stoimost-karkasnogo-doma-pod-klyuch',
    excerpt: 'Реальный расчет стоимости каркасного дома от фундамента до отделки. На чем можно сэкономить, а на чем нет.',
    date: 'Февраль 28, 2024',
    readTime: 10,
    image: '/images/blog/preview4.png',
    category: 'советы',
    tags: ['цена', 'расчет', 'бюджет'],
    author: {
      name: 'Алексей Иванов',
      role: 'Главный инженер'
    }
  },
  {
    id: 5,
    title: 'От brick-and-mortar к онлайн: интеграция каркасных домов в цифровую эпоху',
    slug: 'ot-brick-and-mortar-k-onlayn',
    excerpt: 'Как современные технологии меняют подход к строительству и продаже каркасных домов.',
    date: 'Февраль 20, 2024',
    readTime: 6,
    image: '/images/blog/preview5.png',
    category: 'рассуждения',
    tags: ['технологии', 'цифровизация'],
    author: {
      name: 'Елена Козлова',
      role: 'Маркетолог'
    }
  },
  {
    id: 6,
    title: 'Безопасность прежде всего: защита вашего каркасного дома',
    slug: 'bezopasnost-karkasnogo-doma',
    excerpt: 'Современные системы безопасности и защиты для каркасных домов. Как обезопасить свою семью и имущество.',
    date: 'Февраль 15, 2024',
    readTime: 9,
    image: '/images/blog/preview6.png',
    category: 'советы',
    tags: ['безопасность', 'защита'],
    author: {
      name: 'Дмитрий Волков',
      role: 'Эксперт по безопасности'
    }
  },
  {
    id: 6,
    title: 'Безопасность прежде всего: защита вашего каркасного дома',
    slug: 'bezopasnost-karkasnogo-doma',
    excerpt: 'Современные системы безопасности и защиты для каркасных домов. Как обезопасить свою семью и имущество.',
    date: 'Февраль 15, 2024',
    readTime: 9,
    image: '/images/blog/preview6.png',
    category: 'советы',
    tags: ['безопасность', 'защита'],
    author: {
      name: 'Дмитрий Волков',
      role: 'Эксперт по безопасности'
    }
  }
];

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('все');

  const categories = ['все', 'советы', 'технологии', 'рассуждения'];

  const filteredPosts = allPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'все' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Featured post (первый пост)
  const featuredPost = allPosts[0];

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white pt-20">
{/* Hero Section */}
<div className='relative overflow-hidden bg-gradient-to-br from-[#191919] to-[#2F2F2F] shadow-lg rounded-b-3xl'>
  {/* Декоративный фон */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-20 left-10 w-72 h-72 bg-[#D4A853] rounded-full blur-3xl" />
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4A853] rounded-full blur-3xl" />
  </div>
  
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
      
      {/* Левая часть */}
      <div className="max-w-2xl text-center lg:text-left">
        <div className="inline-flex items-center gap-2 bg-[#D4A853]/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-[#D4A853] rounded-full animate-pulse" />
          <span className="text-[#D4A853] text-sm font-medium uppercase tracking-wide">Блог эксперта</span>
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Блог
          <span className="text-[#D4A853] block mt-2">о каркасных домах</span>
        </h1>
        
        <p className="text-xl text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
          Полезные статьи, советы экспертов и глубокие разборы технологий каркасного строительства
        </p>
      </div>

{/* Правая часть — автор (ультра-минимализм) */}
<div className="flex items-center gap-5">
  <img
    src="/images/blog/Andrey.png"
    alt="Андрей Евсеенко"
    className="w-20 h-20 rounded-full object-cover border-2 border-[#D4A853]"
  />

  <div>
    <p className="text-sm text-gray-400 uppercase tracking-wide">Автор блога</p>
    <p className="text-xl font-bold text-white mt-0.5">
      Андрей Евсеенко
    </p>
    <p className="text-sm text-[#D4A853] mt-0.5">
      Эксперт по каркасному строительству
    </p>

    <div className="flex gap-3 mt-3">
      <a href="#" className="text-gray-400 hover:text-[#D4A853] transition">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9.04 15.46l-.38 5.35c.54 0 .78-.23 1.06-.5l2.55-2.44 5.29 3.87c.97.54 1.66.26 1.92-.9l3.48-16.3h.01c.31-1.45-.52-2.01-1.46-1.66L1.64 9.27c-1.4.54-1.38 1.32-.24 1.67l4.98 1.55L17.7 6.6c.54-.36 1.03-.16.62.2"/>
        </svg>
      </a>
      <a href="#" className="text-gray-400 hover:text-[#D4A853] transition">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.5 17h-1c-4 0-6.3-2.7-6.4-7h2.1c.1 3 1.4 4.3 2.5 4.6V10h2v2.7c1-.1 2-1.3 2.3-2.7h2c-.2 1.6-1.4 2.8-2.3 3.3.9.4 2.3 1.5 2.8 3.7h-2.2c-.3-1.3-1.2-2.3-2.6-2.4V17z"/>
        </svg>
      </a>
    </div>
  </div>
</div>
    </div>
  </div>
</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Featured Article */}
          <div className="mb-20">
            <div className="flex items-center gap-2 text-[#E85002] mb-4">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">Рекомендуемая статья</span>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Каркасный+дом';
                  }}
                />
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm text-[#A7A7A7] mb-3">
                  <span>{featuredPost.date}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime} мин чтения</span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-black mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-[#646464] text-lg mb-6">
                  {featuredPost.excerpt}
                </p>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 text-[#D4A853] font-semibold hover:gap-3 transition-all"
                >
                  Читать далее
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Articles Header */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-black mb-2">
              Недавние статьи
            </h2>
            <p className="text-[#646464]">
              Будьте в курсе наших последних идей
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12 flex flex-wrap gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A7A7A7]" />
              <input
                type="text"
                placeholder="Поиск..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#D4A853] focus:ring-2 focus:ring-[#D4A853]/20 outline-none transition-all"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#D4A853] text-white shadow-md'
                      : 'bg-gray-100 text-[#646464] hover:bg-gray-200'
                  }`}
                >
                  {cat === 'все' ? 'Все' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} className="group block">
                  <article className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden bg-gradient-to-r from-gray-100 to-gray-200">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.currentTarget.src = '/images/hero-house.jpg';
                        }}
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      {/* Author and Date */}
                      <div className="flex items-center gap-3 text-sm text-[#A7A7A7] mb-4">
                        <span>{post.author.name}</span>
                        <span>{post.date}</span>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-black mb-3 group-hover:text-[#D4A853] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      {/* Excerpt */}
                      <p className="text-[#646464] mb-4 line-clamp-2 flex-1">
                        {post.excerpt}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-xs text-[#A7A7A7] bg-gray-100 px-2 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Read More */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-[#d4a853] font-medium group-hover:translate-x-1 transition-transform">
                          Читать далее
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-[#646464]">Ничего не найдено</p>
              <p className="text-[#A7A7A7] mt-2">Попробуйте изменить параметры поиска</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Blog;