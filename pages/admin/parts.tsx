import { useState } from 'react'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Package, Plus, Search, Filter, Edit, Trash2 } from 'lucide-react'
import Link from 'next/link'
import AdminLayout from '@/components/AdminLayout'

export default function PartsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const parts = [
    { id: '001', name: 'Масляный фильтр', brand: 'Mann', article: 'HU 925/4 x', quantity: 15, price: 850, status: 'В наличии' },
    { id: '002', name: 'Тормозные колодки', brand: 'Brembo', article: 'P 85 073', quantity: 8, price: 3200, status: 'В наличии' },
    { id: '003', name: 'Свечи зажигания', brand: 'NGK', article: 'DCPR7E', quantity: 24, price: 450, status: 'В наличии' },
    { id: '004', name: 'Воздушный фильтр', brand: 'Bosch', article: 'F 026 400 201', quantity: 2, price: 1100, status: 'Мало' },
    { id: '005', name: 'Ремень ГРМ', brand: 'Gates', article: '5670XS', quantity: 0, price: 2800, status: 'Заказ' },
    { id: '006', name: 'Амортизатор', brand: 'Sachs', article: '310 669', quantity: 4, price: 5500, status: 'В наличии' },
  ]

  return (
    <>
      <Head>
        <title>Запчасти - CRM Автосервис</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <AdminLayout>
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Управление запчастями</h2>
            <p className="text-gray-600">Учет и контроль складских запасов</p>
          </div>
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
            <Plus className="w-5 h-5" />
            Добавить запчасть
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Поиск по названию, артикулу или бренду..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5" />
              Фильтры
            </button>
          </div>
        </div>

        {/* Parts Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Артикул</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Название</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Бренд</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Код</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Количество</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Цена</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Статус</th>
                  <th className="text-left py-4 px-6 text-gray-600 font-semibold">Действия</th>
                </tr>
              </thead>
              <tbody>
                {parts.map((part) => (
                  <tr key={part.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 font-mono text-sm">{part.id}</td>
                    <td className="py-4 px-6 font-semibold">{part.name}</td>
                    <td className="py-4 px-6">{part.brand}</td>
                    <td className="py-4 px-6 font-mono text-sm">{part.article}</td>
                    <td className="py-4 px-6">
                      <span className={`font-semibold ${part.quantity === 0 ? 'text-red-600' : part.quantity < 5 ? 'text-yellow-600' : 'text-green-600'}`}>
                        {part.quantity} шт
                      </span>
                    </td>
                    <td className="py-4 px-6 font-semibold">₽ {part.price.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        part.status === 'В наличии' ? 'bg-green-100 text-green-700' :
                        part.status === 'Мало' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {part.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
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
