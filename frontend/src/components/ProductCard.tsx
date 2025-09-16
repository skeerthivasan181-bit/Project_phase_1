import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

type Product = {
	id: number
	title: string
	price: number
	imageUrl: string
	category?: string
}

function ProductCard({ product }: { product: Product }) {
	const { addItem } = useCart()
	const categoryFallbackMap: Record<string, string> = {
		electronics: '/images/camera.svg',
		mobiles: '/images/smartphone.svg',
		fashion: '/images/shoes.svg',
		appliances: '/images/coffee-maker.svg',
		home: '/images/chair.svg',
		sports: '/images/protein.svg',
		beauty: '/images/toys.svg',
		grocery: '/images/grocery.svg',
	}
	const fallback = categoryFallbackMap[product.category ?? ''] ?? '/images/headphones.svg'
	return (
		<div className="bg-white border rounded-md sm:rounded-lg overflow-hidden hover:shadow transition">
			<Link to={`/product/${product.id}`} className="block">
				<img
					src={product.imageUrl || fallback}
					onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallback }}
					alt={product.title}
					className="w-full h-32 sm:h-40 object-cover"
					loading="lazy"
					referrerPolicy="no-referrer"
				/>
				<div className="p-2 sm:p-3">
					<h3 className="font-medium line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem] text-sm sm:text-base">{product.title}</h3>
					<div className="mt-1 sm:mt-2 font-semibold text-green-700">₹{product.price.toLocaleString()}</div>
				</div>
			</Link>
			<div className="p-2 sm:p-3 pt-0">
				<button onClick={() => addItem({ id: product.id, title: product.title, price: product.price, imageUrl: product.imageUrl || fallback }, 1)} className="w-full bg-blue-600 text-white py-1.5 sm:py-2 rounded-md hover:bg-blue-700 text-sm sm:text-base">Add to Cart</button>
			</div>
		</div>
	)
}

export default ProductCard
