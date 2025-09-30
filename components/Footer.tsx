'use client'

import { Mountain, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-nature-green text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Mountain className="h-8 w-8" />
              <span className="text-xl font-bold">Подільські Товтри</span>
            </div>
            <p className="text-nature-beige mb-6 max-w-md">
              Відкрийте унікальну красу геологічного феномена України. 
              Подільські Товтри - це природне диво, яке варто побачити кожному.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-nature-lightGreen rounded-full hover:bg-white hover:text-nature-green transition-colors duration-300"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-nature-lightGreen rounded-full hover:bg-white hover:text-nature-green transition-colors duration-300"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-nature-lightGreen rounded-full hover:bg-white hover:text-nature-green transition-colors duration-300"
              >
                <Twitter size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4">Швидкі посилання</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-nature-beige hover:text-white transition-colors duration-300">Про заповідник</a></li>
              <li><a href="#gallery" className="text-nature-beige hover:text-white transition-colors duration-300">Галерея</a></li>
              <li><a href="#map" className="text-nature-beige hover:text-white transition-colors duration-300">Карта маршрутів</a></li>
              <li><a href="#blog" className="text-nature-beige hover:text-white transition-colors duration-300">Блог</a></li>
              <li><a href="#faq" className="text-nature-beige hover:text-white transition-colors duration-300">FAQ</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4">Контакти</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-nature-lightGreen" />
                <span className="text-nature-beige">Хмельницька область, Україна</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-nature-lightGreen" />
                <span className="text-nature-beige">+380 (67) 123-45-67</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-nature-lightGreen" />
                <span className="text-nature-beige">info@tovtry.com.ua</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-nature-lightGreen mt-8 pt-8 text-center"
        >
          <p className="text-nature-beige">
            © {currentYear} Подільські Товтри. Всі права захищені.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}


