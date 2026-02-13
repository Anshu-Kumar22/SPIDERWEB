import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-14 rounded-full glass-card flex items-center justify-center overflow-hidden group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          rotate: theme === 'dark' ? 0 : 360,
        }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <Sun
          className={`absolute inset-0 m-auto w-6 h-6 text-yellow-500 transition-opacity duration-500 ${
            theme === 'light' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </motion.div>
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          y: theme === 'dark' ? 0 : 20,
          opacity: theme === 'dark' ? 1 : 0,
        }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <Moon
          className={`absolute inset-0 m-auto w-6 h-6 text-cyan-400 transition-opacity duration-500 ${
            theme === 'dark' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={{
          scale: theme === 'dark' ? [1, 1.2, 1] : [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </motion.button>
  )
}
