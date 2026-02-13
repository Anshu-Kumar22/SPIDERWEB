import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import clsx from 'clsx'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  change?: number
  color?: 'cyan' | 'purple'
}

export default function StatCard({ title, value, icon: Icon, change, color = 'cyan' }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      const stepDuration = duration / steps

      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setDisplayValue(value)
          clearInterval(timer)
        } else {
          setDisplayValue(Math.floor(current))
        }
      }, stepDuration)

      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <motion.div
      ref={ref}
      className={clsx(
        'glass-card p-6',
        color === 'cyan' && 'hover:shadow-glow-cyan',
        color === 'purple' && 'hover:shadow-glow-purple'
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -4 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</h3>
        <div className={clsx(
          'p-3 rounded-xl',
          color === 'cyan' && 'bg-neon-cyan/20 text-neon-cyan',
          color === 'purple' && 'bg-neon-purple/20 text-neon-purple'
        )}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <motion.span
          className="text-3xl font-bold"
          key={displayValue}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {displayValue.toLocaleString()}
        </motion.span>
        {change !== undefined && (
          <span className={clsx(
            'text-sm font-medium',
            change >= 0 ? 'text-green-500' : 'text-red-500'
          )}>
            {change >= 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
    </motion.div>
  )
}
