'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Clock, Users, Mountain, Camera, TreePine } from 'lucide-react'

export default function Map() {
  const [selectedRoute, setSelectedRoute] = useState<number | null>(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const routes = [
    {
      id: 1,
      name: 'Маршрут "Скелі Довбуша"',
      duration: '3-4 години',
      difficulty: 'Середня',
      distance: '8 км',
      description: 'Класичний маршрут через наймальовничіші скелі заповідника',
      highlights: ['Панорамні види', 'Рідкісні рослини', 'Історичні пам\'ятки'],
      icon: Mountain,
      color: 'bg-blue-500'
    },
    {
      id: 2,
      name: 'Маршрут "Лісові тропи"',
      duration: '2-3 години',
      difficulty: 'Легка',
      distance: '5 км',
      description: 'Прогулянка лісовими стежками з можливістю спостереження за птахами',
      highlights: ['Лісові масиви', 'Птахи', 'Тихі галявини'],
      icon: TreePine,
      color: 'bg-green-500'
    },
    {
      id: 3,
      name: 'Маршрут "Фото-сафарі"',
      duration: '4-5 годин',
      difficulty: 'Середня',
      distance: '10 км',
      description: 'Спеціальний маршрут для фотографів з найкращими локаціями',
      highlights: ['Фото-точки', 'Ранкові/вечірні світла', 'Панорами'],
      icon: Camera,
      color: 'bg-purple-500'
    }
  ]

  const attractions = [
    { name: 'Скеля "Довбуш"', position: { top: '20%', left: '30%' } },
    { name: 'Печера "Вітряна"', position: { top: '40%', left: '60%' } },
    { name: 'Озеро "Кришталеве"', position: { top: '70%', left: '25%' } },
    { name: 'Скеля "Орлине гніздо"', position: { top: '15%', left: '70%' } },
    { name: 'Ліс "Стародавній"', position: { top: '60%', left: '80%' } }
  ]

  return (
    <section id="map" className="section-padding bg-nature-beige">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-green mb-6">
            Карта маршрутів
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Оберіть свій ідеальний маршрут для дослідження Подільських Товтр
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="relative h-96 bg-gradient-to-br from-green-100 to-blue-100">
                {/* Map Background */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-30"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)'
                  }}
                ></div>
                
                {/* Attractions */}
                {attractions.map((attraction, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={attraction.position}
                  >
                    <div className="relative group">
                      <div className="w-4 h-4 bg-nature-green rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-125 transition-transform duration-300"></div>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-black/80 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                        {attraction.name}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Route Lines */}
                <svg className="absolute inset-0 w-full h-full">
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={inView ? { pathLength: 1 } : {}}
                    transition={{ duration: 2, delay: 0.8 }}
                    d="M 20% 20% Q 40% 10% 60% 20% T 80% 30%"
                    stroke="#2d5016"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={inView ? { pathLength: 1 } : {}}
                    transition={{ duration: 2, delay: 1 }}
                    d="M 30% 40% Q 50% 50% 70% 60% T 80% 80%"
                    stroke="#4a7c59"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                </svg>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-nature-green mb-4">
                  Інтерактивна карта
                </h3>
                <p className="text-gray-600 mb-4">
                  Натисніть на точки, щоб дізнатися більше про визначні місця
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-nature-green text-white text-sm rounded-full">
                    Скелі
                  </span>
                  <span className="px-3 py-1 bg-green-500 text-white text-sm rounded-full">
                    Ліси
                  </span>
                  <span className="px-3 py-1 bg-blue-500 text-white text-sm rounded-full">
                    Водойми
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Routes List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-nature-green mb-6">
              Туристичні маршрути
            </h3>
            
            {routes.map((route, index) => (
              <motion.div
                key={route.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                  selectedRoute === route.id ? 'ring-2 ring-nature-green' : ''
                }`}
                onClick={() => setSelectedRoute(selectedRoute === route.id ? null : route.id)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-full ${route.color}`}>
                    <route.icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-nature-green mb-2">
                      {route.name}
                    </h4>
                    <p className="text-gray-600 mb-4">
                      {route.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Clock size={16} />
                        <span>{route.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <MapPin size={16} />
                        <span>{route.distance}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Users size={16} />
                        <span>{route.difficulty}</span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {selectedRoute === route.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t pt-4"
                        >
                          <h5 className="font-semibold text-nature-green mb-2">
                            Основні визначні місця:
                          </h5>
                          <ul className="space-y-1">
                            {route.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                                <div className="w-2 h-2 bg-nature-green rounded-full"></div>
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}


