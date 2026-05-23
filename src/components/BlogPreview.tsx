import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BlogCard from './BlogCard';

const recentPostsData = [
  {
    id: 1,
    title: '5 ошибок при выборе каркасного дома',
    slug: '5-oshibok-pri-vybore-karkasnogo-doma',
    excerpt: 'Рассказываем о самых частых ошибках, которые допускают будущие владельцы каркасных домов.',
    date: '2024-03-15',
    readTime: 7,
    image: '/images/blog/preview1.png',
    category: 'советы'
  },
  {
    id: 2,
    title: 'Почему каркасные дома идеальны для сибирского климата?',
    slug: 'pochemu-karkasnye-doma-idealny-dlya-sibiri',
    excerpt: 'Разбираем особенности каркасного строительства в суровых сибирских условиях.',
    date: '2024-03-10',
    readTime: 5,
    image: '/images/blog/preview2.png',
    category: 'технологии'
  },
  {
    id: 3,
    title: 'Современные утеплители: что выбрать для каркасного дома?',
    slug: 'sovremennye-utepliteli-dlya-karkasnogo-doma',
    excerpt: 'Сравнение популярных утеплителей: минеральная вата, Эковата, ППУ.',
    date: '2024-03-05',
    readTime: 8,
    image: '/images/blog/preview3.png',
    category: 'технологии'
  }
];

const BlogPreview = () => {
  const recentPosts = recentPostsData.slice(0, 3);

  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#F9F9F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Блог о каркасном строительстве
          </h2>
          <p className="text-xl text-[#646464] max-w-2xl mx-auto">
            Полезные статьи, советы экспертов и интересные рассуждения
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {recentPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-[#D4A853] text-[#2C1810] px-8 py-4 rounded-full font-semibold hover:bg-[#E6B840] hover:-translate-y-1 transition-all duration-300 group"
          >
            Все статьи
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;