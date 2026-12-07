import { BRAND_IMAGES } from './assets';

export interface MenuItem {
  id: string;
  name: string;
  category: 'Burgers' | 'Bowls & Chicken' | 'Sides';
  priceLabel: string;
  image: string;
  detail: string;
  verificationStatus: 'confirmed-photo' | 'photo-pending-label';
  quick: {
    category: string;
    pricing: string;
    photos: string;
    timing: string;
  };
  tags: string[];
}

export interface NeighborhoodStop {
  id: string;
  label: string;
  note: string;
  image: string;
  alt: string;
  containerClass: string;
  noteClass: string;
}

export const BUSINESS_INFO = {
  name: 'Burger Hood',
  shortName: 'BURGER HOOD',
  tagline: 'GOL MAIDAN · ULHASNAGAR NO. 1 · OPENS 5:30 PM',
  address:
    'Kalyani Resi Complex, Plot No. 619, Sidhi Vinayak Nagar, Opposite Madhuban Hotel, Gol Maidan, Ulhasnagar No. 1, Thane, Maharashtra 421002',
  shortAddress: 'Opposite Madhuban Hotel, Gol Maidan, Ulhasnagar No. 1',
  hours: 'Opens 5:30 PM onwards (Evening)',
  coordinates: '19.2358° N, 73.1576° E',
  justdialSummary: '3.8 / 5 on Justdial · Approx. ₹200-₹400 for two',
  links: {
    googleMaps: 'https://maps.app.goo.gl/6eGSH9Hos7hWQm679',
    instagram: 'https://www.instagram.com/burgerhood.unr/',
    justdial:
      'https://www.justdial.com/Thane/Burger-Hood-Gol-Maidan-Ulhasnagar-No-1/022PXX22-XX22-260426042322-W2Y1',
    zomato: null as string | null,
    swiggy: null as string | null,
  },
} as const;

