import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {
	const navigate = useNavigate()
	const [query, setQuery] = useState('')
	const [menuOpen, setMenuOpen] = useState(false)

	function onSearch(e: FormEvent) {
		e.preventDefault()
		const trimmed = query.trim()
		if (trimmed.length > 0) {
			setMenuOpen(false)
			navigate(`/search?q=${encodeURIComponent(trimmed)}`)
		}
	}

	return (
		<header className="border-b bg-white">
			<div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center gap-2 sm:gap-4">
				{/* Logo */}
				<Link to="/" className="order-1 text-xl sm:text-2xl font-bold text-blue-600 whitespace-nowrap">AKfinity</Link>

				{/* Nav links (right aligned on larger screens) */}
				<nav className="order-3 sm:order-3 w-full sm:w-auto flex items-center gap-4 text-sm sm:ml-auto justify-start sm:justify-end">
					<Link to="/categories" className="hover:text-blue-600 transition-colors">Categories</Link>
					<Link to="/cart" className="hover:text-blue-600 transition-colors">Cart</Link>
					<Link to="/login" className="hover:text-blue-600 transition-colors">Login</Link>
				</nav>

				{/* Search bar */}
				<form onSubmit={onSearch} className="order-2 sm:order-2 flex-1 basis-full sm:basis-auto min-w-[240px]">
					<div className="flex w-full">
						<input
							type="text"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder="Search for products, brands and more"
							className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
						/>
						<button type="submit" className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700">Search</button>
					</div>
				</form>

				{/* Mobile menu button (kept) */}
				<button className="order-4 sm:hidden ml-auto px-3 py-2 border rounded-md" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
					☰
				</button>
			</div>

			{/* Mobile dropdown (kept) */}
			<div className={`sm:hidden border-t ${menuOpen ? 'block' : 'hidden'}`}>
				<form onSubmit={onSearch} className="px-3 py-2 flex gap-2">
					<input
						type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search for products"
						className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
					/>
					<button type="submit" className="bg-blue-600 text-white px-4 rounded-md hover:bg-blue-700">Go</button>
				</form>
				<nav className="px-3 pb-3 flex flex-col gap-2 text-sm">
					<Link onClick={() => setMenuOpen(false)} to="/categories" className="py-2 border-b hover:text-blue-600">Categories</Link>
					<Link onClick={() => setMenuOpen(false)} to="/cart" className="py-2 border-b hover:text-blue-600">Cart</Link>
					<Link onClick={() => setMenuOpen(false)} to="/login" className="py-2 hover:text-blue-600">Login</Link>
				</nav>
			</div>
		</header>
	)
}

export default Header
