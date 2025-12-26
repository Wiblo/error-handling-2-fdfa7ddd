export interface AboutPreview {
  title: string
  description: string
  image: string
  imageAlt: string
}

export interface AboutFull {
  title: string
  paragraphs: string[]
  image: string
  imageAlt: string
}

/**
 * About section preview for homepage
 * Brief introduction with link to full about page
 */
export const aboutPreview: AboutPreview = {
  title: 'About Our Festive Practice',
  description:
    "Dr. Holly Evergreen is a cheerful chiropractor dedicated to keeping the North Pole community merry, bright, and pain-free! With specialized training in candy cane posture correction and sleigh-loading injury prevention, she brings holiday magic to every adjustment. From elves with workshop strain to reindeer with flight fatigue, Dr. Evergreen's festive approach ensures everyone can jingle all the way!",
  image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80',
  imageAlt: 'Festive Christmas wellness practice interior',
}

/**
 * Full about content for dedicated about page
 * Comprehensive information about the practice
 */
export const aboutFull: AboutFull = {
  title: 'About Dr. Holly Evergreen',
  paragraphs: [
    "Dr. Holly Evergreen brings the spirit of Christmas to chiropractic care every single day! After earning her degree from the prestigious North Pole School of Holistic Health (with honors in Festive Wellness), she's dedicated her practice to keeping Santa's helpers, toy makers, and cookie bakers in peak condition.",
    "Specializing in holiday-related injuries and year-round wellness, Dr. Evergreen combines traditional techniques with a sprinkle of Christmas magic. Whether you're suffering from wrapping-paper elbow, ornament-hanging neck strain, or general holiday hustle fatigue, she's got the perfect treatment plan to get you back to feeling jolly.",
    "At North Pole Wellness & Chiropractic, located in the heart of Christmas Village, every patient is treated like family. Our cozy, festive office is decked with twinkling lights, and we always have hot cocoa and gingerbread cookies in the waiting room. Come experience the most wonderful care of the year!",
  ],
  image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&q=80',
  imageAlt: 'Dr. Holly Evergreen in festive Christmas setting',
}
