export interface Listing {
  slug: string;
  name: string;
  location: string;
  type: 'off-plan' | 'buy' | 'rent' | 'airbnb';
  bedrooms: number[];
  priceFrom?: number;
  pricePerNight?: number;
  pricePerMonth?: number;
  description: string;
  amenities: string[];
  imageUrl: string;
  featured?: boolean;
}

export const listings: Listing[] = [
  {
    slug: "the-saruni",
    name: "The Saruni",
    location: "Westlands, Nairobi",
    type: "off-plan",
    bedrooms: [1, 2, 3],
    priceFrom: 25300000,
    description: "Premium residences where privacy, elegance and nature converge. Nearly half the number of residences as comparable buildings — prioritising your well-being.",
    amenities: ["Floor-to-ceiling windows", "Nairobi skyline views", "Private parking", "24hr security"],
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6199f7a096?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "golden-glow",
    name: "Golden Glow",
    location: "Nairobi",
    type: "off-plan",
    bedrooms: [1, 2, 3],
    priceFrom: 7000000,
    description: "Welcome to the Golden Era. Casual high-end living from KES 7M.",
    amenities: ["Modern finishes", "Backup generator", "Ample parking"],
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "riverside-residences",
    name: "Riverside Residences",
    location: "Riverside, Nairobi",
    type: "off-plan",
    bedrooms: [1, 2],
    priceFrom: 10000000,
    description: "Redefining urban living — where tranquility meets prime city access. One of Nairobi's most exclusive and green suburbs.",
    amenities: ["Green surroundings", "City access", "Modern architecture"],
    imageUrl: "https://images.unsplash.com/photo-1600607687940-c52ff7d4589b?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "aria-upperhill",
    name: "Aria",
    location: "Upperhill, Nairobi",
    type: "off-plan",
    bedrooms: [1, 2],
    priceFrom: 7900000,
    description: "From a trusted developer comes this new gem in Upperhill.",
    amenities: ["Prime location", "Modern design", "Investment grade"],
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "kilimani-furnished-3bed",
    name: "Furnished 3BR — Kilimani",
    location: "Kilimani, Nairobi",
    type: "airbnb",
    bedrooms: [3],
    pricePerNight: 9000,
    pricePerMonth: 180000,
    description: "Magnificent fully furnished three bedroom units in Kilimani.",
    amenities: ["Fully furnished", "Short-let available", "Prime location"],
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "kileleshwa-3bed-luxury",
    name: "Luxury 3BR — Kileleshwa",
    location: "Kileleshwa, Nairobi",
    type: "airbnb",
    bedrooms: [3],
    pricePerNight: 15000,
    pricePerMonth: 300000,
    description: "Fully furnished 3 bedroom in Kileleshwa.",
    amenities: ["Fully furnished", "Premium finishes", "Quiet neighbourhood"],
    imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
  },
];
