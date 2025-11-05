import Head from 'next/head'
import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Users, Package, ArrowUp, ArrowDown } from 'lucide-react'
import AdminLayout from '@/components/AdminLayout'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AnalyticsPage() {
  const revenueData = [
    { month: 'Янв', revenue: 420000, orders: 45 },
    { month: 'Фев', revenue: 450000, orders: 52 },
    { month: 'Мар', revenue: 480000, orders: 58 },
    { month: 'Апр', revenue: 510000, orders: 61 },
    { month: 'Май', revenue: 495000, orders: 59 },
    { month: 'Июн', revenue: 530000, orders: 64 },
  ]

  const serviceDistribution = [
    { name: 'ТО', value: 35, color: '#3b82f6' },
    { name: 'Ремонт', value: 40, color: '#8b5cf6' },
    { name: 'Диагностика', value: 15, color: '#10b981' },
    { name: 'Запчасти', value: 10, color: '#f59e0b' },
  ]

  const partsUsage = [
    { name: 'Масла', used: 85 },
    { name: 'Фильтры', used: 72 },
    { name: 'Колодки', used: 45 },
    { name: 'Свечи', used: 38 },
    { name: 'Амортизаторы', used: 22 },
  ]

  const stats = [
    { label: 'Выручка (месяц)', value: '₽ 530K', change: '+7.1%', trend: 'up', color: 'from-green-500 to-emerald-500' },
    { label: 'Заказов выполнено', value: '64', change: '+8.5%', trend: 'up', color: 'from-blue-500 to-cyan-500' },
    { label: 'Новых клиентов', value: '23', change: '+15.0%', trend: 'up', color: 'from-purple-500 to-pink-500' },
    { label: 'Средний чек', value: '₽ 8.3K', change: '-1.2%', trend: 'down', color: 'from-orange-500 to-red-500' },
  ]

  return (
    <>
      <Head>
        <title>Аналитика - CRM Автосервис</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <AdminLayout>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Аналитика и отчеты</h2>
          <p className="text-gray-600">Подробная статистика работы автосервиса</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-6 h-6 text-white" /> : <DollarSign className="w-6 h-6 text-white" />}
                </div>
                <span className={`px-2 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${
                  stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {stat.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Динамика выручки</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} name="Выручка (₽)" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Количество заказов</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="orders" fill="#8b5cf6" name="Заказов" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Распределение услуг</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Использование запчастей</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={partsUsage} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Bar dataKey="used" fill="#10b981" name="Использовано (шт)" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </AdminLayout>
    </>
  )
}
