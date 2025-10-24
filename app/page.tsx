'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Button from '@/components/Button'
import Card from '@/components/Card'
import MenuItem from '@/components/MenuItem'

const featuredItems = [
  {
    name: 'Signature Espresso',
    description: 'Rich, bold espresso made from premium Arabica beans',
    price: '$4.50',
    category: 'Coffee',
  },
  {
    name: 'Caramel Macchiato',
    description: 'Espresso with vanilla, steamed milk, and caramel drizzle',
    price: '$5.50',
    category: 'Specialty',
  },
  {
    name: 'Artisan Croissant',
    description: 'Buttery, flaky pastry baked fresh daily',
    price: '$3.75',
    category: 'Pastries',
  },
]

const features = [
  {
    icon: '☕',
    title: 'Premium Coffee',
    description: 'We source only the finest beans from sustainable farms worldwide',
  },
  {
    icon: '🏠',
    title: 'Cozy Atmosphere',
    description: 'A warm, welcoming space perfect for work, study, or relaxation',
  },
  {
    icon: '🥐',
    title: 'Fresh Pastries',
    description: 'Delicious baked goods made fresh in-house every morning',
  },
]

export default function Home() {
  return (
    <>
      <Hero
        title="Welcome to Test Cafe"
        subtitle="The best coffee in town, served with warmth and care"
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link href="/menu">
            <Button size="lg">View Menu</Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="bg-transparent border-cream-200 text-cream-50 hover:bg-cream-50 hover:text-coffee-800">
              Visit Us
            </Button>
          </Link>
        </div>
      </Hero>

      {/* About Section */}
      <Section background="cream">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-coffee-800 mb-6">
              Where Every Cup Tells a Story
            </h2>
            <p className="text-lg text-coffee-700 mb-4">
              At Test Cafe, we believe that coffee is more than just a drink—it's an experience.
              Our passionate baristas craft each cup with precision and care, using only the finest
              beans sourced from sustainable farms around the world.
            </p>
            <p className="text-lg text-coffee-700 mb-6">
              Whether you're starting your day, taking a break, or catching up with friends,
              our warm and welcoming atmosphere provides the perfect backdrop for life's special moments.
            </p>
            <Link href="/menu">
              <Button variant="primary">Explore Our Menu</Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-96 rounded-lg overflow-hidden shadow-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600"
              alt="Coffee being poured"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </Section>

      {/* Featured Menu Items */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-coffee-800 mb-4">
            Featured Favorites
          </h2>
          <p className="text-lg text-coffee-600">
            Discover some of our most beloved menu items
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {featuredItems.map((item, index) => (
            <MenuItem key={index} {...item} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/menu">
            <Button variant="secondary" size="lg">
              See Full Menu
            </Button>
          </Link>
        </div>
      </Section>

      {/* Features Section */}
      <Section background="cream">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-coffee-800 mb-4">
            Why Choose Test Cafe?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="p-8 text-center h-full">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-coffee-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-coffee-600">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-coffee-700 to-coffee-600 rounded-2xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Visit Us Today
          </h2>
          <p className="text-xl text-cream-100 mb-8 max-w-2xl mx-auto">
            Experience the warmth, taste the quality, and feel the difference.
            We can't wait to serve you!
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Find Our Location
            </Button>
          </Link>
        </motion.div>
      </Section>
    </>
  )
}
