import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users } from 'lucide-react'
import GlassCard from '../GlassCard/GlassCard'
import clsx from 'clsx'

interface EventCardProps {
  title: string
  date: string
  time: string
  location: string
  capacity: number
  registered: number
  status: 'upcoming' | 'ongoing' | 'completed'
}

export default function EventCard({
  title,
  date,
  time,
  location,
  capacity,
  registered,
  status,
}: EventCardProps) {
  const percentage = (registered / capacity) * 100
  const statusColors = {
    upcoming: 'bg-blue-500',
    ongoing: 'bg-green-500',
    completed: 'bg-gray-500',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold flex-1">{title}</h3>
          <motion.div
            className={clsx(
              'px-3 py-1 rounded-full text-xs font-medium text-white flex items-center gap-2',
              statusColors[status]
            )}
            animate={{
              scale: status === 'ongoing' ? [1, 1.1, 1] : 1,
            }}
            transition={{
              duration: 2,
              repeat: status === 'ongoing' ? Infinity : 0,
              ease: 'easeInOut',
            }}
          >
            {status === 'ongoing' && (
              <motion.span
                className="w-2 h-2 bg-white rounded-full"
                animate={{
                  opacity: [1, 0.3, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </motion.div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Registration</span>
            <span className="font-medium">
              {registered}/{capacity}
            </span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple"
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}
