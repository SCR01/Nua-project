import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center py-16">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-8xl font-bold text-gray-300 dark:text-gray-600 mb-6">404</div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Page Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">
          Go Back Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound


