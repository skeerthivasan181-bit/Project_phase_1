import { useCart } from '../context/CartContext'

function Cart() {
	const { items, totalPrice, totalQty, removeItem, clear } = useCart()
	return (
		<div>
			<h1 className="text-2xl font-semibold mb-4">Your Cart</h1>
			{items.length === 0 ? (
				<p className="text-gray-600">Your cart is empty.</p>
			) : (
				<div className="grid gap-4">
					<ul className="divide-y border rounded-md bg-white">
						{items.map(i => (
							<li key={i.id} className="p-3 flex items-center gap-3">
								<img src={i.imageUrl} alt={i.title} className="w-16 h-16 object-cover rounded" />
								<div className="flex-1">
									<div className="font-medium">{i.title}</div>
									<div className="text-sm text-gray-600">Qty: {i.qty}</div>
								</div>
								<div className="font-semibold">₹{(i.price * i.qty).toLocaleString()}</div>
								<button onClick={() => removeItem(i.id)} className="ml-3 text-red-600 hover:underline text-sm">Remove</button>
							</li>
						))}
					</ul>
					<div className="flex items-center justify-between">
						<div className="text-gray-700">Items: <span className="font-semibold">{totalQty}</span></div>
						<div className="text-lg font-semibold">Total: ₹{totalPrice.toLocaleString()}</div>
					</div>
					<div className="flex gap-3">
						<button onClick={clear} className="border px-4 py-2 rounded hover:bg-gray-50">Clear Cart</button>
						<button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Proceed to Checkout</button>
					</div>
				</div>
			)}
		</div>
	)
}

export default Cart
