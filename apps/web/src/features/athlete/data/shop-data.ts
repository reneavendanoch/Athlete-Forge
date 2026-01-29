export interface Affiliate {
    id: string;
    brand: string;
    code: string;
    discount: string;
    logo: string; // Color placeholder
    url: string;
    isActive?: boolean;
    expirationDate?: string;
}

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    salePrice?: number;
    image: string; // Placeholder color
    tags: ('best-seller' | 'sale' | 'top-ten' | 'new')[];
    rating: number;
    isActive?: boolean;
    stock: number;
    purchaseUrl?: string;
}

export const AFFILIATES: Affiliate[] = [
    { id: '1', brand: 'Nike', code: 'SARAH20', discount: '20% OFF', logo: 'bg-slate-900', url: '#', isActive: true, expirationDate: '2025-12-31' },
    { id: '2', brand: 'GymShark', code: 'PRO-SJ', discount: '15% OFF', logo: 'bg-blue-600', url: '#', isActive: true, expirationDate: '2025-06-30' },
    { id: '3', brand: 'Whoop', code: 'SARAH-FREE', discount: '1 Mo Free', logo: 'bg-red-600', url: '#', isActive: true },
    { id: '4', brand: '1st Phorm', code: 'JENKINS', discount: 'Free Ship', logo: 'bg-purple-600', url: '#', isActive: true, expirationDate: '2025-03-15' },
    { id: '5', brand: 'Lululemon', code: 'SARAH-LULU', discount: '10% OFF', logo: 'bg-red-500', url: '#', isActive: false },
    // Adding duplicates/more to ensure full list if needed, but starting with original 5
];

export const PRODUCTS: Product[] = [
    { id: '1', name: 'Elite Pro Volleyball Knee Pads', category: 'Gear', price: 45, tags: ['best-seller', 'top-ten'], rating: 4.9, image: '/products/knee-pads.png', isActive: true, stock: 154, purchaseUrl: 'https://www.dickssportinggoods.com/f/volleyball-knee-pads' },
    { id: '2', name: 'Performance Compression Leggings', category: 'Apparel', price: 85, salePrice: 65, tags: ['sale'], rating: 4.7, image: '/products/leggings.png', isActive: true, stock: 42 },
    { id: '3', name: 'Recovery Whey Protein - Chocolate', category: 'Nutrition', price: 55, tags: ['best-seller'], rating: 4.8, image: '/products/whey.png', isActive: true, stock: 200 },
    { id: '4', name: 'Tactical Weighted Vest 20lb', category: 'Training', price: 120, salePrice: 99, tags: ['sale', 'top-ten'], rating: 4.6, image: '/products/vest.png', isActive: true, stock: 15 },
    { id: '5', name: 'Official Team Jersey 2025', category: 'Apparel', price: 90, tags: ['new'], rating: 5.0, image: '/products/jersey.png', isActive: true, stock: 88 },
    { id: '6', name: 'Hydro-Grip Water Bottle', category: 'Accessories', price: 25, tags: ['top-ten'], rating: 4.5, image: '/products/bottle.png', isActive: false, stock: 0 },
    { id: '7', name: 'Pro-Control Volleyball (Match)', category: 'Gear', price: 60, tags: ['best-seller'], rating: 4.9, image: '/products/volleyball.png', isActive: true, stock: 300 },
    { id: '8', name: 'Agility Ladder System', category: 'Training', price: 35, salePrice: 28, tags: ['sale'], rating: 4.4, image: '/products/ladder.png', isActive: true, stock: 55 },
    { id: '9', name: 'Matchday Backpack 40L', category: 'Accessories', price: 110, tags: ['top-ten'], rating: 4.8, image: '/products/backpack.png', isActive: true, stock: 24 },
    { id: '10', name: 'Athletic Finger Tape (6-Pack)', category: 'Accessories', price: 15, tags: ['best-seller'], rating: 4.7, image: '/products/tape.png', isActive: true, stock: 500 },
];