/**
 * Menu items strictly grounded in verified uploaded Burger Hood photos & promos.
 * No dish names, ingredients, or INR prices are invented where not yet supplied.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'istanbul-drift',
    name: 'Istanbul Drift',
    category: 'Burgers',
    priceLabel: '₹ Price on Counter Menu',
    image: BRAND_IMAGES.burgerWithHands,
    detail: 'Glazed patty, melted cheese slice & crisp lettuce inside a soft toasted bun',
    verificationStatus: 'confirmed-photo',
    quick: {
      category: 'Signature Burger',
      pricing: '₹ Price Pending',
      photos: 'Authentic Store Photo',
      timing: 'From 5:30 PM',
    },
    tags: ['Real Photo', 'Confirmed Dish'],
  },
  {
    id: 'cheese-pour-burger',
    name: 'Cheese-Pour Burger',
    category: 'Burgers',
    priceLabel: '₹ Price on Counter Menu',
    image: BRAND_IMAGES.heroBurger,
    detail: 'Grilled patty topped with melted cheese & rich orange sauce pour (confirm exact menu name)',
    verificationStatus: 'photo-pending-label',
    quick: {
      category: 'House Burger',
      pricing: '₹ Price Pending',
      photos: 'Authentic Store Photo',
      timing: 'From 5:30 PM',
    },
    tags: ['Real Photo', 'Confirm Name & ₹'],
  },
  {
    id: 'cheesy-fries',
    name: 'Cheesy Fries',
    category: 'Sides',
    priceLabel: '₹ Price on Counter Menu',
    image: BRAND_IMAGES.periFries,
    detail: 'Golden crispy fries loaded with warm melted cheese sauce and herbs',
    verificationStatus: 'confirmed-photo',
    quick: {
      category: 'Loaded Sides',
      pricing: '₹ Price Pending',
      photos: 'Authentic Store Photo',
      timing: 'From 5:30 PM',
    },
    tags: ['Real Photo', 'Confirmed Dish'],
  },
  {
    id: 'butter-garlic-chicken',
    name: 'Butter Garlic Chicken',
    category: 'Bowls & Chicken',
    priceLabel: '₹ Price on Counter Menu',
    image: BRAND_IMAGES.butterGarlicChicken,
    detail: 'Chicken tossed in butter garlic sauce, finished with fresh spring onions',
    verificationStatus: 'confirmed-photo',
    quick: {
      category: 'Chicken Bowl',
      pricing: '₹ Price Pending',
      photos: 'Authentic Store Photo',
      timing: 'From 5:30 PM',
    },
    tags: ['Real Photo', 'Confirmed Dish'],
  },
  {
    id: 'chicken-hummus-nachos',
    name: "Chicken Hummus N' Nachos",
    category: 'Bowls & Chicken',
    priceLabel: '₹ Price on Counter Menu',
    image: BRAND_IMAGES.chickenHummusNachos,
    detail: 'Grilled chicken and hummus served with crispy nachos',
    verificationStatus: 'confirmed-photo',
    quick: {
      category: 'Chicken Bowl',
      pricing: '₹ Price Pending',
      photos: 'Authentic Store Photo',
      timing: 'From 5:30 PM',
    },
    tags: ['Real Photo', 'Confirmed Dish'],
  },
  {
    id: 'fried-chicken-spread',
    name: 'Fried Chicken & Wings Platter',
    category: 'Bowls & Chicken',
    priceLabel: '₹ Price on Counter Menu',
    image: BRAND_IMAGES.crispyBurger,
    detail: 'Crispy drumsticks, glazed wings, popcorn bites, fries & dips from @burgerhood.unr',
    verificationStatus: 'photo-pending-label',
    quick: {
      category: 'Fried Chicken & Bites',
      pricing: '₹ Price Pending',
      photos: 'Authentic Store Photo',
      timing: 'From 5:30 PM',
    },
    tags: ['Real Photo', 'Confirm Items & ₹'],
  },
];

export const NEIGHBORHOOD_STOPS: NeighborhoodStop[] = [
  {
    id: 'gol-maidan',
    label: 'GOL MAIDAN',
    note: 'Opposite Madhuban Hotel, Ulhasnagar No. 1. Serving evening cravings from 5:30 PM.',
    image: BRAND_IMAGES.heroBurger,
    alt: 'Burger Hood grilled burger with hot cheese sauce pour',
    containerClass:
      'absolute right-[5vw] space-y-[1.5vw] z-200 top-[50vw] items-end flex flex-col',
    noteClass:
      'text-red rotate-7 text-right uppercase text-stroke-small text40 font-modak leading-[.9]! country-label',
  },
  {
    id: 'sidhi-vinayak',
    label: 'SIDHI VINAYAK',
    note: 'Kalyani Resi Complex, Plot No. 619 · Butter Garlic Chicken & hot bowls.',
    image: BRAND_IMAGES.butterGarlicChicken,
    alt: 'Butter Garlic Chicken bowl served at Burger Hood Ulhasnagar',
    containerClass:
      'absolute left-[35vw] space-y-[1.5vw] z-200 top-[64vw] items-start flex flex-col',
    noteClass:
      'text-red -rotate-7 text-left uppercase text-stroke-small text40 font-modak leading-[.9]! country-label',
  },
  {
    id: 'madhuban-opp',
    label: 'MADHUBAN OPP.',
    note: 'Istanbul Drift burgers and quick takeaway across from Madhuban Hotel.',
    image: BRAND_IMAGES.burgerWithHands,
    alt: 'Istanbul Drift burger held fresh over Burger Hood paper',
    containerClass:
      'absolute right-[20vw] space-y-[1.5vw] z-200 top-[80vw] items-end flex flex-col',
    noteClass:
      'text-red rotate-12 text-right uppercase text-stroke-small text40 font-modak leading-[.9]! country-label',
  },
  {
    id: 'camp-no-1',
    label: 'CAMP NO. 1',
    note: 'Cheesy Fries topped with warm cheese sauce and herbs for Gol Maidan hangouts.',
    image: BRAND_IMAGES.periFries,
    alt: 'Cheesy Fries served in kraft tray at Burger Hood',
    containerClass:
      'absolute left-[15vw] space-y-[1.5vw] z-200 top-[105vw] items-start flex flex-col',
    noteClass:
      'text-red -rotate-12 text-left uppercase text-stroke-small text40 font-modak leading-[.9]! country-label',
  },
  {
    id: 'evening-hours',
    label: '5:30 PM ONWARD',
    note: "Chicken Hummus N' Nachos & fried chicken spreads packed fresh every evening.",
    image: BRAND_IMAGES.chickenHummusNachos,
    alt: "Chicken Hummus N' Nachos bowl at Burger Hood Ulhasnagar",
    containerClass:
      'absolute right-[14vw] space-y-[1.5vw] z-200 top-[130vw] items-end flex flex-col',
    noteClass:
      'text-red rotate-6 text-right uppercase text-stroke-small text40 font-modak leading-[.9]! country-label',
  },
];

export const SPICE_LAYERS = [
  {
    title: 'Istanbul Drift & Cheese-Pour',
    subtitle: 'Signature burgers',
    description:
      'Saucy glazed patties, melted cheese slices, toasted brioche buns, and house cheese pour served hot on Burger Hood paper.',
  },
  {
    title: 'Butter Garlic & Hummus Bowls',
    subtitle: 'Freshly tossed chicken',
    description:
      "Butter Garlic Chicken tossed with spring onions and Chicken Hummus N' Nachos prepared fresh per order.",
  },
  {
    title: 'Cheesy Fries & Crisp Wings',
    subtitle: 'Loaded sides & bites',
    description:
      'Herb-seasoned Cheesy Fries, crispy drumsticks, and glazed wings paired with house dips from our evening fryer.',
  },
  {
    title: 'Evening Counter Service',
    subtitle: 'Opens 5:30 PM onwards',
    description:
      'Located at Kalyani Resi Complex, Opposite Madhuban Hotel, serving Gol Maidan regulars from dusk.',
  },
  {
    title: 'Counter Menu Price Sync',
    subtitle: 'Ready for exact INR list',
    description:
      'All real food visuals are live; upload your printed orange menu board photo to display every burger and exact ₹ price.',
  },
];
