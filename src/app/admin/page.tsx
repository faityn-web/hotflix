'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { StatsCard } from '@/components/Admin/StatsCard'
import { Film, Users, Play, Crown } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalUsers: 0,
    totalViews: 0,
    activeMembers: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [moviesCount, usersCount, membershipsCount] = await Promise.all([
        supabase.from('movies').select('id', { count: 'exact' }),
        supabase.from('users').select('id', { count: 'exact' }),
        supabase.from('memberships').select('id', { count: 'exact', head: true }).eq('is_active', true),
      ])

      setStats({
        totalMovies: moviesCount.count || 0,
        totalUsers: usersCount.count || 0,
        totalViews: 0, // This would need a separate views table
        activeMembers: membershipsCount.count || 0,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Түр хүлээнэ үү...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-8">Хянах самбар</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Нийт кино"
          value={stats.totalMovies}
          icon={Film}
          description="Системд байгаа киноны тоо"
        />
        <StatsCard
          title="Нийт хэрэглэгч"
          value={stats.totalUsers}
          icon={Users}
          description="Бүртгүүлсэн хэрэглэгчид"
        />
        <StatsCard
          title="Нийт үзэлт"
          value={stats.totalViews}
          icon={Play}
          description="Кино үзсэн тоо"
        />
        <StatsCard
          title="Идэвхитэй гишүүд"
          value={stats.activeMembers}
          icon={Crown}
          description="Төлбөр төлсөн гишүүд"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">Сүүлийн үйлдлүүд</h2>
          <div className="space-y-3">
            <div className="text-gray-400">Одоогоор үйлдэл байхгүй байна</div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">Түргэн үйлдлүүд</h2>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-gray-700 rounded-lg hover:bg-gray-600 text-white transition-colors">
              Шинэ кино нэмэх
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-700 rounded-lg hover:bg-gray-600 text-white transition-colors">
              Хэрэглэгч нэмэх
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-700 rounded-lg hover:bg-gray-600 text-white transition-colors">
              Тайлан гаргах
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
