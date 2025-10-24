'use client'

import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import ContactForm from '@/components/ContactForm'
import Card from '@/components/Card'

const contactInfo = [
  {
    icon: '📍',
    title: 'Location',
    details: ['123 Coffee Street', 'Brewville, BV 12345'],
  },
  {
    icon: '📞',
    title: 'Phone',
    details: ['(555) 123-4567'],
  },
  {
    icon: '✉️',
    title: 'Email',
    details: ['hello@testcafe.com'],
  },
  {
    icon: '⏰',
    title: 'Hours',
    details: [
      'Mon-Fri: 7:00 AM - 8:00 PM',
      'Sat: 8:00 AM - 9:00 PM',
      'Sun: 8:00 AM - 6:00 PM',
    ],
  },
]

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Get in Touch"
        subtitle="We'd love to hear from you"
      />

      <Section background="cream">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 text-center h-full">
                <div className="text-5xl mb-4">{info.icon}</div>
                <h3 className="text-xl font-bold text-coffee-800 mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-coffee-600">
                    {detail}
                  </p>
                ))}
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-coffee-800 mb-6">
              Send Us a Message
            </h2>
            <p className="text-coffee-600 mb-8">
              Have a question or feedback? Fill out the form below and we'll get back to you
              as soon as possible.
            </p>
            <ContactForm />
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-coffee-800 mb-6">
              Visit Our Cafe
            </h2>
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-coffee-200 to-cream-300 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a317a4e5f3b%3A0xf6c5d6e6b5f5e5e5!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Test Cafe Location"
                  className="absolute inset-0"
                />
              </div>
            </Card>

            <div className="mt-8 p-6 bg-coffee-100 rounded-lg">
              <h3 className="text-xl font-bold text-coffee-800 mb-4">
                Parking & Accessibility
              </h3>
              <ul className="space-y-2 text-coffee-700">
                <li className="flex items-start gap-2">
                  <span className="text-coffee-600 mt-1">•</span>
                  <span>Free street parking available</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coffee-600 mt-1">•</span>
                  <span>Wheelchair accessible entrance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coffee-600 mt-1">•</span>
                  <span>Public transportation nearby</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coffee-600 mt-1">•</span>
                  <span>Bike rack at entrance</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  )
}
