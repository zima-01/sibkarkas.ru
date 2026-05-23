export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: number;
  image: string;
  category: 'советы' | 'технологии' | 'рассуждения' | 'новости';
  tags: string[];
  author: {
    name: string;
    avatar?: string;
    role: string;
  };
}