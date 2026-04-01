'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Film, Users, BarChart3, Settings, Home } from 'lucide-react'

const navigation = [
  { name: 'Хянах самбар', href: '/admin', icon: Home },
  { name: 'Кинонууд', href: '/admin/movies', icon: Film },
  { name: 'Хэрэглэгчид', href: '/admin/users', icon: Users },
  { name: 'Статистик', href: '/admin/stats', icon: BarChart3 },
  { name: 'Тохиргоо', href: '/admin/settings', icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-gray-900 min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Админ</h2>
        <p className="text-gray-400 text-sm">Хянах хэсэг</p>
      </div>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-red-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
