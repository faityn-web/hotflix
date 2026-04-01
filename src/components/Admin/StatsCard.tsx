import { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
}

export function StatsCard({ title, value, icon: Icon, description }: StatsCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <Icon className="h-6 w-6 text-red-500" />
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      {description && (
        <p className="text-gray-400 text-sm">{description}</p>
      )}
    </div>
  )
}
