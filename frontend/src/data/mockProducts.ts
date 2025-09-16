export type MockProduct = {
	id: number
	title: string
	price: number
	imageUrl: string
	category: string
}

// Fixed Unsplash photo IDs for stable, relevant real photos
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`

// Switch to targeted queries to increase relevance for each product type
const q = (...terms: string[]) => `https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?q=80&w=1600&auto=format&fit=crop` // fallback

export const mockProducts: MockProduct[] = [
	{ id: 1, title: 'Wireless Headphones Pro', price: 3499, imageUrl: photo('photo-1518449071311-88f7db05fd1d'), category: 'electronics' },
	{ id: 2, title: 'Gaming Laptop 15" RTX', price: 104999, imageUrl: photo('photo-1517336714731-489689fd1ca8'), category: 'electronics' },
	{ id: 3, title: 'Smartphone XL 5G', price: 24999, imageUrl: photo('photo-1511707171634-5f897ff02aa9'), category: 'mobiles' },
	{ id: 4, title: 'Men\'s Running Shoes', price: 2499, imageUrl: photo('photo-1528701800489-20be3c2a43a0'), category: 'fashion' },
	{ id: 5, title: 'DSLR Camera 24MP', price: 44999, imageUrl: photo('photo-1519183071298-a2962be96f83'), category: 'electronics' },
	{ id: 6, title: 'Coffee Maker', price: 3999, imageUrl: 'https://source.unsplash.com/800x600/?coffee%20maker,espresso%20machine,product,studio', category: 'appliances' },
	{ id: 7, title: 'Office Chair Ergonomic', price: 8999, imageUrl: photo('photo-1519710164239-da123dc03ef4'), category: 'home' },
	{ id: 8, title: 'LED TV 55" 4K', price: 49999, imageUrl: 'https://source.unsplash.com/800x600/?4k%20tv,television,product,studio', category: 'electronics' },
	{ id: 9, title: 'Women\'s Handbag', price: 2499, imageUrl: 'https://source.unsplash.com/800x600/?women%20handbag,purse,product,studio', category: 'fashion' },
	{ id: 10, title: 'Protein Powder 1kg', price: 1799, imageUrl: photo('photo-1585238342028-4bbc86a3b1b6'), category: 'sports' },
	{ id: 11, title: 'Kids Toy Set', price: 999, imageUrl: photo('photo-1519681393784-d120267933ba'), category: 'beauty' },
	{ id: 12, title: 'Grocery Essentials Pack', price: 1199, imageUrl: photo('photo-1542831371-d531d36971e6'), category: 'grocery' },
]
