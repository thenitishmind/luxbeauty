export interface Review {
    id: string;
    user: string;
    rating: number;
    comment: string;
    date: string;
    avatar: string;
}

export interface Product {
    id: string;
    name: string;
    brand: string;
    category: "perfume" | "lipstick" | "cream";
    price: number;
    originalPrice: number;
    rating: number;
    reviewCount: number;
    image: string;
    images: string[];
    description: string;
    features: string[];
    reviews: Review[];
    inStock: boolean;
    badge?: string;
    shade?: string;
    size?: string;
    buyLink?: string;
}

export interface Brand {
    id: string;
    name: string;
    logo: string;
    description: string;
    tagline: string;
    color: string;
    website: string;
}

export const brands: Brand[] = [
    {
        id: "lakme",
        name: "Lakmé",
        logo: "https://images.unsplash.com/photo-1631214540553-ff044a3ff1ea?w=100&h=100&fit=crop",
        description: "India's iconic beauty brand offering a range of premium cosmetics.",
        tagline: "Source of Radiant Beauty",
        color: "#E91E63",
        website: "https://www.lakmeindia.com",
    },
    {
        id: "maybelline",
        name: "Maybelline",
        logo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&h=100&fit=crop",
        description: "Maybe she's born with it. Maybe it's Maybelline.",
        tagline: "Maybe It's Maybelline",
        color: "#FF5722",
        website: "https://www.maybelline.co.in",
    },
    {
        id: "loreal",
        name: "L'Oréal",
        logo: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=100&h=100&fit=crop",
        description: "Because you're worth it. Premium beauty for everyone.",
        tagline: "Because You're Worth It",
        color: "#9C27B0",
        website: "https://www.lorealparis.co.in",
    },
    {
        id: "mac",
        name: "MAC",
        logo: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=100&h=100&fit=crop",
        description: "Professional quality cosmetics for all ages and races.",
        tagline: "All Ages, All Races, All Genders",
        color: "#000000",
        website: "https://www.maccosmetics.in",
    },
    {
        id: "huda-beauty",
        name: "Huda Beauty",
        logo: "https://images.unsplash.com/photo-1583241800698-e8ab01830261?w=100&h=100&fit=crop",
        description: "Innovative beauty products that celebrate self-expression.",
        tagline: "Empowering Beauty",
        color: "#E040FB",
        website: "https://hudabeauty.com",
    },
    {
        id: "mamaearth",
        name: "Mamaearth",
        logo: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=100&h=100&fit=crop",
        description: "Toxin-free, natural skincare and beauty products.",
        tagline: "Goodness Inside",
        color: "#4CAF50",
        website: "https://www.mamaearth.in",
    },
    {
        id: "plum",
        name: "Plum",
        logo: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=100&h=100&fit=crop",
        description: "100% vegan beauty and skincare products.",
        tagline: "Be Good. Feel Good.",
        color: "#7B1FA2",
        website: "https://plumgoodness.com",
    },
    {
        id: "nivea",
        name: "Nivea",
        logo: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=100&h=100&fit=crop",
        description: "Skin care and beauty products that inspire confidence.",
        tagline: "Care That's Felt",
        color: "#1565C0",
        website: "https://www.nivea.in",
    },
];

const generateReviews = (count: number): Review[] => {
    const names = [
        "Priya Sharma", "Ananya Patel", "Riya Gupta", "Sneha Reddy",
        "Kavya Nair", "Meera Singh", "Divya Joshi", "Aisha Khan",
        "Tanvi Desai", "Neha Kapoor", "Zara Ahmed", "Ishita Verma",
    ];
    const comments = [
        "Absolutely love this product! The quality is exceptional and it exceeded my expectations.",
        "Amazing results! Been using it for weeks and can see visible improvement.",
        "Perfect for my skin type. The texture is smooth and it absorbs quickly.",
        "Great value for the price. Would definitely recommend to anyone.",
        "This has become my go-to product. The fragrance is divine!",
        "Finally found something that works! My skin has never felt better.",
        "Premium quality product. The packaging is beautiful too.",
        "Love the natural ingredients. Makes my skin feel so healthy.",
        "Best purchase I've made this year. Totally worth every penny!",
        "Incredible staying power and gorgeous finish. A must-have!",
    ];

    return Array.from({ length: count }, (_, i) => ({
        id: `review-${i + 1}`,
        user: names[i % names.length],
        rating: Math.floor(Math.random() * 2) + 4,
        comment: comments[i % comments.length],
        date: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, "0")}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")}`,
        avatar: `https://i.pravatar.cc/40?img=${i + 1}`,
    }));
};

// ========== RELIABLE PRODUCT IMAGES ==========

