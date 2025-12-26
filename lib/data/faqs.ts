export interface FaqItem {
  id: string
  question: string
  answer: string
}

/**
 * Frequently Asked Questions
 * Update this array to modify FAQs shown on the site
 */
export const faqs: FaqItem[] = [
  {
    id: 'first-visit',
    question: 'What should I expect on my first festive visit?',
    answer:
      "Your Santa's Special Assessment includes a merry history review while sipping hot cocoa, followed by our signature Jingle Bell Movement Test! We'll discuss your wellness wishes and create your personalized 'Nice List' treatment plan. The first visit lasts about 60 magical minutes, complete with twinkling lights and holiday music. Follow-up Elf's Tune-Up Sessions are 30 minutes of pure holiday cheer!",
  },
  {
    id: 'medical-aid',
    question: 'Do you accept Christmas cookies as payment?',
    answer:
      'While we absolutely LOVE gingerbread cookies and hot cocoa, we do accept regular payment methods including credit cards, cash, and major insurance plans! But feel free to bring cookies anyway - Dr. Evergreen never says no to holiday treats. We work with most major insurance providers and handle all the paperwork so you can focus on feeling merry.',
  },
  {
    id: 'painful',
    question: 'Will adjustments hurt more than stepping on a LEGO brick?',
    answer:
      "Great question! Unlike stepping on toys from Santa's workshop, our adjustments are gentle and designed to bring relief, not pain. You might hear a satisfying 'pop' (like opening a present!), but the treatment is performed with the care of handling delicate ornaments. We check in constantly to ensure you're as comfortable as a cat by a warm fireplace.",
  },
  {
    id: 'sessions',
    question: 'How many sessions until I can jingle all the way?',
    answer:
      "It depends on what's troubling your spine! After your initial assessment, Dr. Evergreen will create a customized timeline. Most North Pole residents feel significantly jollier within 2-4 sessions. Chronic conditions (like years of bad sleigh-loading posture) might need ongoing care. Think of it like the 12 Days of Christmas - we'll get you singing by the end!",
  },
  {
    id: 'pregnancy',
    question: 'Can expecting mothers of future elves get care?',
    answer:
      'Absolutely! Chiropractic care is wonderfully safe for expecting mothers. We use specialized techniques gentler than falling snowflakes to help manage pregnancy discomfort and ensure proper alignment for delivery day. Many mamas-to-be find relief from back pain and can even teach their little ones the Christmas spirit before they arrive!',
  },
  {
    id: 'children',
    question: 'Do you treat little elves and children?',
    answer:
      'Of course! From tiny elves to growing reindeer trainers, children of all ages are welcome at our practice. We use gentle, age-appropriate techniques perfect for treating issues like growing pains, sports injuries from snowball fights, and posture problems from too much cookie decorating. Starting wellness care young helps them grow up merry and healthy!',
  },
  {
    id: 'appointment',
    question: 'How do I book my festive appointment?',
    answer:
      'You can book through our magical online system, give us a ring at the North Pole (555) 123-4567, or send a letter via email! We\'re open 6 days a week to fit your busy holiday schedule - whether you\'re wrapping presents, baking cookies, or loading sleighs. Our practice is located at 1225 Candy Cane Lane in Christmas Village!',
  },
  {
    id: 'what-to-wear',
    question: 'Should I wear my ugly Christmas sweater?',
    answer:
      'While we LOVE ugly Christmas sweaters (and might award prizes for the best ones!), we recommend comfortable, loose-fitting clothing for your appointment. Think cozy holiday pajamas rather than formal elf attire. You\'ll need to move around during examination, so save the fancy velvet and sequins for the Christmas party!',
  },
]

/**
 * Get all FAQs
 */
export function getAllFaqs(): FaqItem[] {
  return faqs
}

/**
 * Get a single FAQ by ID
 */
export function getFaqById(id: string): FaqItem | undefined {
  return faqs.find((faq) => faq.id === id)
}
