export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold text-black mb-6">Welcome to ShoeStore</h2>
      <p className="text-lg text-gray-700 mb-8">
        Discover the best shoes for every occasion. Comfort, style, and quality—all in one place.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl">
          <img
            src="img.jpeg"
            alt="Running Shoes"
            className="rounded-lg w-full h-60 object-cover"
          />
          <h3 className="text-xl font-semibold mt-4">Running Shoes</h3>
          <p className="text-gray-600">Perfect for your daily run and workouts.</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl">
          <img
            src="image.webp"
            alt="Casual Shoes"
            className="rounded-lg w-full h-60 object-cover"
          />
          <h3 className="text-xl font-semibold mt-4">Casual Shoes</h3>
          <p className="text-gray-600">Stylish shoes for everyday wear.</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow hover:shadow-xl">
          <img
            src="imag.jpeg"
            alt="Formal Shoes"
            className="rounded-lg w-full h-60 object-cover"
          />
          <h3 className="text-xl font-semibold mt-4">Formal Shoes</h3>
          <p className="text-gray-600">Elegant shoes for business and events.</p>
        </div>
      </div>
    </section>
  );
}