const perfumeImages = [
    "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1594035910387-fea081de045b?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&h=500&fit=crop",
];

const lipstickImages = [
    "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1631214540110-fc9b35fee4e7?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1583241800698-e8ab01830261?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=500&h=500&fit=crop",
];

const creamImages = [
    "https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&h=500&fit=crop",
];

const perfumeNames = [
    "Eternal Rose Eau de Parfum",
    "Midnight Bloom Fragrance",
    "Golden Essence Perfume",
    "Velvet Touch Eau de Toilette",
    "Orchid Dream Perfume",
    "Crystal Noir Eau de Parfum",
    "Blossom Delight Fragrance",
    "Royal Amber Perfume",
];

const lipstickNames = [
    "Matte Revolution Lipstick",
    "Velvet Luxe Lip Color",
    "Satin Shine Lipstick",
    "Creamy Matte Lip Crayon",
    "Long-Wear Lip Lacquer",
    "Hydra Color Lipstick",
    "Powder Kiss Lip Color",
    "Liquid Matte Lip Stain",
];

const creamNames = [
    "Radiance Boost Day Cream",
    "Youth Restore Night Cream",
    "Vitamin C Glow Cream",
    "Hydra Intensive Moisturizer",
    "Anti-Aging Revival Cream",
    "Brightening Complex Cream",
    "Deep Nourish Face Cream",
    "Ultra Light Gel Cream",
];

const shades = [
    "Ruby Red", "Nude Pink", "Berry Bliss", "Coral Crush",
    "Mauve Magic", "Plum Perfect", "Rose Petal", "Cherry Kiss",
];

export const products: Product[] = [];

