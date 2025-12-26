export interface FeatureBlock {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
  imagePosition: 'left' | 'right'
}

/**
 * Features section content
 * Highlighting key features, benefits, or unique aspects of the practice
 */
export const featureBlocks: FeatureBlock[] = [
  {
    id: 'feature-1',
    title: 'Magical Christmas Wellness',
    description:
      'Our festive approach combines traditional chiropractic magic with a sprinkle of North Pole charm! We believe wellness should be as joyful as opening presents on Christmas morning. From candy cane stretches to gingerbread-inspired balance exercises, every treatment brings holiday cheer and lasting relief.',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80',
    imageAlt: 'Cozy Christmas wellness treatment setting',
    imagePosition: 'right',
  },
  {
    id: 'feature-2',
    title: 'Ho-Ho-Holistic Techniques',
    description:
      'We use time-honored methods passed down from generations of North Pole healers, combined with gentle modern techniques. Each adjustment is performed with the precision of Santa checking his list twice, ensuring you leave feeling merry, bright, and ready to jingle all the way home!',
    image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&q=80',
    imageAlt: 'Traditional Christmas-inspired wellness techniques',
    imagePosition: 'left',
  },
  {
    id: 'feature-3',
    title: 'Personalized "Nice List" Plans',
    description:
      'Every patient receives a custom wellness plan as unique as a snowflake! Dr. Evergreen takes time to understand your holiday hustle and creates a roadmap to keep you feeling jolly. Whether you\'re an elf, a toy maker, or just someone who loves the season, we have the perfect plan for you.',
    image: 'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=800&q=80',
    imageAlt: 'Personalized festive wellness consultation',
    imagePosition: 'right',
  },
]
