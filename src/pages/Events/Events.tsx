import { motion } from 'framer-motion'
import EventCard from '@/components/EventCard/EventCard'

const events = [
  {
    id: 1,
    title: 'Tech Hackathon 2024',
    date: 'February 15, 2024',
    time: '10:00 AM - 6:00 PM',
    location: 'Main Auditorium',
    capacity: 200,
    registered: 156,
    status: 'upcoming' as const,
  },
  {
    id: 2,
    title: 'Art Exhibition Opening',
    date: 'February 18, 2024',
    time: '2:00 PM - 8:00 PM',
    location: 'Arts Gallery',
    capacity: 150,
    registered: 150,
    status: 'upcoming' as const,
  },
  {
    id: 3,
    title: 'Sports Day Championship',
    date: 'February 20, 2024',
    time: '9:00 AM - 5:00 PM',
    location: 'Sports Complex',
    capacity: 500,
    registered: 423,
    status: 'upcoming' as const,
  },
  {
    id: 4,
    title: 'Cultural Festival',
    date: 'February 13, 2024',
    time: '4:00 PM - 10:00 PM',
    location: 'Cultural Center',
    capacity: 300,
    registered: 287,
    status: 'ongoing' as const,
  },
  {
    id: 5,
    title: 'Music Concert',
    date: 'February 10, 2024',
    time: '7:00 PM - 10:00 PM',
    location: 'Auditorium',
    capacity: 400,
    registered: 400,
    status: 'completed' as const,
  },
  {
    id: 6,
    title: 'Entrepreneurship Workshop',
    date: 'February 22, 2024',
    time: '11:00 AM - 3:00 PM',
    location: 'Business School',
    capacity: 100,
    registered: 78,
    status: 'upcoming' as const,
  },
]

export default function Events() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Events</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover and register for upcoming events
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <EventCard {...event} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