brands.forEach((brand, brandIdx) => {
    // Perfumes
    products.push({
        id: `${brand.id}-perfume-1`,
        name: perfumeNames[brandIdx],
        brand: brand.name,
        category: "perfume",
        price: 1299 + brandIdx * 200,
        originalPrice: 1999 + brandIdx * 200,
        rating: 4.2 + (brandIdx % 4) * 0.2,
        reviewCount: 120 + brandIdx * 30,
        image: perfumeImages[brandIdx % perfumeImages.length],
        images: perfumeImages.slice(0, 4),
        description: `Experience the enchanting fragrance of ${perfumeNames[brandIdx]} by ${brand.name}. A luxurious blend of top notes that captivates the senses, with a lasting impression that defines elegance. Perfect for any occasion, this signature scent embodies sophistication and grace.`,
        features: [
            "Long-lasting 12+ hour fragrance",
            "Premium glass bottle with elegant design",
            "Top notes of Bergamot & Rose",
            "Heart notes of Jasmine & Ylang-Ylang",
            "Base notes of Musk & Sandalwood",
            "100ml Eau de Parfum",
        ],
        reviews: generateReviews(5),
        inStock: true,
        badge: brandIdx % 3 === 0 ? "Bestseller" : brandIdx % 3 === 1 ? "New" : undefined,
        size: "100ml",
        buyLink: brand.website,
    });

    products.push({
        id: `${brand.id}-perfume-2`,
        name: `${brand.name} Signature Mist`,
        brand: brand.name,
        category: "perfume",
        price: 899 + brandIdx * 100,
        originalPrice: 1299 + brandIdx * 100,
        rating: 4.0 + (brandIdx % 5) * 0.2,
        reviewCount: 80 + brandIdx * 15,
        image: perfumeImages[(brandIdx + 1) % perfumeImages.length],
        images: perfumeImages.slice(0, 4),
        description: `Discover the signature essence of ${brand.name}. A fresh, floral fragrance that embodies modern femininity. Light yet captivating, this mist is perfect for everyday wear.`,
        features: [
            "Refreshing body mist",
            "Light floral notes",
            "Perfect for daily wear",
            "Non-irritating formula",
            "200ml spray bottle",
        ],
        reviews: generateReviews(4),
        inStock: true,
        size: "200ml",
        buyLink: brand.website,
    });

    // Lipsticks
    products.push({
        id: `${brand.id}-lipstick-1`,
        name: lipstickNames[brandIdx],
        brand: brand.name,
        category: "lipstick",
        price: 599 + brandIdx * 100,
        originalPrice: 899 + brandIdx * 100,
        rating: 4.3 + (brandIdx % 3) * 0.2,
        reviewCount: 200 + brandIdx * 40,
        image: lipstickImages[brandIdx % lipstickImages.length],
        images: lipstickImages.slice(0, 4),
        description: `Unleash your inner beauty with ${lipstickNames[brandIdx]} by ${brand.name}. This ultra-pigmented formula glides on smoothly, providing rich color payoff that lasts all day. Enriched with moisturizing ingredients for comfortable wear.`,
        features: [
            "High-pigment formula",
            "8-hour long wear",
            "Moisturizing with Vitamin E",
            "Cruelty-free",
            "Available in 12 stunning shades",
            "Smooth, non-drying finish",
        ],
        reviews: generateReviews(6),
        inStock: true,
        badge: brandIdx % 2 === 0 ? "Trending" : undefined,
        shade: shades[brandIdx],
        buyLink: brand.website,
    });

    products.push({
        id: `${brand.id}-lipstick-2`,
        name: `${brand.name} Luxe Lip Gloss`,
        brand: brand.name,
        category: "lipstick",
        price: 449 + brandIdx * 80,
        originalPrice: 699 + brandIdx * 80,
        rating: 4.1 + (brandIdx % 4) * 0.15,
        reviewCount: 150 + brandIdx * 20,
        image: lipstickImages[(brandIdx + 2) % lipstickImages.length],
        images: lipstickImages.slice(0, 4),
        description: `Add a touch of luxury to your lips with ${brand.name} Luxe Lip Gloss. This lightweight, non-sticky formula provides a gorgeous shine with subtle color. Perfect for creating a fresh, dewy look.`,
        features: [
            "Non-sticky formula",
            "Hydrating with Hyaluronic Acid",
            "Mirror-like shine",
            "Suitable for all skin tones",
            "5ml tube",
        ],
        reviews: generateReviews(4),
        inStock: brandIdx !== 5,
        shade: shades[(brandIdx + 3) % shades.length],
        buyLink: brand.website,
    });

    // Creams
    products.push({
        id: `${brand.id}-cream-1`,
        name: creamNames[brandIdx],
        brand: brand.name,
        category: "cream",
        price: 799 + brandIdx * 150,
        originalPrice: 1199 + brandIdx * 150,
        rating: 4.4 + (brandIdx % 3) * 0.15,
        reviewCount: 180 + brandIdx * 35,
        image: creamImages[brandIdx % creamImages.length],
        images: creamImages.slice(0, 4),
        description: `Transform your skincare routine with ${creamNames[brandIdx]} by ${brand.name}. This advanced formula penetrates deep into the skin, providing intense hydration and nourishment. See visible results in just 2 weeks.`,
        features: [
            "Dermatologically tested",
            "Suitable for all skin types",
            "Contains SPF 30 protection",
            "Enriched with Hyaluronic Acid",
            "Non-comedogenic formula",
            "50ml jar",
        ],
        reviews: generateReviews(5),
        inStock: true,
        badge: brandIdx % 3 === 2 ? "Editor's Pick" : undefined,
        size: "50ml",
        buyLink: brand.website,
    });

    products.push({
        id: `${brand.id}-cream-2`,
        name: `${brand.name} Night Repair Serum`,
        brand: brand.name,
        category: "cream",
        price: 999 + brandIdx * 120,
        originalPrice: 1599 + brandIdx * 120,
        rating: 4.5 + (brandIdx % 3) * 0.1,
        reviewCount: 220 + brandIdx * 25,
        image: creamImages[(brandIdx + 2) % creamImages.length],
        images: creamImages.slice(0, 4),
        description: `Wake up to beautiful, rejuvenated skin with ${brand.name} Night Repair Serum. This potent formula works while you sleep, targeting fine lines, dark spots, and uneven skin tone. Experience the power of overnight repair.`,
        features: [
            "Advanced night repair technology",
            "Retinol & Peptide complex",
            "Targets fine lines & wrinkles",
            "Brightens dark spots",
            "30ml dropper bottle",
        ],
        reviews: generateReviews(6),
        inStock: true,
        size: "30ml",
        buyLink: brand.website,
    });
});

export const getProductById = (id: string): Product | undefined =>
    products.find((p) => p.id === id);

export const getProductsByBrand = (brand: string): Product[] =>
    products.filter((p) => p.brand === brand);

export const getProductsByCategory = (category: string): Product[] =>
    products.filter((p) => p.category === category);

export const getFeaturedProducts = (): Product[] =>
    products.filter((p) => p.badge).slice(0, 8);

export const getNewArrivals = (): Product[] =>
    products.filter((p) => p.badge === "New" || p.badge === "Trending").slice(0, 8);

export const getBestsellers = (): Product[] =>
    products.filter((p) => p.rating >= 4.5).slice(0, 8);

export const getBrandById = (id: string): Brand | undefined =>
    brands.find((b) => b.id === id);

export const getBrandByName = (name: string): Brand | undefined =>
    brands.find((b) => b.name === name);
