import React from 'react'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-img')

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src={aboutImage?.imageUrl || 'https://picsum.photos/seed/about/800/600'}
            alt="Horizon Team"
            fill
            className="object-cover"
            data-ai-hint="teamwork office"
          />
          <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm">About Horizon</h2>
            <h3 className="text-3xl md:text-4xl font-bold font-headline leading-tight">
              We create digital tools that drive success
            </h3>
          </div>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Founded with a vision to simplify digital complexity, Horizon provides world-class design and engineering for businesses that refuse to settle for ordinary. 
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our approach combines aesthetic brilliance with technical excellence, ensuring that every project we touch not only looks stunning but performs flawlessly under pressure.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="space-y-1">
              <span className="text-3xl font-bold text-accent">150+</span>
              <p className="text-sm text-muted-foreground">Successful Projects</p>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-bold text-accent">50+</span>
              <p className="text-sm text-muted-foreground">Expert Developers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}