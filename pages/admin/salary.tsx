import Head from 'next/head'
import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, Users, Calendar } from 'lucide-react'
import AdminLayout from '@/components/AdminLayout'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function SalaryPage() {
  const employees = [
    {
      id: 1,
      name: 'Петров Алексей',
      position: 'Старший механик',
      salary: 85000,
      bonus: 15000,
      completed: 18,
      rating: 4.9
    },
    {
      id: 2,
      name: 'Сидоров Борис',
      position: 'Механик',
      salary: 65000,
      bonus: 10000,
      completed: 15,
      rating: 4.7
    },
    {
      id: 3,
      name: 'Козлов Владимир',
      position: 'Механик',
      salary: 68000,
      bonus: 12000,
      completed: 16,
      rating: 4.8
    }
  ]

  const salaryData = [
    { month: 'Янв', amount: 195000 },
    { month: 'Фев', amount: 210000 },
    { month: 'Мар', amount: 225000 },
    { month: 'Апр', amount: 240000 },
    { month: 'Май', amount: 235000 },
    { month: 'Июн', amount: 250000 },
  ]

  const performanceData = [
    { name: 'Петров А.', orders: 18 },
    { name: 'Сидоров Б.', orders: 15 },
    { name: 'Козлов В.', orders: 16 },
  ]

  return (
    <>
      <Head>
        <title>Зарплаты - CRM Автосервис</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <AdminLayout>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Расчет зарплаты</h2>
          <p className="text-gray-600">Управление заработной платой сотрудников</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Фонд зарплаты</p>
                <p className="text-2xl font-bold text-gray-900">₽ 250K</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Сотрудников</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Средний чек</p>
                <p className="text-2xl font-bold text-gray-900">₽ 83K</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Период</p>
                <p className="text-2xl font-bold text-gray-900">Ноябрь</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Динамика зарплат</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">Выполнено заказов</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Employee List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900">Сотрудники</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Сотрудник</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Должность</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Оклад</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Премия</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Итого</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Заказов</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Рейтинг</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 font-semibold text-gray-900">{employee.name}</td>
                    <td className="py-4 px-6 text-gray-600">{employee.position}</td>
                    <td className="py-4 px-6">₽ {employee.salary.toLocaleString()}</td>
                    <td className="py-4 px-6 text-green-600 font-semibold">₽ {employee.bonus.toLocaleString()}</td>
                    <td className="py-4 px-6 font-bold text-gray-900">₽ {(employee.salary + employee.bonus).toLocaleString()}</td>
                    <td className="py-4 px-6 text-center">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">
                        {employee.completed}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="font-semibold">{employee.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </AdminLayout>
    </>
  )
}
