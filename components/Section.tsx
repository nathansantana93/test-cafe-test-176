import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  background?: 'white' | 'cream' | 'coffee'
}

export default function Section({
  children,
  className = '',
  background = 'white'
}: SectionProps) {
  const bgColors = {
    white: 'bg-white',
    cream: 'bg-cream-50',
    coffee: 'bg-coffee-50',
  }

  return (
    <section className={`py-16 md:py-24 ${bgColors[background]} ${className}`}>
      <div className="container mx-auto px-4">
        {children}
      </div>
    </section>
  )
}
