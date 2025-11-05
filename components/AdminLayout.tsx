import { ReactNode } from 'react'
import { LayoutDashboard, Users, Package, Wrench, Calendar, DollarSign, TrendingUp, LogOut } from 'lucide-react'
import Link from 'next/link'

interface AdminLayoutProps {
  children: ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            CRM Автосервис
          </h1>
        </div>
        <nav className="p-4">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 mb-2">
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
          <Link href="/" className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-600 hover:bg-red-50">
            <LogOut className="w-5 h-5" />
            Выйти
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  )
}
