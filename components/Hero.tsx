'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface HeroProps {
  title: string
  subtitle?: string
  children?: ReactNode
  backgroundImage?: string
}

export default function Hero({ title, subtitle, children, backgroundImage }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-coffee-700 via-coffee-600 to-coffee-800 text-white py-20 md:py-32 overflow-hidden">
      {backgroundImage && (
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-cream-200 mb-8">{subtitle}</p>
          )}
          {children}
        </motion.div>
      </div>

      {/* Decorative coffee beans */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-coffee-900 to-transparent" />
    </section>
  )
}
