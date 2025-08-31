'use client'

import { motion } from 'framer-motion'
import { Sparkles, Code, Zap } from 'lucide-react'

interface LogoProps {
  variant?: 'default' | 'minimal' | 'icon'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Logo({ variant = 'default', size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  if (variant === 'icon') {
    return (
      <motion.div
        className={`flex items-center justify-center ${className}`}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative">
          {/* Sophisticated Icon Background */}
          <div className={`${iconSizes[size]} bg-black rounded-lg flex items-center justify-center`}>
            <Code className={`${iconSizes[size]} text-white`} />
          </div>
          {/* Sophisticated Accent */}
          <motion.div
            className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>
    )
  }

  if (variant === 'minimal') {
    return (
      <motion.div
        className={`flex items-center gap-2 ${className}`}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <div className={`${iconSizes[size]} bg-black rounded-lg flex items-center justify-center`}>
          <Code className={`${iconSizes[size]} text-white`} />
        </div>
        <span className={`font-light tracking-[0.1em] text-black ${sizeClasses[size]}`}>
          BELOOP
        </span>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={`flex items-center gap-3 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {/* Sophisticated Logo Icon */}
      <div className="relative">
        <div className={`${iconSizes[size]} bg-black rounded-xl flex items-center justify-center shadow-lg`}>
          <Code className={`${iconSizes[size]} text-white`} />
        </div>
        {/* Sophisticated Accent Elements */}
        <motion.div
          className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
      </div>

      {/* Sophisticated Typography */}
      <div className="flex flex-col">
        <span className={`font-extralight tracking-[0.15em] text-black ${sizeClasses[size]} leading-none`}>
          BELOOP
        </span>
        <span className={`font-light tracking-[0.2em] text-black/60 text-sm leading-none`}>
          DYNAMIC
        </span>
      </div>

      {/* Sophisticated Accent Icon */}
      <motion.div
        className="opacity-60"
        animate={{
          rotate: [0, 360]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <Sparkles className={`${iconSizes[size]} text-black/40`} />
      </motion.div>
    </motion.div>
  )
}
