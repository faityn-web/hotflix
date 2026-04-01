'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Search, User, LogOut, Film, Settings } from 'lucide-react'

export function Navbar() {
  const { user, profile, signOut } = useAuth()

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Film className="h-8 w-8 text-red-600" />
              <span className="text-xl font-bold">HotFlix</span>
            </Link>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <Link href="/" className="hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium">
                  Нүүр
                </Link>
                <Link href="/movies" className="hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium">
                  Кинонууд
                </Link>
                {profile?.role === 'admin' && (
                  <Link href="/admin" className="hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium">
                    Админ
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-white hover:text-gray-300">
              <Search className="h-5 w-5" />
            </Button>

            {user ? (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span className="text-sm hidden sm:block">{user.email}</span>
                </div>
                {profile?.role === 'admin' && (
                  <Link href="/admin">
                    <Button variant="ghost" size="sm" className="text-white hover:text-gray-300">
                      <Settings className="h-5 w-5" />
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={signOut}
                  className="text-white hover:text-gray-300"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            ) : (
              <Link href="/auth">
                <Button variant="ghost" size="sm" className="text-white hover:text-gray-300">
                  Нэвтрэх
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
