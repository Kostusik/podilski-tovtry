'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown, HelpCircle, MapPin, Clock, Users, Car } from 'lucide-react'

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const faqItems = [
    {
      id: 1,
      question: 'Як дістатися до Подільських Товтр?',
      answer: 'До Подільських Товтр можна дістатися кількома способами:\n\n• На автомобілі: з Хмельницького по трасі E50 (близько 1 години)\n• Автобусом: з Хмельницького до села Кам\'янець-Подільський\n• Організованими турами: багато туристичних агентств пропонують екскурсії\n• На велосипеді: є спеціальні велосипедні маршрути',
      icon: MapPin
    },
    {
      id: 2,
      question: 'Коли найкращий час для відвідування?',
      answer: 'Найкращий час для відвідування Подільських Товтр:\n\n• Весна (квітень-травень): розквіт природи, м\'яка погода\n• Літо (червень-серпень): тепла погода, довгі дні\n• Осінь (вересень-жовтень): мальовничі кольори, прохолодна погода\n• Зима: сніжні пейзажі, менше туристів\n\nРекомендуємо уникати дощових днів через складність маршрутів.',
      icon: Clock
    },
    {
      id: 3,
      question: 'Чи потрібна попередня реєстрація?',
      answer: 'Для відвідування заповідника потрібно:\n\n• Отримати дозвіл в адміністрації заповідника\n• Заповнити анкету відвідувача\n• Сплатити вхідний квиток\n• Ознайомитися з правилами поведінки\n\nРеєстрацію можна пройти онлайн або безпосередньо в заповіднику. Рекомендуємо реєструватися заздалегідь у високий сезон.',
      icon: Users
    },
    {
      id: 4,
      question: 'Які маршрути підходять для початківців?',
      answer: 'Для початківців рекомендуються:\n\n• "Лісові тропи" (5 км, 2-3 години) - легкий маршрут\n• "Озеро Кришталеве" (3 км, 1.5 години) - найкоротший маршрут\n• "Скелі Довбуша" (8 км, 3-4 години) - середня складність\n\nВсі маршрути мають чітке маркування та інформаційні таблички. Рекомендуємо брати з собою воду та перекуси.',
      icon: MapPin
    },
    {
      id: 5,
      question: 'Чи можна залишитися на ніч?',
      answer: 'У заповіднику є кілька варіантів для ночівлі:\n\n• Кемпінг "Товтри" - обладнані місця для наметів\n• Готель "Природа" - комфортні номери\n• Гостеві будинки в навколишніх селах\n\nОбов\'язково заздалегідь бронюйте місця, особливо у високий сезон. У кемпінгу є всі необхідні зручності.',
      icon: Car
    },
    {
      id: 6,
      question: 'Що можна робити в заповіднику?',
      answer: 'У Подільських Товтрах можна:\n\n• Гуляти туристичними маршрутами\n• Фотографувати природу\n• Спостерігати за птахами та тваринами\n• Займатися пішохідним туризмом\n• Відвідувати екскурсії з гідом\n• Відпочивати на природі\n\nЗаборонено: розпалювати вогнища, збирати рослини, засмічувати територію, відходити від маршрутів.',
      icon: HelpCircle
    }
  ]

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id)
  }

  return (
    <section id="faq" className="section-padding bg-nature-beige">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-green mb-6">
            Часті питання
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Відповіді на найпоширеніші питання про відвідування Подільських Товтр
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-nature-green rounded-lg">
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-nature-green">
                      {item.question}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openItem === item.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-5 w-5 text-nature-green" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openItem === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="border-t pt-4">
                          <div className="text-gray-700 whitespace-pre-line">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-nature-green rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Не знайшли відповідь на своє питання?
            </h3>
            <p className="text-nature-beige mb-6 max-w-2xl mx-auto">
              Наша команда завжди готова допомогти вам з плануванням відвідування Подільських Товтр
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-nature-green px-8 py-3 rounded-lg font-semibold hover:bg-nature-beige transition-colors duration-300"
            >
              Зв'язатися з нами
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


