function EmptyState({ message, suggestion, buttonText, onAction, icon = "📦" }) {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-6 opacity-50">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-500 dark:text-gray-400 mb-4">No items found</h3>
      <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">{message || 'There are no items to display at the moment.'}</p>
      {suggestion && (
        <p className="text-gray-500 dark:text-gray-400 mb-6">{suggestion}</p>
      )}
      {buttonText && onAction && (
        <button onClick={onAction} className="btn-primary">
          {buttonText}
        </button>
      )}
    </div>
  )
}

export default EmptyState


