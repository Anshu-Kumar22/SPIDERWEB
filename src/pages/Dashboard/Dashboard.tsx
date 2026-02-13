import { motion } from 'framer-motion'
import { Users, Calendar, TrendingUp, Activity } from 'lucide-react'
import { LineChart, Line, PieChart, Pie, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Cell } from 'recharts'
import StatCard from '@/components/StatCard/StatCard'
import GlassCard from '@/components/GlassCard/GlassCard'

const statData = [
  { title: 'Total Societies', value: 24, icon: Users, change: 12, color: 'cyan' as const },
  { title: 'Active Events', value: 18, icon: Calendar, change: 8, color: 'purple' as const },
  { title: 'Total Members', value: 1248, icon: Users, change: 15, color: 'cyan' as const },
  { title: 'Growth Rate', value: 23, icon: TrendingUp, change: 5, color: 'purple' as const },
]

const chartData = [
  { name: 'Jan', events: 12, members: 800 },
  { name: 'Feb', events: 15, members: 900 },
  { name: 'Mar', events: 18, members: 1000 },
  { name: 'Apr', events: 20, members: 1100 },
  { name: 'May', events: 22, members: 1200 },
  { name: 'Jun', events: 18, members: 1248 },
]

const categoryData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Arts', value: 25, color: '#a855f7' },
  { name: 'Sports', value: 20, color: '#10b981' },
  { name: 'Cultural', value: 20, color: '#f59e0b' },
]

const recentActivity = [
  { id: 1, action: 'New member joined', society: 'Tech Society', time: '2 mins ago' },
  { id: 2, action: 'Event created', society: 'Arts Club', time: '15 mins ago' },
  { id: 3, action: 'Society updated', society: 'Sports Club', time: '1 hour ago' },
  { id: 4, action: 'New member joined', society: 'Cultural Society', time: '2 hours ago' },
]

const upcomingEvents = [
  { id: 1, title: 'Hackathon 2024', date: 'Feb 15', time: '10:00 AM' },
  { id: 2, title: 'Art Exhibition', date: 'Feb 18', time: '2:00 PM' },
  { id: 3, title: 'Sports Day', date: 'Feb 20', time: '9:00 AM' },
]

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statData.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <GlassCard className="p-6">
          <h2 className="text-xl font-bold mb-6">Activity Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="events"
                stroke="#00f5ff"
                strokeWidth={2}
                dot={{ fill: '#00f5ff', r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="members"
                stroke="#a855f7"
                strokeWidth={2}
                dot={{ fill: '#a855f7', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Doughnut Chart */}
        <GlassCard className="p-6">
          <h2 className="text-xl font-bold mb-6">Society Categories</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-5 h-5 text-neon-cyan" />
            <h2 className="text-xl font-bold">Recent Activity</h2>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-neon-cyan mt-2" />
                <div className="flex-1">
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.society}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Upcoming Events */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-5 h-5 text-neon-purple" />
            <h2 className="text-xl font-bold">Upcoming Events</h2>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div>
                  <p className="font-medium">{event.title}</p>
                  <p className="text-sm text-gray-500">
                    {event.date} • {event.time}
                  </p>
                </div>
                <motion.button
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-white text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View
                </motion.button>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  )
}
