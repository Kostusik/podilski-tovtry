'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, User, ArrowRight, Eye, Heart } from 'lucide-react'

export default function Blog() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const blogPosts = [
    {
      id: 1,
      title: 'Нові туристичні маршрути відкрито в заповіднику',
      excerpt: 'У Подільських Товтрах відкрито три нові екологічні маршрути, які дозволять відвідувачам краще дізнатися про унікальну природу регіону.',
      content: 'Детальний опис нових маршрутів та їх особливостей...',
      author: 'Олександр Петренко',
      date: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Новини',
      views: 1250,
      likes: 89
    },
    {
      id: 2,
      title: 'Рідкісні види птахів спостерігаються в заповіднику',
      excerpt: 'Орнітологи зафіксували появу кількох рідкісних видів птахів, які раніше не спостерігалися в цьому регіоні.',
      content: 'Детальна інформація про нові види птахів...',
      author: 'Марія Коваленко',
      date: '2024-01-10',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Дослідження',
      views: 980,
      likes: 67
    },
    {
      id: 3,
      title: 'Фестиваль природи "Товтри-2024"',
      excerpt: 'Заповідник готується до проведення щорічного фестивалю природи, який об\'єднає любителів екології та туризму.',
      content: 'Програма фестивалю та інформація про участь...',
      author: 'Іван Сидоренко',
      date: '2024-01-05',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Події',
      views: 2100,
      likes: 156
    },
    {
      id: 4,
      title: 'Геологічні дослідження розкривають нові таємниці',
      excerpt: 'Сучасні методи дослідження дозволили вченим зробити нові відкриття про формування Подільських Товтр.',
      content: 'Результати геологічних досліджень...',
      author: 'Доктор Олена Мельник',
      date: '2023-12-28',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Наука',
      views: 1750,
      likes: 134
    }
  ]

  const categories = ['Всі', 'Новини', 'Дослідження', 'Події', 'Наука']

  return (
    <section id="blog" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-green mb-6">
            Блог та новини
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Останні події, дослідження та цікаві факти про Подільські Товтри
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                category === 'Всі'
                  ? 'bg-nature-green text-white'
                  : 'bg-nature-beige text-nature-green hover:bg-nature-green hover:text-white'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Post Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-nature-green text-white text-sm rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-nature-green mb-3 group-hover:text-nature-lightGreen transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Post Meta */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{new Date(post.date).toLocaleDateString('uk-UA')}</span>
                    </div>
                  </div>
                </div>

                {/* Post Stats */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Eye size={16} />
                      <span>{post.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart size={16} />
                      <span>{post.likes}</span>
                    </div>
                  </div>
                </div>

                {/* Read More Button */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-2 text-nature-green font-medium hover:text-nature-lightGreen transition-colors duration-300"
                >
                  <span>Читати далі</span>
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            Завантажити більше
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}


