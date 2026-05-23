import { useEffect, useRef, useState } from 'react';
import { Play, Star, MessageSquare, X } from 'lucide-react';
import Navigation from '../sections/Navigation';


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
  text?: string;
  image?: string;
  date: string;
}



const Reviews = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Review | null>(null);
  const [selectedImage, setSelectedImage] = useState<AvitoReview | null>(null);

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
      image: '/images/reviews/olhon_video.png',
      rating: 5,
      text: 'Дом мечты на берегу Байкала. Спасибо за реализацию проекта!',
      project: 'Проект на Ольхоне',
      isVideo: true,
      vkUrl: 'https://vkvideo.ru/video-211750561_456239098?pl=-211750561_2',
    },
    {
      id: 4,
      name: 'Новогрудинино',
      location: 'Новогрудинино',
      image: '/images/reviews/novogrudinino_video.png',
      rating: 5,
      text: 'Дом мечты на берегу Байкала. Спасибо за реализацию проекта!',
      project: 'Проект в Новогрудинино',
      isVideo: true,
      vkUrl: 'https://vkvideo.ru/video-211750561_456239097?pl=-211750561_2',
    },
    {
      id: 5,
      name: 'Ся-3',
      location: 'Ся-3',
      image: '/images/reviews/svetliy_yar3.png',
      rating: 5,
      text: 'Дом мечты на берегу Байкала. Спасибо за реализацию проекта!',
      project: 'Проект на Ольхоне',
      isVideo: true,
      vkUrl: 'https://vkvideo.ru/video-211750561_456239110',
    },
  ];

  const avitoReviews: AvitoReview[] = [
    {
      id: 1,
      name: 'Ольга',
      rating: 5,
      image: '/images/reviews/olga.png', 
      date: '2 недели назад',
    },
    {
      id: 2,
      name: 'Инна',
      rating: 5,
      image: '/images/reviews/inna.png', 
      date: 'месяц назад',
    },
    {
      id: 3,
      name: 'Александр',
      rating: 5,
      image: '/images/reviews/aleksandr.png', 
      date: 'месяц назад',
    },
    {
      id: 4,
      name: 'Алексей',
      rating: 5,
      image: '/images/reviews/alexey.png', 
      date: 'месяц назад',
    },
    {
      id: 5,
      name: 'Андрей',
      rating: 5,
      image: '/images/reviews/andrey.png', 
      date: 'месяц назад',
    },
    {
      id: 6,
      name: 'Евгений',
      rating: 5,
      image: '/images/reviews/evgeny.png', 
      date: 'месяц назад',
    },
    {
      id: 7,
      name: 'Отделка.38',
      rating: 5,
      image: '/images/reviews/otdelka38.png', 
      date: 'месяц назад',
    },
    {
      id: 8,
      name: 'Светлана',
      rating: 5,
      image: '/images/reviews/svetlana.png', 
      date: 'месяц назад',
    },
  ];

  return (
    <>
    <Navigation />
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
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#D4A853] flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg">
                      <Play className="w-7 h-7 text-[#2C1810] ml-1" fill="currentColor" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-[#2C1810] text-xs font-semibold px-3 py-1 rounded-full">
                      {review.project}
                    </span>
                  </div>
                </div>

                <div className="p-5">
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

          {/* Avito Reviews with Images */}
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
                  <p className="text-sm text-[#6B6560]">Проверенные отзывы с фото</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#2C1810]">5.0</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#D4A853]" fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {avitoReviews.map((review) => (
                <div 
                  key={review.id} 
                  className="border border-[#E8E2DA] rounded-2xl p-5 cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => setSelectedImage(review)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-[#2C1810]">{review.name}</span>
                    <span className="text-sm text-[#6B6560]">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-[#D4A853]" fill="currentColor" />
                    ))}
                  </div>
                  
                  {/* Фото отзыва вместо текста */}
                  {review.image ? (
                    <div className="mt-3 rounded-xl overflow-hidden border border-gray-100">
                      <img
                        src={review.image}
                        alt={`Отзыв от ${review.name}`}
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className="p-2 text-center text-xs text-[#6B6560] bg-gray-50">
                        Нажмите для увеличения
                      </div>
                    </div>
                  ) : (
                    <p className="text-[#6B6560] text-sm mt-2">{review.text || 'Нет описания'}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
        </div>
      </section>

      {/* Video Modal */}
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
                 frameBorder="0"
                 title={`Видео-отзыв от ${selectedVideo.name}`}
               />
            </div>
          </div>
        </div>
      )}

      {/* Image Modal для увеличения фото отзыва */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative z-10 w-full max-w-2xl mx-4">
            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-bold text-[#2C1810]">{selectedImage.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(selectedImage.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#D4A853]" fill="currentColor" />
                  ))}
                  <span className="text-sm text-[#6B6560] ml-2">{selectedImage.date}</span>
                </div>
              </div>
              <img
                src={selectedImage.image}
                alt={`Отзыв от ${selectedImage.name}`}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Reviews;