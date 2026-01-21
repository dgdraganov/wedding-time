import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Generic Gradient Background */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-rose-400 via-purple-400 to-indigo-500">
        {/* Subtle overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="mb-8">
            <span className="text-6xl">💍</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            [Your Names]
          </h1>

          <p className="text-2xl md:text-3xl text-white mb-8 drop-shadow-lg">
            We're Getting Married!
          </p>

          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-8 max-w-2xl mx-auto mb-12">
            <div className="space-y-4 text-lg">
              <div>
                <span className="text-gray-700 font-medium">Date:</span>
                <span className="ml-2 text-gray-900">[Your Wedding Date]</span>
              </div>
              <div>
                <span className="text-gray-700 font-medium">Time:</span>
                <span className="ml-2 text-gray-900">[Your Wedding Time]</span>
              </div>
              <div>
                <span className="text-gray-700 font-medium">Venue:</span>
                <span className="ml-2 text-gray-900">[Your Venue Name]</span>
              </div>
              <div>
                <span className="text-gray-700 font-medium">Address:</span>
                <span className="ml-2 text-gray-900">[Venue Address]</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/gallery"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View Gallery
            </Link>
            <Link
              href="/admin"
              className="bg-gray-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-700 transition-colors"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </div>

        {/* Information Section */}
        <div className="bg-white/90 backdrop-blur-sm py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Wedding Details
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Dress Code
              </h3>
              <p className="text-gray-600">
                [Your dress code - e.g., "Formal Attire" or "Cocktail Attire"]
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Reception
              </h3>
              <p className="text-gray-600">
                [Reception details - e.g., "Dinner and dancing to follow the ceremony"]
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Accommodations
              </h3>
              <p className="text-gray-600">
                [Hotel recommendations or accommodation info]
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Registry
              </h3>
              <p className="text-gray-600">
                [Registry information or "Your presence is our present"]
              </p>
            </div>
          </div>
        </div>
      </div>

        {/* Footer */}
        <footer className="bg-white/90 backdrop-blur-sm py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
            <p>We can't wait to celebrate with you!</p>
            <p className="mt-2 text-sm">
              Questions? Contact us at [your-email@example.com]
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
