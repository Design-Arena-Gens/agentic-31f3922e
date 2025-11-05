import { motion } from 'framer-motion'
import { Wrench, Package, Shield, Clock, Award, HeadphonesIcon } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Wrench,
      title: 'Ремонт и диагностика',
      description: 'Комплексная диагностика и профессиональный ремонт любой сложности',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Package,
      title: 'Заказ запчастей',
      description: 'Оригинальные и качественные аналоги запчастей под ключ',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Все работы выполняются с гарантией и документацией',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Clock,
      title: 'Быстрое обслуживание',
      description: 'Стремимся выполнить работы в кратчайшие сроки',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Award,
      title: 'Опытные мастера',
      description: 'Сертифицированные специалисты с многолетним опытом',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: HeadphonesIcon,
      title: 'Поддержка 24/7',
      description: 'Всегда готовы ответить на ваши вопросы',
      color: 'from-pink-500 to-rose-500'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Наши услуги
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Полный спектр услуг по обслуживанию и ремонту автомобилей
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
