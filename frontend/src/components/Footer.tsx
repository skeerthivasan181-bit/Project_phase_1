function Footer() {
	return (
		<footer className="border-t bg-white mt-8">
			<div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
				<div>
					<div className="font-semibold mb-2">About</div>
					<ul className="space-y-1 text-gray-600">
						<li>Contact Us</li>
						<li>About Us</li>
						<li>Careers</li>
					</ul>
				</div>
				<div>
					<div className="font-semibold mb-2">Help</div>
					<ul className="space-y-1 text-gray-600">
						<li>Payments</li>
						<li>Shipping</li>
						<li>Cancellation & Return</li>
					</ul>
				</div>
				<div>
					<div className="font-semibold mb-2">Policy</div>
					<ul className="space-y-1 text-gray-600">
						<li>Return Policy</li>
						<li>Security</li>
						<li>Privacy</li>
					</ul>
				</div>
				<div>
					<div className="font-semibold mb-2">Social</div>
					<ul className="space-y-1 text-gray-600">
						<li>Facebook</li>
						<li>Twitter</li>
						<li>YouTube</li>
					</ul>
				</div>
			</div>
			<div className="text-center text-xs text-gray-500 py-4">© {new Date().getFullYear()} AKfinity</div>
		</footer>
	)
}

export default Footer

