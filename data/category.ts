export type Category = {
  id: string
  name: string
  label: string
  icon: string
  color: string
  subcategories: SubCategory[]
}

export type SubCategory = {
  id: string
  label: string
}
export const categories: Category[] = [
  {
    id: "crypto-web3",
    name: "crypto-web3",
    label: "Crypto & Web3",
    icon: "mdi:ethereum",
    color: "#6366f1",
    subcategories: [
      { id: "bitcoin", label: "Bitcoin" },
      { id: "ethereum", label: "Ethereum" },
      { id: "altcoin", label: "Altcoin" },
      { id: "defi", label: "DeFi" },
      { id: "nft", label: "NFT" },
      { id: "gamefi", label: "GameFi" },
      { id: "wallet", label: "Wallet" },
      { id: "exchange", label: "Crypto Exchange" },
      { id: "launchpad", label: "Launchpad" },
      { id: "dao", label: "DAO" },
      { id: "staking", label: "Staking" },
      { id: "layer2", label: "Layer 2" },
      { id: "memecoin", label: "Memecoin" },
      { id: "web3-gaming", label: "Web3 Gaming" },
      { id: "blockchain", label: "Blockchain Infrastructure" },
    ],
  },
  {
    id: "health-fitness",
    name: "health-fitness",
    label: "Health & Fitness",
    icon: "material-symbols:fitness-center-rounded",
    color: "#16a34a",
    subcategories: [
      { id: "gym", label: "Gym" },
      { id: "personal-trainer", label: "Personal Trainer" },
      { id: "sportswear", label: "Sportswear" },
      { id: "supplements", label: "Supplements" },
      { id: "protein", label: "Protein" },
      { id: "nutrition", label: "Nutrition" },
      { id: "healthy-food", label: "Healthy Food" },
      { id: "fitness-app", label: "Fitness App" },
      { id: "yoga", label: "Yoga" },
      { id: "running", label: "Running" },
      { id: "cycling", label: "Cycling" },
      { id: "crossfit", label: "CrossFit" },
    ],
  },

  {
    id: "beauty",
    name: "beauty",
    label: "Beauty",
    icon: "material-symbols:spa-outline",
    color: "#ec4899",
    subcategories: [
      { id: "skincare", label: "Skincare" },
      { id: "makeup", label: "Makeup" },
      { id: "hair-care", label: "Hair Care" },
      { id: "body-care", label: "Body Care" },
      { id: "perfume", label: "Perfume" },
      { id: "cosmetics", label: "Cosmetics" },
      { id: "beauty-clinic", label: "Beauty Clinic" },
      { id: "nail-care", label: "Nail Care" },
    ],
  },

  {
    id: "fashion",
    name: "fashion",
    label: "Fashion",
    icon: "material-symbols:checkroom-outline",
    color: "#7c3aed",
    subcategories: [
      { id: "men-fashion", label: "Men Fashion" },
      { id: "women-fashion", label: "Women Fashion" },
      { id: "luxury-fashion", label: "Luxury Fashion" },
      { id: "shoes", label: "Shoes" },
      { id: "sneakers", label: "Sneakers" },
      { id: "bags", label: "Bags" },
      { id: "jewelry", label: "Jewelry" },
      { id: "accessories", label: "Accessories" },
    ],
  },

  {
    id: "food-beverage",
    name: "food-beverage",
    label: "Food & Beverage",
    icon: "material-symbols:restaurant",
    color: "#f97316",
    subcategories: [
      { id: "restaurant", label: "Restaurant" },
      { id: "cafe", label: "Cafe" },
      { id: "coffee", label: "Coffee" },
      { id: "tea", label: "Tea" },
      { id: "fast-food", label: "Fast Food" },
      { id: "healthy-food", label: "Healthy Food" },
      { id: "dessert", label: "Dessert" },
      { id: "snack", label: "Snack" },
      { id: "beverage", label: "Beverage" },
    ],
  },

  {
    id: "technology",
    name: "technology",
    label: "Technology",
    icon: "material-symbols:laptop-chromebook-outline",
    color: "#2563eb",
    subcategories: [
      { id: "smartphone", label: "Smartphone" },
      { id: "laptop", label: "Laptop" },
      { id: "pc", label: "PC" },
      { id: "tablet", label: "Tablet" },
      { id: "software", label: "Software" },
      { id: "saas", label: "SaaS" },
      { id: "cloud", label: "Cloud" },
      { id: "ai", label: "Artificial Intelligence" },
      { id: "developer-tools", label: "Developer Tools" },
      { id: "cyber-security", label: "Cyber Security" },
      { id: "hosting", label: "Web Hosting" },
    ],
  },

  {
    id: "gaming",
    name: "gaming",
    label: "Gaming",
    icon: "material-symbols:sports-esports-outline",
    color: "#06b6d4",
    subcategories: [
      { id: "pc-gaming", label: "PC Gaming" },
      { id: "mobile-gaming", label: "Mobile Gaming" },
      { id: "console", label: "Console" },
      { id: "gaming-chair", label: "Gaming Chair" },
      { id: "gaming-gear", label: "Gaming Gear" },
      { id: "streaming", label: "Streaming" },
      { id: "esports", label: "Esports" },
    ],
  },

  {
    id: "finance",
    name: "finance",
    label: "Finance",
    icon: "material-symbols:account-balance-outline",
    color: "#059669",
    subcategories: [
      { id: "bank", label: "Bank" },
      { id: "insurance", label: "Insurance" },
      { id: "investment", label: "Investment" },
      { id: "stock", label: "Stock Market" },
      { id: "mutual-fund", label: "Mutual Fund" },
      { id: "digital-wallet", label: "Digital Wallet" },
      { id: "fintech", label: "FinTech" },
      { id: "loan", label: "Loan" },
    ],
  },

  {
    id: "automotive",
    name: "automotive",
    label: "Automotive",
    icon: "material-symbols:directions-car-outline",
    color: "#475569",
    subcategories: [
      { id: "car", label: "Car" },
      { id: "motorcycle", label: "Motorcycle" },
      { id: "electric-vehicle", label: "Electric Vehicle" },
      { id: "car-care", label: "Car Care" },
      { id: "accessories", label: "Accessories" },
      { id: "spare-parts", label: "Spare Parts" },
      { id: "tires", label: "Tires" },
    ],
  },

  {
    id: "travel",
    name: "travel",
    label: "Travel",
    icon: "material-symbols:travel",
    color: "#0891b2",
    subcategories: [
      { id: "hotel", label: "Hotel" },
      { id: "resort", label: "Resort" },
      { id: "airline", label: "Airline" },
      { id: "travel-agency", label: "Travel Agency" },
      { id: "backpacking", label: "Backpacking" },
      { id: "camping", label: "Camping" },
      { id: "cruise", label: "Cruise" },
    ],
  },

  {
    id: "education",
    name: "education",
    label: "Education",
    icon: "material-symbols:school-outline",
    color: "#0284c7",
    subcategories: [
      { id: "online-course", label: "Online Course" },
      { id: "university", label: "University" },
      { id: "books", label: "Books" },
      { id: "language-learning", label: "Language Learning" },
      { id: "coding-bootcamp", label: "Coding Bootcamp" },
      { id: "kids-education", label: "Kids Education" },
    ],
  },

  {
    id: "property",
    name: "property",
    label: "Property",
    icon: "material-symbols:apartment",
    color: "#b45309",
    subcategories: [
      { id: "real-estate", label: "Real Estate" },
      { id: "housing", label: "Housing" },
      { id: "apartment", label: "Apartment" },
      { id: "interior-design", label: "Interior Design" },
      { id: "furniture", label: "Furniture" },
      { id: "home-decor", label: "Home Decor" },
    ],
  },

  {
    id: "business",
    name: "business",
    label: "Business & B2B",
    icon: "material-symbols:business-center-outline",
    color: "#334155",
    subcategories: [
      { id: "erp", label: "ERP" },
      { id: "crm", label: "CRM" },
      { id: "hr-software", label: "HR Software" },
      { id: "accounting", label: "Accounting" },
      { id: "marketing", label: "Marketing" },
      { id: "consulting", label: "Consulting" },
      { id: "manufacturing", label: "Manufacturing" },
      { id: "logistics", label: "Logistics" },
    ],
  },

  {
    id: "entertainment",
    name: "entertainment",
    label: "Entertainment",
    icon: "material-symbols:movie-outline",
    color: "#dc2626",
    subcategories: [
      { id: "movie", label: "Movie" },
      { id: "music", label: "Music" },
      { id: "podcast", label: "Podcast" },
      { id: "streaming", label: "Streaming" },
      { id: "concert", label: "Concert" },
      { id: "event", label: "Event" },
      { id: "celebrity", label: "Celebrity" },
    ],
  },
];