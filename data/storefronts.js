// Each concept is a separate deployed frontend with its own repository.
export const storefronts = [
  { slug: "fashion-apparel", brand: "Morrow", niche: "Fashion & apparel", line: "Considered pieces for every version of your day.", categories: ["Outerwear", "Dresses", "Knitwear"], productSlug: "the-city-trench", accent: "#ba664b", liveUrl: "https://ecommerce-fashion-apparel.vercel.app/" },
  { slug: "beauty-personal-care", brand: "Mira", niche: "Beauty & personal care", line: "Thoughtful essentials for skin, body, and the space between.", categories: ["Cleansers", "Serums", "Fragrance"], productSlug: "soft-start-gel-cleanser", accent: "#b36a7b", liveUrl: "https://ecommerce-beauty-personal-care.vercel.app/" },
  { slug: "electronics", brand: "Circuit", niche: "Electronics", line: "Beautifully useful devices, selected for real life.", categories: ["Audio", "Computing", "Smart Home"], productSlug: "studio-wireless-headphones", accent: "#2769a7", liveUrl: "https://ecommerce-electronics-rouge.vercel.app/" },
  { slug: "home-furniture", brand: "Hearth & Form", niche: "Home & furniture", line: "Furniture and objects that make every corner feel like home.", categories: ["Seating", "Lighting", "Textiles"], productSlug: "arc-lounge-chair", accent: "#7b8b6a", liveUrl: "https://ecommerce-home-furniture.vercel.app/" },
  { slug: "grocery-food", brand: "Goodday", niche: "Grocery & food", line: "Fresh picks and pantry favourites for your everyday table.", categories: ["Fresh Produce", "Pantry", "Bakery"], productSlug: "seasonal-produce-box", accent: "#ef7a3c", liveUrl: "https://ecommerce-grocery-food.vercel.app/" },
  { slug: "health-wellness", brand: "Vital Days", niche: "Health & wellness", line: "Daily essentials for a more balanced routine.", categories: ["Supplements", "Movement", "Sleep"], productSlug: "daily-multi-capsules", accent: "#819e88", liveUrl: "https://ecommerce-health-wellness-salman-ramzans-projects.vercel.app/" },
  { slug: "pet-products", brand: "Tails Club", niche: "Pet products", line: "Good things for your favourite little personalities.", categories: ["For Dogs", "For Cats", "Toys"], productSlug: "everyday-walk-set", accent: "#e88756", liveUrl: "https://ecommerce-pet-products-salman-ramzans-projects.vercel.app/" },
  { slug: "sports-outdoor", brand: "Pacefield", niche: "Sports & outdoors", line: "Equipment that keeps up, wherever you go.", categories: ["Running", "Training", "Camping"], productSlug: "distance-running-shoe", accent: "#d2f04b", liveUrl: "https://ecommerce-sports-outdoor-salman-ramzans-projects.vercel.app/" },
  { slug: "automotive-parts", brand: "Torque", niche: "Automotive parts", line: "Parts, care, and essentials for every drive.", categories: ["Car Care", "Tools", "Lighting"], productSlug: "ceramic-wash-kit", accent: "#e35f43", liveUrl: "https://ecommerce-automotive-parts-salman-ramzans-projects.vercel.app/" },
  { slug: "jewelry-accessories", brand: "Aurel", niche: "Jewelry & accessories", line: "Modern keepsakes for moments big and small.", categories: ["Rings", "Necklaces", "Earrings"], productSlug: "sculpted-band", accent: "#b59766", liveUrl: "https://ecommerce-jewelry-accessories-salman-ramzans-projects.vercel.app/" },
  { slug: "baby-kids", brand: "Little Days", niche: "Baby & kids", line: "Thoughtful essentials for the early years.", categories: ["Clothing", "Nursery", "Play"], productSlug: "everyday-cotton-set", accent: "#df9b7b", liveUrl: "https://ecommerce-baby-kids-salman-ramzans-projects.vercel.app/" },
  { slug: "digital-products", brand: "Modulo", niche: "Digital products", line: "Templates, tools, and learning for ambitious ideas.", categories: ["Templates", "Courses", "Software"], productSlug: "portfolio-starter-kit", accent: "#7564d8", liveUrl: "https://ecommerce-digital-products-salman-ramzans-projects.vercel.app/" },
].map((storefront) => ({
  ...storefront,
  githubUrl: `https://github.com/SalmanRamzan/ecommerce-${storefront.slug}`,
}));

export const storefrontProjects = storefronts.map((storefront) => ({
  slug: `ecommerce-${storefront.slug}`,
  name: `${storefront.brand} · ${storefront.niche}`,
  brand: storefront.brand,
  niche: storefront.niche,
  categories: storefront.categories,
  productUrl: `${storefront.liveUrl}product/${storefront.productSlug}`,
  tagline: storefront.line,
  category: "Storefront Demo",
  collection: "ecommerce",
  status: "Live",
  year: "2026",
  role: "Designer & Developer",
  accent: storefront.accent,
  featured: false,
  liveUrl: storefront.liveUrl,
  githubUrl: storefront.githubUrl,
  overview: {
    problem: `A ${storefront.niche.toLowerCase()} storefront needs a visual identity and browsing flow that fit its products. ${storefront.brand} is a frontend concept that explores that experience with sample content and a responsive layout.`,
    audience: `A design and implementation reference for ${storefront.niche.toLowerCase()} brands. The catalog includes ${storefront.categories.join(", ")}, and more.`,
  },
  tech: ["Next.js App Router", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Lucide", "Local mock data"],
  features: [
    { title: "Niche-specific storefront", description: `${storefront.brand} has its own branding, product imagery, sample catalog, and category structure.` },
    { title: "Product discovery", description: "A shop with search, sorting, and filters leads into category and product detail pages." },
    { title: "Shopping prototype", description: "A browser-local cart and wishlist demonstrate the shopping flow without processing orders or payments." },
    { title: "Supporting pages", description: "About, contact, account preview, and legal pages complete the customer-facing prototype." },
  ],
  architecture: {
    title: "Frontend commerce prototype",
    description: "A standalone Next.js app uses local product data and reusable UI components to connect the landing page, catalog, product details, and checkout preview.",
    points: ["App Router pages for the customer journey", "Static catalog and sample media", "Responsive components built with Tailwind CSS v4 and shadcn/ui", "Browser-local cart and wishlist state"],
  },
  challenges: [
    { title: "A clear identity for the niche", description: `The layout, palette, and content are tailored to ${storefront.niche.toLowerCase()} while keeping the shopping flow familiar.` },
    { title: "Honest demo behavior", description: "Account, contact, and checkout screens explain their preview behavior. The app has no live commerce backend." },
  ],
  screenshots: [
    { src: `/project-shots/storefronts/${storefront.slug}.webp`, title: `${storefront.brand} landing page`, description: `The live ${storefront.niche.toLowerCase()} storefront concept.` },
    { src: `/project-shots/storefronts/${storefront.slug}-shop.webp`, title: `${storefront.brand} shop`, description: "Search, sorting, filters, and the sample catalog." },
    { src: `/project-shots/storefronts/${storefront.slug}-product.webp`, title: `${storefront.brand} product page`, description: "A sample product detail with a browser-local add-to-bag flow." },
  ],
}));
