import { useEffect, useState } from 'react'

const slides = [
	'https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?q=80&w=1600&auto=format&fit=crop',
	'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop',
	'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop',
]

function BannerCarousel() {
	const [index, setIndex] = useState(0)
	useEffect(() => {
		const id = setInterval(() => setIndex(i => (i + 1) % slides.length), 4000)
		return () => clearInterval(id)
	}, [])
	return (
		<div className="relative rounded-lg overflow-hidden">
			<img className="w-full h-40 sm:h-56 object-cover" src={slides[index]} alt="banner" />
			<div className="absolute bottom-2 left-0 right-0 flex justify-center gap-2">
				{slides.map((_, i) => (
					<button key={i} onClick={() => setIndex(i)} className={`h-2 w-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/50'}`} aria-label={`slide ${i+1}`} />
				))}
			</div>
		</div>
	)
}

export default BannerCarousel

