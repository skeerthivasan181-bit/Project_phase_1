function Login() {
	return (
		<div className="max-w-sm mx-auto bg-white border rounded-lg p-6">
			<h1 className="text-xl font-semibold mb-4">Login</h1>
			<form className="space-y-3">
				<input className="w-full border px-3 py-2 rounded" placeholder="Email" />
				<input className="w-full border px-3 py-2 rounded" placeholder="Password" type="password" />
				<button className="w-full bg-blue-600 text-white py-2 rounded">Sign In</button>
			</form>
		</div>
	)
}

export default Login

