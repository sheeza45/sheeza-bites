"use client";

export default function Home() {
  return (
    <div className="font-sans bg-orange-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-orange-600 text-white p-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Sheeza Bites</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-yellow-300">Home</a>
          <a href="#" className="hover:text-yellow-300">Menu</a>
          <a href="#" className="hover:text-yellow-300">About</a>
          <a href="#" className="hover:text-yellow-300">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="h-[70vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-orange-600 to-red-500 text-white px-6">
        <h2 className="text-5xl font-extrabold mb-4">Delicious Food, Anytime 🍕</h2>
        <p className="max-w-2xl text-lg mb-6">
          Welcome to Sheeza Bites – the ultimate destination for mouth-watering meals delivered fast.
        </p>
        <button className="bg-yellow-400 text-black px-8 py-3 rounded-full hover:bg-yellow-300">
          Order Now
        </button>
      </section>

      {/* Menu Section */}
      <section className="py-20 px-6 bg-white text-center">
        <h3 className="text-4xl font-bold mb-12 text-orange-700">Our Bestsellers</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-6 bg-orange-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🍔 Classic Burger</h4>
            <p>Juicy beef patty with fresh veggies and special sauce.</p>
          </div>
          <div className="p-6 bg-orange-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🍕 Margherita Pizza</h4>
            <p>Cheesy, fresh, and loaded with Italian flavors.</p>
          </div>
          <div className="p-6 bg-orange-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🥗 Healthy Salad</h4>
            <p>A mix of greens, avocado, and tangy dressing.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-4xl font-bold mb-6 text-orange-700">Why Sheeza Bites?</h3>
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto text-left">
          <div className="p-6 bg-white shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">🚚 Fast Delivery</h4>
            <p>Your food reaches you hot and fresh within minutes.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">⭐ Quality Food</h4>
            <p>Made with premium ingredients and hygienic cooking methods.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">🍴 Variety</h4>
            <p>From local favorites to international cuisines, we have it all.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">💰 Affordable</h4>
            <p>Great taste doesn’t have to be expensive. Enjoy budget-friendly meals.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-white text-center">
        <h3 className="text-4xl font-bold mb-6 text-orange-700">About Us</h3>
        <p className="max-w-3xl mx-auto text-lg">
          Founded by <b>Sheeza Fatima</b>, Sheeza Bites started with the vision of making
          quality food easily accessible to everyone. Today, we proudly serve thousands of happy customers daily.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-orange-800 text-white text-center py-6">
        <p>© 2025 Sheeza Bites | All Rights Reserved</p>
      </footer>
    </div>
  );
}
