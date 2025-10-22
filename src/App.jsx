function App() {
  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">My Tailwind Website</h1>
        <nav className="space-x-4">
          <a href="#" className="text-gray-700 hover:text-blue-600">Home</a>
          <a href="#" className="text-gray-700 hover:text-blue-600">About</a>
          <a href="#" className="text-gray-700 hover:text-blue-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-50 py-16 text-center flex-1">
        <h2 className="text-4xl font-extrabold text-blue-700">Welcome to My Website</h2>
        <p className="mt-4 text-lg text-gray-600">
          Build modern, responsive designs easily with Tailwind CSS.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🚀 Fast</h3>
          <p className="text-gray-600">Tailwind helps you build faster with utility classes.</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🚀 Fast</h3>
          <p className="text-gray-600">Tailwind Simplifies Your Daily Tasks.</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">📱 Responsive</h3>
          <p className="text-gray-600">Your site looks great on all devices automatically.</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🎨 Customizable</h3>
          <p className="text-gray-600">Easily adjust colors, spacing, and more with @theme.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4">
        <p>&copy; 2025 My Website. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
