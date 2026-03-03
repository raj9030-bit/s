import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Layout, Code, LineChart, Shield, Zap, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  {
    title: 'UI/UX Design',
    description: 'User-centered design that captures attention and drives conversion through intuitive experiences.',
    icon: Layout,
    color: 'text-primary'
  },
  {
    title: 'Web Development',
    description: 'High-performance web applications built with the latest technologies for speed and scalability.',
    icon: Code,
    color: 'text-accent'
  },
  {
    title: 'Digital Strategy',
    description: 'Data-driven insights and strategic planning to help your business reach its full potential online.',
    icon: LineChart,
    color: 'text-primary'
  },
  {
    title: 'Cyber Security',
    description: 'Robust security measures to protect your digital assets and ensure user data privacy.',
    icon: Shield,
    color: 'text-accent'
  },
  {
    title: 'Performance Optimization',
    description: 'Expert analysis and fine-tuning to make your digital platforms lightning fast.',
    icon: Zap,
    color: 'text-primary'
  },
  {
    title: 'Cloud Solutions',
    description: 'Modern cloud infrastructure management to ensure 99.9% uptime and global accessibility.',
    icon: Globe,
    color: 'text-accent'
  }
]

export function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-card/30">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold font-headline">Solutions for the Future</h3>
          <p className="text-muted-foreground text-lg">
            We provide a comprehensive suite of digital services designed to help modern enterprises thrive in an ever-changing landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-card border-border hover:border-accent transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardHeader className="space-y-4">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-background", service.color)}>
                  <service.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
