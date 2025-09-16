import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/mockProducts'
import BannerCarousel from '../components/BannerCarousel'

function Home() {
	return (
		<div className="space-y-5 sm:space-y-6">
			<section>
				<BannerCarousel />
			</section>
			<section>
				<h2 className="text-lg sm:text-xl font-semibold mb-3">Trending Products</h2>
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
					{mockProducts.map(p => (
						<ProductCard key={p.id} product={p} />
					))}
				</div>
			</section>
			<section>
				<h2 className="text-lg sm:text-xl font-semibold mb-3">Best of Electronics</h2>
				<div className="overflow-x-auto no-scrollbar">
					<div className="flex gap-3 sm:gap-4 min-w-max pr-1">
						{mockProducts.filter(p => p.category === 'electronics').concat(mockProducts).map(p => (
							<div key={`el-${p.id}`} className="w-40 sm:w-48 flex-shrink-0">
								<ProductCard product={p} />
							</div>
						))}
					</div>
				</div>
			</section>
		</div>
	)
}

export default Home
