import burgerHoodLogo from '../assets/images/real/burger-hood-logo.png';
import cheesePourBurger from '../assets/images/real/cheese_pour_burger.jpg';
import istanbulDriftHands from '../assets/images/real/istanbul_drift_hands.jpg';
import friedChickenSpread from '../assets/images/real/fried_chicken_spread.jpg';
import cheesyFriesClean from '../assets/images/real/cheesy_fries_clean.jpg';
import butterGarlicChickenBowl from '../assets/images/real/butter_garlic_chicken_bowl.jpg';
import chickenHummusNachosClean from '../assets/images/real/chicken_hummus_nachos_clean.jpg';

/**
 * Official Burger Hood logo extracted from the uploaded brand asset.
 */
export const BRAND_LOGO_ASSET: string | null = burgerHoodLogo;

/**
 * Authentic Burger Hood product photographs cropped and optimized from uploaded store assets.
 */
export const BRAND_IMAGES = {
  heroBurger: cheesePourBurger,
  cheesyBanner: cheesePourBurger,
  burgerWithHands: istanbulDriftHands,
  crispyBurger: friedChickenSpread,
  periFries: cheesyFriesClean,
  ctaStack: istanbulDriftHands,
  butterGarlicChicken: butterGarlicChickenBowl,
  chickenHummusNachos: chickenHummusNachosClean,
} as const;
