import { Link } from 'react-router-dom'

const categories = [
	{ key: 'mobiles', label: 'Mobiles' },
	{ key: 'electronics', label: 'Electronics' },
	{ key: 'fashion', label: 'Fashion' },
	{ key: 'home', label: 'Home & Furniture' },
	{ key: 'appliances', label: 'Appliances' },
	{ key: 'beauty', label: 'Beauty & Toys' },
	{ key: 'sports', label: 'Sports' },
	{ key: 'grocery', label: 'Grocery' },
]

function CategoryBar() {
	return (
		<div className="sticky top-[56px] sm:top-[64px] z-10 bg-white border-b">
			<div className="max-w-7xl mx-auto px-3 sm:px-4">
				<div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2 text-sm">
					{categories.map(c => (
						<Link key={c.key} to={`/categories?c=${c.key}`} className="whitespace-nowrap hover:text-blue-600">
							{c.label}
						</Link>
					))}
				</div>
			</div>
		</div>
	)
}

export default CategoryBar

