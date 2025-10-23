import './globals.css'

export const metadata = {
  title: 'Recipe Finder - Vegetarian-Friendly Recipes',
  description: 'Find and save your favorite vegetarian-friendly recipes using TheMealDB API',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              🍽️ Recipe Finder
            </h1>
            <p className="text-gray-600">
              Discover amazing vegetarian-friendly recipes from around the world
            </p>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
