export const RESTAURANT = {
  name: 'ANNACHIES',
  tamilName: 'அண்ணாச்சீஸ் உணவகம்',
  tagline: 'Good food. Good moments. Together.',
  address:
    'WPQW+QPM, Karunya Nagar, Boluvampatti, Madawarayapuram, Tamil Nadu 641114, India',
  phoneDisplay: '+91 98946 19969',
  phoneHref: 'tel:+919894619969',
  priceRange: '₹200–₹400 per person',
  services: ['Dine-in', 'Takeaway', 'Delivery'],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=WPQW%2BQPM%20Karunya%20Nagar%2C%20Boluvampatti%2C%20Madawarayapuram%2C%20Tamil%20Nadu%20641114%2C%20India',
};

export const DISHES = [
  'Chicken Biriyani',
  'American Chop Suey',
  'Tandoori Chicken',
  'Chicken Noodles',
  'Chicken Fried Rice',
  'Egg Parotta',
  'Parotta & Pepper Chicken',
  'Chicken Chilli Parotta',
  'Empty Biriyani',
];

export const SECTION_IDS = {
  hero: 'home',
  menu: 'menu',
  about: 'about',
  visit: 'visit',
} as const;

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
