import { useState } from 'react'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Wrench, Plus, Search, Eye, CheckCircle, Clock } from 'lucide-react'
import AdminLayout from '@/components/AdminLayout'

export default function OrdersPage() {
  const orders = [
    {
      id: '001',
      client: 'Иванов Иван Иванович',
      phone: '+7 (999) 123-45-67',
      car: 'Toyota Camry V70',
      vin: 'JTNB11FK9J3012345',
      service: 'Замена масла и фильтров',
      parts: ['Масло 5W-30', 'Масляный фильтр', 'Воздушный фильтр'],
      status: 'В работе',
      date: '05.11.2024',
      mechanic: 'Петров А.',
      cost: 4500
    },
    {
      id: '002',
      client: 'Петрова Мария Сергеевна',
      phone: '+7 (999) 234-56-78',
      car: 'BMW X5 F15',
      vin: 'WBAKR810100A12345',
      service: 'Компьютерная диагностика',
      parts: [],
      status: 'Ожидание',
      date: '05.11.2024',
      mechanic: 'Сидоров Б.',
      cost: 2000
    },
    {
      id: '003',
      client: 'Сидоров Петр Александрович',
      phone: '+7 (999) 345-67-89',
      car: 'Mercedes E-Class W213',
      vin: 'WDD2130091A123456',
      service: 'Ремонт подвески',
      parts: ['Амортизатор передний L', 'Амортизатор передний R', 'Втулки стабилизатора'],
      status: 'Завершено',
      date: '04.11.2024',
      mechanic: 'Козлов В.',
      cost: 18500
    }
  ]

  return (
    <>
      <Head>
        <title>Заказы - CRM Автосервис</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <AdminLayout>
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Управление заказами</h2>
            <p className="text-gray-600">Отслеживание и контроль всех заказов</p>
          </div>
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
            <Plus className="w-5 h-5" />
            Новый заказ
          </button>
        </div>

        <div className="space-y-6">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    order.status === 'В работе' ? 'bg-blue-100' :
                    order.status === 'Ожидание' ? 'bg-yellow-100' :
                    'bg-green-100'
                  }`}>
                    {order.status === 'В работе' ? <Clock className="w-6 h-6 text-blue-600" /> :
                     order.status === 'Ожидание' ? <Wrench className="w-6 h-6 text-yellow-600" /> :
                     <CheckCircle className="w-6 h-6 text-green-600" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Заказ #{order.id}</h3>
                    <p className="text-gray-600">{order.date}</p>
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  order.status === 'В работе' ? 'bg-blue-100 text-blue-700' :
                  order.status === 'Ожидание' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {order.status}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Клиент</h4>
                  <p className="text-gray-900">{order.client}</p>
                  <p className="text-gray-600">{order.phone}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Автомобиль</h4>
                  <p className="text-gray-900">{order.car}</p>
                  <p className="text-gray-600 font-mono text-sm">VIN: {order.vin}</p>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-gray-700 mb-2">Услуга</h4>
                <p className="text-gray-900">{order.service}</p>
              </div>

              {order.parts.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Запчасти</h4>
                  <div className="flex flex-wrap gap-2">
                    {order.parts.map((part, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {part}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div className="flex gap-6">
                  <div>
                    <p className="text-gray-600 text-sm">Мастер</p>
                    <p className="font-semibold text-gray-900">{order.mechanic}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Стоимость</p>
                    <p className="font-bold text-gray-900 text-lg">₽ {order.cost.toLocaleString()}</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Eye className="w-4 h-4" />
                  Подробнее
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </AdminLayout>
    </>
  )
}
