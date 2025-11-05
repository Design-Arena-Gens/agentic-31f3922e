import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: 'Как подготовить автомобиль к зиме',
    excerpt: 'Важные советы по подготовке вашего автомобиля к зимнему сезону. Проверка аккумулятора, замена жидкостей, выбор зимней резины.',
    date: '15 ноября 2024',
    author: 'Сергей Иванов',
    image: '/images/blog-1.jpg',
    slug: 'winter-preparation'
  },
  {
    id: 2,
    title: 'Признаки износа тормозных колодок',
    excerpt: 'Узнайте, как вовремя определить износ тормозных колодок и избежать серьезных проблем с безопасностью.',
    date: '10 ноября 2024',
    author: 'Алексей Петров',
    image: '/images/blog-2.jpg',
    slug: 'brake-pads-wear'
  },
  {
    id: 3,
    title: 'Выбор моторного масла для вашего авто',
    excerpt: 'Подробное руководство по выбору правильного моторного масла с учетом типа двигателя и условий эксплуатации.',
    date: '5 ноября 2024',
    author: 'Дмитрий Козлов',
    image: '/images/blog-3.jpg',
    slug: 'engine-oil-guide'
  },
  {
    id: 4,
    title: 'Диагностика подвески автомобиля',
    excerpt: 'Основные признаки проблем с подвеской и когда необходимо обратиться в сервис для диагностики.',
    date: '1 ноября 2024',
    author: 'Сергей Иванов',
    image: '/images/blog-4.jpg',
    slug: 'suspension-diagnostics'
  },
  {
    id: 5,
    title: 'Экономия топлива: практические советы',
    excerpt: 'Проверенные способы снижения расхода топлива без ущерба для динамики и комфорта вождения.',
    date: '28 октября 2024',
    author: 'Алексей Петров',
    image: '/images/blog-5.jpg',
    slug: 'fuel-economy-tips'
  },
  {
    id: 6,
    title: 'Обслуживание кондиционера автомобиля',
    excerpt: 'Почему важно регулярно обслуживать систему кондиционирования и как это влияет на здоровье водителя.',
    date: '20 октября 2024',
    author: 'Дмитрий Козлов',
    image: '/images/blog-6.jpg',
    slug: 'ac-maintenance'
  }
]

export default function BlogPage() {
  return (
    <>
      <Head>
        <title>Блог - Автосервис | Полезные статьи об автомобилях</title>
        <meta name="description" content="Полезные статьи и советы по обслуживанию и ремонту автомобилей. Экспертные рекомендации от профессиональных механиков." />
        <meta name="keywords" content="блог автосервиса, советы по ремонту, обслуживание автомобиля, автомобильные статьи" />
        <link rel="canonical" href="https://agentic-31f3922e.vercel.app/blog" />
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
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Блог</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Полезные статьи и советы по обслуживанию и ремонту автомобилей от наших экспертов
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500"></div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
                  >
                    Читать далее <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
