import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/mockProducts'

function useQuery() {
	const { search } = useLocation()
	return useMemo(() => new URLSearchParams(search), [search])
}

function Search() {
	const q = useQuery().get('q')?.toLowerCase() ?? ''
	const results = mockProducts.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
	return (
		<div>
			<h1 className="text-xl font-semibold mb-3">Search results for "{q}"</h1>
			{results.length === 0 ? (
				<p className="text-gray-600">No results found.</p>
			) : (
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
					{results.map(p => (<ProductCard key={p.id} product={p} />))}
				</div>
			)}
		</div>
	)
}

export default Search

