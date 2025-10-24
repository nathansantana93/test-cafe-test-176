'use client'

import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import MenuItem from '@/components/MenuItem'

const coffeeMenu = [
  {
    name: 'Espresso',
    description: 'Classic Italian espresso shot with rich, bold flavor',
    price: '$3.50',
    category: 'Hot Coffee',
  },
  {
    name: 'Americano',
    description: 'Espresso with hot water for a smooth, strong coffee',
    price: '$4.00',
    category: 'Hot Coffee',
  },
  {
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and velvety foam',
    price: '$4.75',
    category: 'Hot Coffee',
  },
  {
    name: 'Latte',
    description: 'Espresso with steamed milk and a light layer of foam',
    price: '$5.00',
    category: 'Hot Coffee',
  },
  {
    name: 'Caramel Macchiato',
    description: 'Espresso with vanilla, steamed milk, and caramel drizzle',
    price: '$5.50',
    category: 'Specialty',
  },
  {
    name: 'Mocha',
    description: 'Espresso with chocolate, steamed milk, and whipped cream',
    price: '$5.50',
    category: 'Specialty',
  },
  {
    name: 'Flat White',
    description: 'Double espresso with velvety microfoam milk',
    price: '$4.75',
    category: 'Hot Coffee',
  },
  {
    name: 'Vanilla Latte',
    description: 'Latte with house-made vanilla syrup',
    price: '$5.25',
    category: 'Specialty',
  },
  {
    name: 'Iced Coffee',
    description: 'Cold brew coffee served over ice',
    price: '$4.50',
    category: 'Cold Coffee',
  },
  {
    name: 'Iced Latte',
    description: 'Espresso and milk over ice',
    price: '$5.25',
    category: 'Cold Coffee',
  },
  {
    name: 'Cold Brew',
    description: 'Smooth, naturally sweet cold-steeped coffee',
    price: '$4.75',
    category: 'Cold Coffee',
  },
  {
    name: 'Nitro Cold Brew',
    description: 'Cold brew infused with nitrogen for a creamy texture',
    price: '$5.50',
    category: 'Cold Coffee',
  },
]

const foodMenu = [
  {
    name: 'Butter Croissant',
    description: 'Flaky, buttery French pastry baked fresh daily',
    price: '$3.75',
    category: 'Pastries',
  },
  {
    name: 'Chocolate Croissant',
    description: 'Classic croissant filled with rich dark chocolate',
    price: '$4.25',
    category: 'Pastries',
  },
  {
    name: 'Blueberry Muffin',
    description: 'Moist muffin loaded with fresh blueberries',
    price: '$3.50',
    category: 'Pastries',
  },
  {
    name: 'Cinnamon Roll',
    description: 'Warm cinnamon roll with cream cheese frosting',
    price: '$4.50',
    category: 'Pastries',
  },
  {
    name: 'Avocado Toast',
    description: 'Smashed avocado on sourdough with cherry tomatoes and feta',
    price: '$8.50',
    category: 'Food',
  },
  {
    name: 'Breakfast Sandwich',
    description: 'Egg, cheese, and bacon on an English muffin',
    price: '$7.50',
    category: 'Food',
  },
  {
    name: 'Turkey & Swiss Panini',
    description: 'Grilled panini with turkey, Swiss cheese, and pesto',
    price: '$9.50',
    category: 'Food',
  },
  {
    name: 'Caprese Sandwich',
    description: 'Fresh mozzarella, tomato, basil, and balsamic on ciabatta',
    price: '$9.00',
    category: 'Food',
  },
  {
    name: 'Greek Yogurt Parfait',
    description: 'Layers of yogurt, granola, and fresh berries',
    price: '$6.50',
    category: 'Healthy',
  },
  {
    name: 'Acai Bowl',
    description: 'Acai blend topped with granola, banana, and berries',
    price: '$10.50',
    category: 'Healthy',
  },
]

const categories = [
  { name: 'Hot Coffee', items: coffeeMenu.filter(item => item.category === 'Hot Coffee') },
  { name: 'Specialty Coffee', items: coffeeMenu.filter(item => item.category === 'Specialty') },
  { name: 'Cold Coffee', items: coffeeMenu.filter(item => item.category === 'Cold Coffee') },
  { name: 'Pastries', items: foodMenu.filter(item => item.category === 'Pastries') },
  { name: 'Food', items: foodMenu.filter(item => item.category === 'Food') },
  { name: 'Healthy Options', items: foodMenu.filter(item => item.category === 'Healthy') },
]

export default function MenuPage() {
  return (
    <>
      <Hero
        title="Our Menu"
        subtitle="Crafted with passion, served with care"
      />

      <Section background="cream">
        <div className="text-center mb-12">
          <p className="text-lg text-coffee-700 max-w-3xl mx-auto">
            From our signature espresso to our freshly baked pastries, every item on our menu
            is carefully crafted to bring you the best quality and flavor. All coffee drinks
            can be customized with your choice of milk and sweeteners.
          </p>
        </div>

        {categories.map((category, categoryIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            className="mb-16 last:mb-0"
          >
            <h2 className="text-3xl font-bold text-coffee-800 mb-8 pb-4 border-b-2 border-coffee-300">
              {category.name}
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {category.items.map((item, index) => (
                <MenuItem
                  key={index}
                  name={item.name}
                  description={item.description}
                  price={item.price}
                />
              ))}
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 p-8 bg-coffee-100 rounded-lg text-center"
        >
          <h3 className="text-2xl font-bold text-coffee-800 mb-4">
            Customization Options
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-coffee-700">
            <div>
              <h4 className="font-semibold mb-2">Milk Choices</h4>
              <p className="text-sm">Whole, 2%, Oat, Almond, Soy, Coconut</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Sweeteners</h4>
              <p className="text-sm">Sugar, Honey, Agave, Stevia</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Extra Shots</h4>
              <p className="text-sm">Add espresso shots for $1.00 each</p>
            </div>
          </div>
        </motion.div>
      </Section>
    </>
  )
}
