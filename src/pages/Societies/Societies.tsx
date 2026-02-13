import { motion } from 'framer-motion'
import SocietyCard from '@/components/SocietyCard/SocietyCard'

const societies = [
  {
    id: 1,
    name: 'Tech Innovation Society',
    members: 245,
    location: 'Building A, Room 101',
    description: 'A community of tech enthusiasts working on cutting-edge projects and innovations.',
    category: 'Technology',
  },
  {
    id: 2,
    name: 'Art & Design Club',
    members: 180,
    location: 'Arts Building, Studio 3',
    description: 'Exploring creativity through various forms of art and design.',
    category: 'Arts',
  },
  {
    id: 3,
    name: 'Sports & Fitness',
    members: 320,
    location: 'Sports Complex',
    description: 'Promoting physical wellness and competitive sports activities.',
    category: 'Sports',
  },
  {
    id: 4,
    name: 'Cultural Society',
    members: 195,
    location: 'Cultural Center',
    description: 'Celebrating diversity and cultural heritage through events and activities.',
    category: 'Cultural',
  },
  {
    id: 5,
    name: 'Music & Performance',
    members: 150,
    location: 'Auditorium',
    description: 'Bringing together musicians and performers for concerts and shows.',
    category: 'Arts',
  },
  {
    id: 6,
    name: 'Entrepreneurship Hub',
    members: 120,
    location: 'Business School',
    description: 'Fostering innovation and supporting student startups.',
    category: 'Business',
  },
  {
    id: 7,
    name: 'Environmental Club',
    members: 95,
    location: 'Science Building',
    description: 'Advocating for sustainability and environmental awareness.',
    category: 'Science',
  },
  {
    id: 8,
    name: 'Photography Society',
    members: 165,
    location: 'Media Lab',
    description: 'Capturing moments and exploring the art of photography.',
    category: 'Arts',
  },
]

export default function Societies() {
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
          <h1 className="text-3xl font-bold mb-2">Societies</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Explore and join various student societies
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {societies.map((society, index) => (
          <motion.div
            key={society.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <SocietyCard {...society} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
