import { Activity, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  slug: string
  name: string
  description: string
  duration: string
  price: string
  image: string
  imageAlt: string
  icon: LucideIcon
  benefits?: string[]
  featured?: boolean
  // Full treatment details for dedicated pages
  shortDescription?: string
  fullDescription?: string
  idealFor?: string[]
}

/**
 * All services offered by the practice
 * Update this array to add/modify services shown throughout the site
 */
export const services: Service[] = [
  {
    id: 'initial-consultation',
    slug: 'initial-consultation',
    name: 'Santa\'s Special Assessment',
    description:
      'A magical first visit where we check if you\'ve been naughty or nice to your spine! Includes a festive health history review, jingle bell movement test, and a personalized "Nice List" treatment plan to get you feeling merry and bright.',
    duration: '60 min',
    price: '$85',
    image: 'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=800&q=80',
    imageAlt: 'Festive holiday wellness consultation with Christmas decorations',
    icon: Activity,
    benefits: [
      'Complete holiday health assessment',
      'Candy cane posture analysis',
      'Personalized "Nice List" care plan',
      'First magical adjustment included',
    ],
    featured: true,
    shortDescription:
      'Begin your journey to yuletide wellness with our comprehensive festive assessment',
    fullDescription:
      'During your Santa\'s Special Assessment, Dr. Holly Evergreen conducts a thorough evaluation with plenty of holiday cheer! We\'ll review your wellness history while sipping hot cocoa, assess your posture for optimal gift-carrying capability, and perform our signature Jingle Bell Movement Test.\n\nUsing time-tested techniques combined with a sprinkle of Christmas magic, we identify what\'s been troubling your spine and create a personalized treatment plan. Your first adjustment comes with complimentary holiday music and the warmth of twinkling lights!',
    idealFor: [
      'First-time visitors to the North Pole',
      'Elves with workshop strain',
      'Reindeer handlers',
      'Gift wrappers with repetitive motion',
      'Cookie bakers needing preventative care',
      'Anyone wanting to feel jolly',
    ],
  },
  {
    id: 'follow-up',
    slug: 'follow-up-consultation',
    name: 'Elf\'s Tune-Up Session',
    description:
      'Keep the holiday spirit flowing with ongoing wellness care! These cheerful follow-up visits include progress checks, gentle adjustments, and therapeutic ho-ho-ho\'s to keep you dancing through the snow pain-free.',
    duration: '30 min',
    price: '$65',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80',
    imageAlt: 'Cozy Christmas-themed wellness treatment room',
    icon: Zap,
    benefits: [
      'Joyful progress evaluation',
      'Festive treatment adjustments',
      'Therapeutic candy cane stretches',
      'Take-home gingerbread wellness tips',
    ],
    featured: true,
    shortDescription:
      'Ongoing festive care to keep you merry, bright, and pain-free all season',
    fullDescription:
      'Your Elf\'s Tune-Up Sessions are essential for maintaining that jolly feeling! Each visit includes a cheerful reassessment of your condition, precision adjustments performed with the care of wrapping a delicate ornament, and complementary therapies as needed.\n\nDr. Evergreen fine-tunes your treatment plan based on your progress, ensuring you stay on Santa\'s Nice List of healthy patients. These appointments also include special exercises (like the Reindeer Stretch and Snowman Stand), lifestyle tips for surviving cookie season, and strategies to keep you feeling festive between visits.',
    idealFor: [
      'Ongoing holiday wellness',
      'Seasonal maintenance care',
      'Workshop recovery monitoring',
      'Sleigh-loading pain management',
      'Peak performance for caroling',
    ],
  },
]

/**
 * Get all services
 */
export function getAllServices(): Service[] {
  return services
}

/**
 * Get featured services only
 */
export function getFeaturedServices(): Service[] {
  return services.filter((service) => service.featured)
}

/**
 * Get a single service by slug
 */
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

/**
 * Get a single service by ID
 */
export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id)
}
