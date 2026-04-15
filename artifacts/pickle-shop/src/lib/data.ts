/**
 * -----------------------------------------------------------------------------
 * PREMIUM PICKLE SHOP - EDITABLE STORE DATA
 * -----------------------------------------------------------------------------
 * 
 * Welcome! This file contains the products and pricing for the store.
 * You can easily modify the text, prices, and available products here without
 * having to dig into complex React code.
 * 
 * How to edit:
 * 1. PRICING: Change `PRICE_PER_10G` to adjust the base cost across all items.
 * 2. PRODUCTS: Add, remove, or modify items in the `PRODUCTS` array.
 *    - id: A unique string identifier (no spaces)
 *    - name: The display name of the pickle
 *    - description: A short, appealing description
 *    - image: The path to the image file
 *    - category: Can be used for filtering (e.g., 'Spicy', 'Tangy', 'Classic')
 * 
 * Note: The store allows users to select quantities in 10g increments, 
 * up to a maximum of 1000g (1kg).
 */

// -----------------------------------------------------------------------------
// PRICING CONFIGURATION
// -----------------------------------------------------------------------------
// This is the base price. Currently set to $11.00 per 10 grams.
// If a user selects 100g, the cost will automatically calculate to 10 * $11.00 = $110.00
export const PRICE_PER_10G = 11.00;

// Maximum amount a user can purchase of a single item at once (in grams)
export const MAX_GRAMS = 1000;

// Minimum amount (and the increment step) a user can purchase
export const MIN_GRAMS = 10;
export const GRAM_STEP = 10;

// -----------------------------------------------------------------------------
// PRODUCT CATALOG
// -----------------------------------------------------------------------------
export type Product = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "chilli",
    name: "Aged Chilli",
    description: "Fiery, intense, and deeply aromatic. Hand-selected red chillies sun-dried and aged in cold-pressed mustard oil with a proprietary blend of dark spices.",
    image: "/chilli.png",
    category: "Spicy",
  },
  {
    id: "mango",
    name: "Heritage Mango",
    description: "The classic, perfected. Raw green mangoes cut by hand, tossed in turmeric, fenugreek, and fennel, delivering a perfect balance of tart and savory.",
    image: "/mango.png",
    category: "Classic",
  },
  {
    id: "lemon",
    name: "Preserved Lemon",
    description: "Bright, zesty, and matured to perfection. Paper-thin lemon wedges preserved in their own juices with carom seeds and Himalayan pink salt.",
    image: "/lemon.png",
    category: "Tangy",
  },
  {
    id: "carrot",
    name: "Winter Carrot",
    description: "Sweet winter carrots julienned and lightly pickled to retain their crunch, infused with crushed mustard seeds and a hint of warm ginger.",
    image: "/carrot.png",
    category: "Crunchy",
  },
  {
    id: "cauliflower",
    name: "Spiced Cauliflower",
    description: "Tender florets marinated in a vibrant yellow blend of turmeric and roasted coriander. A delicate, earthy flavor profile with a satisfying bite.",
    image: "/cauliflower.png",
    category: "Earthy",
  },
  {
    id: "radish",
    name: "White Radish",
    description: "Crisp daikon radish slices steeped in a sharp, pungent mustard base. A refreshing and palate-cleansing addition to any rich meal.",
    image: "/radish.png",
    category: "Crunchy",
  }
];

// Helper function to calculate price
export function calculatePrice(grams: number): number {
  return (grams / 10) * PRICE_PER_10G;
}

// Helper to format currency
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
}
