"use client";

export default function Home() {
  return (
    <div className="font-sans bg-gradient-to-br from-pink-100 via-yellow-100 to-green-100 text-gray-900">
      {/* Navbar */}
      <header className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white p-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Sheeza Bites</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-yellow-200">Home</a>
          <a href="#" className="hover:text-yellow-200">Menu</a>
          <a href="#" className="hover:text-yellow-200">About</a>
          <a href="#" className="hover:text-yellow-200">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="h-[70vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-6">
        <h2 className="text-5xl font-extrabold mb-4">Taste the Rainbow of Flavors 🌈</h2>
        <p className="max-w-2xl text-lg mb-6">
          Sheeza Bites brings you colorful, delicious, and freshly cooked meals that brighten your day.
        </p>
        <button className="bg-yellow-300 text-black px-8 py-3 rounded-full hover:bg-yellow-400">
          Explore Menu
        </button>
      </section>

      {/* Menu Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100 text-center">
        <h3 className="text-4xl font-bold mb-12 text-purple-700">Our Bestsellers</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-6 bg-gradient-to-br from-yellow-200 to-pink-200 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🍔 Rainbow Burger</h4>
            <p>Fresh veggies, juicy patty, and colorful sauces for a magical bite.</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-green-200 to-cyan-200 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🍕 Cheesy Burst Pizza</h4>
            <p>Loaded with mozzarella, topped with rainbow bell peppers.</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-pink-200 to-orange-200 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🥤 Fruity Mocktail</h4>
            <p>A refreshing drink with a splash of multi-colored fruits.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-gradient-to-r from-green-100 via-blue-100 to-purple-100 text-center">
        <h3 className="text-4xl font-bold mb-6 text-pink-700">Why Choose Us?</h3>
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto text-left">
          <div className="p-6 bg-gradient-to-r from-yellow-200 to-red-200 shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">🚚 Super Fast Delivery</h4>
            <p>Your meal arrives in no time, fresh and hot.</p>
          </div>
          <div className="p-6 bg-gradient-to-r from-blue-200 to-cyan-200 shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">⭐ Premium Quality</h4>
            <p>Handpicked ingredients cooked with love.</p>
          </div>
          <div className="p-6 bg-gradient-to-r from-purple-200 to-pink-200 shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">🍴 Wide Variety</h4>
            <p>Over 100 dishes from all around the world.</p>
          </div>
          <div className="p-6 bg-gradient-to-r from-green-200 to-yellow-200 shadow rounded-lg">
            <h4 className="text-2xl font-semibold mb-2">💰 Affordable Prices</h4>
            <p>Luxury taste without breaking your wallet.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-pink-100 via-yellow-100 to-green-100 text-center">
        <h3 className="text-4xl font-bold mb-6 text-indigo-700">About Us</h3>
        <p className="max-w-3xl mx-auto text-lg">
          <b>Sheeza Bites</b> is all about spreading happiness through food.  
          Started by <b>Sheeza Fatima</b>, our mission is to serve tasty meals with love, joy, and a splash of colors 🌈.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white text-center py-6">
        <p>© 2025 Sheeza Bites | Made with ❤️ & Colors</p>
      </footer>
    </div>
  );
}
