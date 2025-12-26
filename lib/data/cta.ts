export interface CTAContent {
  title: string
  description: string
  ctaText: string
  ctaUrl: string
  backgroundImage: string
  backgroundImageAlt: string
}

/**
 * CTA (Call-to-Action) section content
 * Update this to modify the CTA section shown on the homepage
 */
export const ctaContent: CTAContent = {
  title: 'Ready to Feel Merry & Bright?',
  description:
    'Experience the magic of festive wellness care! Dr. Holly Evergreen is ready to help you jingle all the way to optimal health. Come visit our cozy North Pole practice - we have hot cocoa and gingerbread cookies waiting!',
  ctaText: 'Book Your Festive Visit',
  ctaUrl: 'https://sticksandstoneswellnesshub.pencilmein.online/Booking',
  backgroundImage: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=1600&q=80',
  backgroundImageAlt: 'Warm and inviting Christmas wellness treatment room',
}
