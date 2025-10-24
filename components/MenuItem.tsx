'use client'

import { motion } from 'framer-motion'
import Card from './Card'

interface MenuItemProps {
  name: string
  description: string
  price: string
  category?: string
}

export default function MenuItem({ name, description, price, category }: MenuItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card hover className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-coffee-800">{name}</h3>
          <span className="text-lg font-semibold text-coffee-600">{price}</span>
        </div>
        {category && (
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-cream-200 text-coffee-700 rounded-full mb-2">
            {category}
          </span>
        )}
        <p className="text-coffee-600">{description}</p>
      </Card>
    </motion.div>
  )
}
