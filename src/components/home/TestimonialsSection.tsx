'use client'

import React from 'react'
import { MapPin, Star } from 'lucide-react'

import { COMPANY_DETAILS } from '@/data/company'

import { SectionHeader } from './SectionHeader'

interface Testimonial {
  id: string
  name: string
  role: string
  city: string
  model: string
  rating: number
  quote: string
  headline: string
  avatarInitial: string
  savings: string
}

const REVIEWS: Testimonial[] = [
  {
    id: '1',
    name: 'Saurabh Srivastava',
    role: 'Senior Financial Analyst',
    city: 'Dwarka Sector 11, New Delhi',
    model: 'Eparv Panther (City Commuter)',
    rating: 5,
    headline: 'Dwarka to Aerocity commute is now completely sweat-free!',
    quote:
      'My 14 km office commute from Dwarka used to take 45–50 minutes in bumper-to-bumper morning traffic. On the Panther, I cruise through bypass roads in 25 minutes flat. Being able to take the battery up to my 3rd floor flat to charge via a normal 5A socket is an absolute game-changer.',
    avatarInitial: 'SS',
    savings: '₹3,200/mo saved on petrol',
  },
  {
    id: '2',
    name: 'Dr. Manisha Verma',
    role: 'Assistant Professor & Daily Commuter',
    city: 'Gomti Nagar, Lucknow, UP',
    model: 'Eparv Savitri (Comfort Roadster)',
    rating: 5,
    headline: 'Upright sitting posture and sturdy carrier make it so practical',
    quote:
      'I wanted a reliable electric cycle for university commutes and local grocery runs. Savitri’s upright posture is very comfortable for daily riding, and the heavy-duty rear carrier easily carries books and shopping bags. Full charge takes just 2.5 hours.',
    avatarInitial: 'MV',
    savings: '₹2,400/mo saved',
  },
  {
    id: '3',
    name: 'Nitin Agrawal',
    role: 'Civil Contractor & Site Engineer',
    city: 'Vijay Nagar, Indore, MP',
    model: 'Eparv Visalka (Trail MTB)',
    rating: 5,
    headline: 'Conquers Indore bypass flyovers and broken roads with zero effort',
    quote:
      'Indore flyovers and ongoing roadwork test any vehicle. Visalka’s front suspension absorbs harsh bumps effortlessly and the 250W hub motor powers up steep inclines without breaking a sweat. The dual disc brakes give incredible confidence in wet weather.',
    avatarInitial: 'NA',
    savings: '₹3,800/mo saved',
  },
  {
    id: '4',
    name: 'Ankit Mehra',
    role: 'Tech Operations Lead',
    city: 'Sector 62, Noida, UP',
    model: 'Eparv Lahari (Long Range Cruiser)',
    rating: 5,
    headline: 'The 110 km range is genuine — charge it just twice a week',
    quote:
      'I travel 32 km round-trip between Noida and Delhi. Lahari easily delivers 3 full days of riding on pedal assist mode on a single charge. The build quality, frame rigidity, and responsive motor response are far superior to generic conversion kits.',
    avatarInitial: 'AM',
    savings: '₹4,100/mo saved',
  },
  {
    id: '5',
    name: 'Rameshwar Tiwari',
    role: 'Stationery Store Owner',
    city: 'Kankarbagh, Patna, Bihar',
    model: 'Eparv Savitri (Family Utility)',
    rating: 5,
    headline: 'Replaced my old 100cc petrol scooter for all shop supply runs',
    quote:
      'I used to spend nearly ₹3,500 every month on petrol for my shop deliveries in Patna. Since switching to Savitri, my monthly electricity bill only increased by around ₹80! It requires no RTO registration, no road tax, and zero petrol bills.',
    avatarInitial: 'RT',
    savings: '₹3,400/mo saved',
  },
  {
    id: '6',
    name: 'Harshit Kapoor',
    role: 'B.Tech Student',
    city: 'Janakpuri / Dwarka, New Delhi',
    model: 'Eparv Panther (Stealth Commuter)',
    rating: 5,
    headline: 'Best purchase for college travel. No license and zero fuel cost!',
    quote:
      'Travelling between Janakpuri and Dwarka campus every day was getting expensive on autos and metro. Panther is lightweight, fast, and the key ignition and battery lock provide great security when parked outside coaching or college.',
    avatarInitial: 'HK',
    savings: 'Pocket money intact',
  },
  {
    id: '7',
    name: 'Vikramaditya Chauhan',
    role: 'Corporate Professional',
    city: 'DLF CyberCity, Gurugram, Haryana',
    model: 'Eparv Satya (Everyday Rugged)',
    rating: 5,
    headline: 'Instant motor cut-off on brakes and rock-solid build quality',
    quote:
      'Gurugram traffic requires quick braking and agile handling. The electronic motor cut-off stops acceleration the split-second you touch the brake levers. Customer support from the Eparv Dwarka head office was exemplary from order to delivery.',
    avatarInitial: 'VC',
    savings: '₹2,800/mo saved',
  },
  {
    id: '8',
    name: 'Sunil Kumar Yadav',
    role: 'Quick Commerce Fleet Rider',
    city: 'Delhi NCR',
    model: 'Eparv Lahari (Heavy Duty)',
    rating: 5,
    headline: '100% of my delivery earnings stay in my pocket now',
    quote:
      'When you ride 60–80 km daily delivering packages, fuel eats up half your daily income. On the Eparv Lahari, my daily running cost is barely ₹4. The frame is tough and the battery charges quickly between shifts.',
    avatarInitial: 'SY',
    savings: '₹5,000+/mo saved',
  },
]

const initialsTone = ['bg-primary/10 text-primary', 'bg-amber-500/10 text-amber-700 dark:text-amber-400', 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400']

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-y border-border/60 bg-card/50 py-20 sm:py-24"
    >
      <div className="container">
        <SectionHeader
          id="testimonials-heading"
          eyebrow="Rider stories"
          title={
            <>
              Trusted by{' '}
              <SectionHeader.Accent>{COMPANY_DETAILS.metrics.cyclesServed} riders</SectionHeader.Accent>{' '}
              across India
            </>
          }
          description="Real commutes and real savings — from Dwarka and Noida to Lucknow, Patna and Indore, here is what owners say about switching to Eparv."
          className="mb-12 lg:mb-14"
        />

        <div className="mx-auto max-w-6xl columns-1 gap-6 md:columns-2 lg:columns-3">
          {REVIEWS.map((review, i) => (
            <figure
              key={review.id}
              className="mb-6 break-inside-avoid rounded-2xl border border-border bg-background p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <Star key={s} className="size-3.5 fill-energy text-energy" aria-hidden="true" />
                  ))}
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {review.savings}
                </span>
              </div>

              <blockquote className="mt-4">
                <p className="font-semibold leading-snug text-foreground">
                  &ldquo;{review.headline}&rdquo;
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{review.quote}</p>
              </blockquote>

              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${initialsTone[i % initialsTone.length]}`}
                  aria-hidden="true"
                >
                  {review.avatarInitial}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">{review.name}</span>
                  <span className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                    <MapPin className="size-3 shrink-0" aria-hidden="true" />
                    {review.city}
                  </span>
                </span>
                <span className="shrink-0 rounded-lg bg-muted px-2 py-1 text-[11px] font-medium text-foreground">
                  {review.model.split(' (')[0].replace(/^Eparv\s+/i, '')}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
