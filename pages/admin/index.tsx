import { useState } from 'react'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { LayoutDashboard, Users, Package, Wrench, Calendar, DollarSign, TrendingUp, LogOut } from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const stats = [
    { label: 'Активные заказы', value: '12', icon: Wrench, color: 'from-blue-500 to-cyan-500' },
    { label: 'Запчастей на складе', value: '245', icon: Package, color: 'from-purple-500 to-pink-500' },
    { label: 'Клиентов', value: '89', icon: Users, color: 'from-green-500 to-emerald-500' },
    { label: 'Выручка (месяц)', value: '₽ 485K', icon: DollarSign, color: 'from-orange-500 to-red-500' },
  ]

  const recentOrders = [
    { id: '001', client: 'Иванов И.И.', car: 'Toyota Camry', service: 'Замена масла', status: 'В работе', date: '05.11.2024' },
    { id: '002', client: 'Петров П.П.', car: 'BMW X5', service: 'Диагностика', status: 'Ожидание', date: '05.11.2024' },
    { id: '003', client: 'Сидоров С.С.', car: 'Mercedes E-Class', service: 'Ремонт подвески', status: 'Завершено', date: '04.11.2024' },
  ]

  return (
    <>
      <Head>
        <title>Админ-панель - CRM Автосервис</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CRM Автосервис
            </h1>
          </div>
          <nav className="p-4">
            <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-50 text-blue-600 font-semibold mb-2">
              <LayoutDashboard className="w-5 h-5" />
              Дашборд
            </Link>
            <Link href="/admin/orders" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 mb-2">
              <Wrench className="w-5 h-5" />
              Заказы
            </Link>
            <Link href="/admin/parts" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 mb-2">
              <Package className="w-5 h-5" />
              Запчасти
            </Link>
            <Link href="/admin/clients" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 mb-2">
              <Users className="w-5 h-5" />
              Клиенты
            </Link>
            <Link href="/admin/schedule" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 mb-2">
              <Calendar className="w-5 h-5" />
              Расписание
            </Link>
            <Link href="/admin/salary" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 mb-2">
              <DollarSign className="w-5 h-5" />
              Зарплаты
            </Link>
            <Link href="/admin/analytics" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 mb-2">
              <TrendingUp className="w-5 h-5" />
              Аналитика
            </Link>
          </nav>
          <div className="absolute bottom-6 left-4 right-4">
            <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-600 hover:bg-red-50">
              <LogOut className="w-5 h-5" />
              Выйти
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="ml-64 p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Добро пожаловать!</h2>
            <p className="text-gray-600">Обзор вашего автосервиса на сегодня</p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Последние заказы</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-600 font-semibold">№</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-semibold">Клиент</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-semibold">Автомобиль</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-semibold">Услуга</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-semibold">Статус</th>
                    <th className="text-left py-3 px-4 text-gray-600 font-semibold">Дата</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-mono text-sm">{order.id}</td>
                      <td className="py-4 px-4">{order.client}</td>
                      <td className="py-4 px-4">{order.car}</td>
                      <td className="py-4 px-4">{order.service}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'В работе' ? 'bg-blue-100 text-blue-700' :
                          order.status === 'Ожидание' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </main>
      </div>
    </>
  )
}
