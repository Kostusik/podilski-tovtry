'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mountain, Leaf, Eye, Clock, Users, Award } from 'lucide-react'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    {
      icon: Mountain,
      title: 'Геологічний феномен',
      description: 'Унікальні вапнякові скелі, що сформувалися 25-30 мільйонів років тому'
    },
    {
      icon: Leaf,
      title: 'Багата флора',
      description: 'Понад 1000 видів рослин, з яких 50 - рідкісні та ендемічні'
    },
    {
      icon: Eye,
      title: 'Унікальна фауна',
      description: 'Різноманітні види тварин, включаючи рідкісних птахів та ссавців'
    },
    {
      icon: Clock,
      title: 'Історична цінність',
      description: 'Археологічні пам\'ятки та історичні споруди на території заповідника'
    }
  ]

  const stats = [
    { icon: Users, value: '50,000+', label: 'Відвідувачів на рік' },
    { icon: Award, value: '1996', label: 'Рік створення заповідника' },
    { icon: Mountain, value: '261', label: 'Км² площа заповідника' },
    { icon: Leaf, value: '1000+', label: 'Видів рослин' }
  ]

  return (
    <section id="about" className="section-padding bg-nature-beige">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-green mb-6">
            Про заповідник
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Подільські Товтри - це унікальний природний заповідник, який є справжнім геологічним феноменом України
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-nature-green mb-6">
              Історія та особливості
            </h3>
            <div className="space-y-4 text-gray-700">
              <p>
                Подільські Товтри - це унікальний геологічний феномен, що розташований на території 
                Хмельницької області України. Ці мальовничі вапнякові скелі сформувалися 25-30 мільйонів 
                років тому в результаті діяльності древнього моря.
              </p>
              <p>
                Заповідник був створений у 1996 році для збереження унікальних природних комплексів, 
                рідкісних видів рослин та тварин. Тут зберігається понад 1000 видів рослин, 
                з яких 50 є рідкісними та ендемічними.
              </p>
              <p>
                Товтри - це не просто скелі, а справжній природний музей під відкритим небом, 
                де кожен камінь розповідає історію нашої планети.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Подільські Товтри"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-nature-green rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-nature-green mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="bg-nature-green rounded-2xl p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Цифри заповідника
            </h3>
            <p className="text-nature-beige">
              Статистика, яка показує важливість та масштаб Подільських Товтр
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-nature-lightGreen rounded-full mb-3">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-nature-beige">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}


