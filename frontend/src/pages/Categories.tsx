import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/mockProducts'

function Categories() {
	const [params] = useSearchParams()
	const selected = (params.get('c') ?? '').toLowerCase()
	const products = selected
		? mockProducts.filter(p => p.category.toLowerCase() === selected)
		: []

	return (
		<div>
			<h1 className="text-2xl font-semibold mb-2">Categories</h1>
			{!selected && (
				<p className="text-gray-600 mb-4">Choose a category from the bar above.</p>
			)}
			{selected && (
				<div className="mb-4 text-gray-700">
					Showing results for <span className="font-semibold">{selected}</span>
				</div>
			)}
			{selected && products.length === 0 && (
				<p className="text-gray-600">No products in this category yet.</p>
			)}
			{products.length > 0 && (
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
					{products.map(p => (
						<ProductCard key={p.id} product={p} />
					))}
				</div>
			)}
		</div>
	)
}

export default Categories
