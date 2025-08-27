function ErrorState({ message, onRetry }) {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-6 text-red-500">⚠️</div>
      <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-4">Something went wrong</h3>
      <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">{message || 'An error occurred while loading the data.'}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary">
          Try Again
        </button>
      )}
    </div>
  )
}

export default ErrorState


