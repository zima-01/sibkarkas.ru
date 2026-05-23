import { useEffect, useRef, useState } from 'react';
import { Play, Star, ArrowRight, MessageSquare, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Review {
  id: number;
  name: string;
  location: string;
  image: string;
  rating: number;
  text: string;
  project: string;
  isVideo: boolean;
  vkUrl: string;
}

interface AvitoReview {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
  image?: string;
}

const Reviews = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Review | null>(null);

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

  // Функция для получения embed URL из ссылки VK Video
  const getVkEmbedUrl = (url: string): string => {
    const match = url.match(/video(-?\d+_\d+)/);
    if (match) {
      return `https://vkvideo.ru/video_ext.php?oid=${match[1].split('_')[0]}&id=${match[1].split('_')[1]}&hd=1&autoplay=1`;
    }
    return url;
  };

  const videoReviews: Review[] = [
    {
      id: 1,
      name: 'Максимовщина',
      location: 'Максимовщина',
      image: '/images/reviews/maksimovshina_video.png', 
      rating: 5,
      text: 'Отличный дом, качественная работа! Спасибо команде за профессионализм.',
      project: 'Проект в Максимовщине',
      isVideo: true,
      vkUrl: 'https://vkvideo.ru/video-211750561_456239103?pl=-211750561_2',
    },
    {
      id: 2,
      name: 'Ерши',
      location: 'Ерши',
      image: '/images/reviews/ershi_video.png', 
      rating: 5,
      text: 'Быстрое строительство и отличный результат! Всем рекомендую.',
      project: 'Проект в Ершах',
      isVideo: true,
      vkUrl: 'https://vkvideo.ru/video-211750561_456239099?pl=-211750561_2',
    },
    {
      id: 3,
      name: 'Ольхон',
      location: 'Ольхон',
      image: '/images/reviews/olhon_video.png', // Замените на реальный скриншот
      rating: 5,
      text: 'Дом мечты на берегу Байкала. Спасибо за реализацию проекта!',
      project: 'Проект на Ольхоне',
      isVideo: true,
      vkUrl: 'https://vkvideo.ru/video-211750561_456239098?pl=-211750561_2',
    },
  ];

  const avitoReviews: AvitoReview[] = [
    {
      id: 1,
      name: 'Марина К.',
      rating: 5,
      text: 'Заказывали строительство бани. Работы выполнены качественно и в срок. Рекомендую!',
      date: '2 недели назад',
      image:"/images/reviews/inna.png",
    },
    {
      id: 2,
      name: 'Дмитрий В.',
      rating: 5,
      text: 'Второй раз обращаемся — сначала дом, теперь пристройка. Надёжная компания.',
      date: 'месяц назад',
      image:"/images/reviews/inna.png",
    },
  ];

  return (
    <>
      <section
        ref={sectionRef}
        id="reviews"
        className="section-padding bg-[#FAF7F2]"
      >
        <div className="container-custom">
          {/* Header */}
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-[#D4A853]/20 px-4 py-2 rounded-full mb-4">
              <MessageSquare className="w-4 h-4 text-[#D4A853]" />
              <span className="text-[#2C1810] text-sm font-medium">Отзывы клиентов</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1810] mb-4">
              Что говорят <span className="text-[#D4A853]">наши клиенты</span>
            </h2>
            <p className="text-lg text-[#6B6560] max-w-2xl mx-auto">
              Более 30 семей уже живут в домах, построенных нашей бригадой
            </p>
          </div>

          {/* Video Reviews Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {videoReviews.map((review, index) => (
              <div
                key={review.id}
                className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                {/* Video Thumbnail */}
                <div 
                  className="relative h-56 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedVideo(review)}
                >
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 transition-opacity group-hover:bg-black/40" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#D4A853] flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg">
                      <Play className="w-7 h-7 text-[#2C1810] ml-1" fill="currentColor" />
                    </div>
                  </div>

                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#D4A853]" fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-[#6B6560] text-sm leading-relaxed mb-4 line-clamp-3">
                    "{review.text}"
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-[#2C1810]">{review.name}</h4>
                      <p className="text-sm text-[#6B6560]">{review.location}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
                      <Play className="w-4 h-4 text-[#D4A853]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Avito Reviews */}
          <div
            className={`bg-white rounded-3xl p-8 shadow-lg mb-10 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#96c93d] flex items-center justify-center text-white font-bold text-lg">
                  А
                </div>
                <div>
                  <h3 className="font-bold text-[#2C1810]">Отзывы с Авито</h3>
                  <p className="text-sm text-[#6B6560]">Проверенные отзывы</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#2C1810]">4.9</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#D4A853]" fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>

<div className="grid md:grid-cols-2 gap-6">
  {avitoReviews.map((review) => (
    <div key={review.id} className="border border-[#E8E2DA] rounded-2xl p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-[#2C1810]">{review.name}</span>
        <span className="text-sm text-[#6B6560]">{review.date}</span>
      </div>
      <div className="flex items-center gap-1 mb-3">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="w-3 h-3 text-[#D4A853]" fill="currentColor" />
        ))}
      </div>
      
      {/* Скриншот отзыва */}
      <img
        src={review.image}
        alt={`Отзыв от ${review.name}`}
        className="w-full rounded-lg border border-gray-100 mt-2"
      />
    </div>
  ))}
</div>          </div>

          {/* CTA Button */}
          <div
            className={`text-center transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Link
              to="/reviews"
              className="inline-flex items-center gap-3 bg-[#d4a853] text-[#2C1810] px-8 py-4 rounded-full font-semibold transition-all hover:bg-[#E6B840] hover:-translate-y-1"
            >
              Посмотреть все отзывы
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Video Modal with VK Player */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            onClick={() => setSelectedVideo(null)}
          />
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative z-10 w-full max-w-4xl mx-4">
            <div className="text-center mb-4">
              <h3 className="text-white text-xl font-semibold">{selectedVideo.name}</h3>
              <p className="text-white/60">{selectedVideo.project}</p>
            </div>
            <div className="relative aspect-video bg-black/50 rounded-2xl overflow-hidden">
              <iframe
                src={getVkEmbedUrl(selectedVideo.vkUrl)}
                className="absolute top-0 left-0 w-full h-full"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;"
                allowFullScreen
                frameBorder="0"
                title={`Видео-отзыв от ${selectedVideo.name}`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Reviews;