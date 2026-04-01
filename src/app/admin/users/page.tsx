'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Crown, Shield } from 'lucide-react'

type User = {
  id: string
  email: string
  role: 'user' | 'admin'
  created_at: string
}

type Membership = {
  id: string
  user_id: string
  is_active: boolean
  expires_at: string
  created_at: string
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [memberships, setMemberships] = useState<Membership[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [usersData, membershipsData] = await Promise.all([
        supabase.from('users').select('*').order('created_at', { ascending: false }),
        supabase.from('memberships').select('*').eq('is_active', true),
      ])

      if (usersData.data) setUsers(usersData.data)
      if (membershipsData.data) setMemberships(membershipsData.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRoleChange = async (userId: string, newRole: 'user' | 'admin') => {
    try {
      await supabase.from('users').update({ role: newRole }).eq('id', userId)
      fetchData()
    } catch (error) {
      console.error('Error updating user role:', error)
    }
  }

  const handleMembershipToggle = async (userId: string) => {
    const membership = memberships.find(m => m.user_id === userId)
    
    try {
      if (membership) {
        // Deactivate membership
        await supabase
          .from('memberships')
          .update({ is_active: false })
          .eq('id', membership.id)
      } else {
        // Create new membership
        const expiresAt = new Date()
        expiresAt.setMonth(expiresAt.getMonth() + 1) // 1 month from now
        
        await supabase
          .from('memberships')
          .insert({
            user_id: userId,
            is_active: true,
            expires_at: expiresAt.toISOString(),
          })
      }
      fetchData()
    } catch (error) {
      console.error('Error updating membership:', error)
    }
  }

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getUserMembership = (userId: string) => {
    return memberships.find(m => m.user_id === userId)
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
      <h1 className="text-3xl font-bold text-white mb-8">Хэрэглэгчид</h1>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Хэрэглэгч хайх..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-700">
              <TableHead className="text-gray-300">И-мэйл</TableHead>
              <TableHead className="text-gray-300">Роль</TableHead>
              <TableHead className="text-gray-300">Гишүүнчлэл</TableHead>
              <TableHead className="text-gray-300">Нэмэгдсэн</TableHead>
              <TableHead className="text-gray-300">Үйлдэл</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => {
              const membership = getUserMembership(user.id)
              return (
                <TableRow key={user.id} className="border-gray-700">
                  <TableCell className="text-white">{user.email}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {user.role === 'admin' ? (
                        <Shield className="h-4 w-4 text-yellow-400" />
                      ) : (
                        <div className="h-4 w-4 rounded-full bg-gray-600" />
                      )}
                      <span className="text-gray-300">
                        {user.role === 'admin' ? 'Админ' : 'Хэрэглэгч'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {membership?.is_active ? (
                        <Crown className="h-4 w-4 text-yellow-400" />
                      ) : (
                        <div className="h-4 w-4 rounded-full bg-gray-600" />
                      )}
                      <span className="text-gray-300">
                        {membership?.is_active ? 'Идэвхитэй' : 'Идэвхигүй'}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-400">
                    {new Date(user.created_at).toLocaleDateString('mn-MN')}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRoleChange(user.id, user.role === 'admin' ? 'user' : 'admin')}
                        className="text-white border-gray-600 hover:bg-gray-700"
                      >
                        {user.role === 'admin' ? 'Хэрэглэгч' : 'Админ'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleMembershipToggle(user.id)}
                        className={`${
                          membership?.is_active
                            ? 'text-red-500 border-red-500 hover:bg-red-500 hover:text-white'
                            : 'text-green-500 border-green-500 hover:bg-green-500 hover:text-white'
                        }`}
                      >
                        {membership?.is_active ? 'Цуцлах' : 'Олгох'}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
