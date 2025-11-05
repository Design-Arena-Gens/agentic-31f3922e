import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { Wrench, Package, Clock, Shield, Users, TrendingUp } from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Диагностика и ремонт',
    description: 'Полная компьютерная диагностика автомобиля, ремонт двигателя, подвески, трансмиссии',
    features: ['Компьютерная диагностика', 'Ремонт двигателя', 'Ремонт подвески', 'Ремонт трансмиссии']
  },
  {
    icon: Package,
    title: 'Заказ запчастей',
    description: 'Заказ оригинальных и аналоговых запчастей под ключ с гарантией качества',
    features: ['Оригинальные запчасти', 'Качественные аналоги', 'Быстрая доставка', 'Гарантия качества']
  },
  {
    icon: Clock,
    title: 'Техническое обслуживание',
    description: 'Плановое ТО, замена масла, фильтров, тормозных колодок',
    features: ['Замена масла', 'Замена фильтров', 'Замена колодок', 'Проверка систем']
  },
  {
    icon: Shield,
    title: 'Гарантийное обслуживание',
    description: 'Все работы выполняются с гарантией качества',
    features: ['Гарантия на работы', 'Гарантия на запчасти', 'Бесплатная консультация', 'Поддержка 24/7']
  },
  {
    icon: Users,
    title: 'Опытная команда',
    description: 'Профессиональные мастера с многолетним опытом работы',
    features: ['Сертифицированные мастера', 'Современное оборудование', 'Индивидуальный подход', 'Быстрое обслуживание']
  },
  {
    icon: TrendingUp,
    title: 'CRM система',
    description: 'Полный контроль процессов, учет запчастей, расчет стоимости',
    features: ['Онлайн запись', 'История обслуживания', 'Прозрачное ценообразование', 'Отчеты и аналитика']
  }
]

export default function ServicesPage() {
  return (
    <>
      <Head>
        <title>Услуги - Автосервис</title>
        <meta name="description" content="Полный спектр услуг по ремонту и обслуживанию автомобилей. Диагностика, ремонт, заказ запчастей под ключ." />
        <meta name="keywords" content="услуги автосервиса, ремонт двигателя, диагностика, техобслуживание, запчасти" />
        <link rel="canonical" href="https://agentic-31f3922e.vercel.app/services" />
      </Head>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Наши услуги</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Предоставляем полный спектр услуг по ремонту и обслуживанию автомобилей любой сложности
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Нужна консультация?</h2>
            <p className="text-xl mb-8">Свяжитесь с нами и мы подберем оптимальное решение для вашего автомобиля</p>
            <a href="/#contact" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Связаться с нами
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
