import { useParams } from 'react-router-dom'

function Product() {
	const { id } = useParams()
	return (
		<div>
			<h1 className="text-2xl font-semibold mb-2">Product #{id}</h1>
			<p className="text-gray-600">Product details will appear here.</p>
		</div>
	)
}

export default Product

