import { Link } from 'react-router-dom';

interface PostType {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: number;
  image: string;
  category: string;
}

const BlogCard = ({ post }: { post: PostType }) => {
  return (
    <Link to={`/blog/${post.slug}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col border border-gray-100">
        <div className="relative h-56 overflow-hidden bg-gradient-to-r from-black via-[#C10801] to-[#d4a853] flex items-center justify-center">
          <img 
    src={post.image} 
    alt={post.title}
    className="w-full h-full object-cover"
  />
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-4 text-sm text-[#A7A7A7] mb-3">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime} мин чтения</span>
          </div>
          <h3 className="text-xl font-bold text-black mb-3 group-hover:text-[#d4a853] transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-[#646464] mb-4 line-clamp-3 flex-1">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-[#d4a853] font-medium group-hover:translate-x-1 transition-transform">
              Читать →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;