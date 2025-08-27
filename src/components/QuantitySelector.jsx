export default function QuantitySelector({ quantity, onQuantityChange, min = 1, max = 10 }) {
  const handleDecrease = () => {
    if (quantity > min) onQuantityChange(quantity - 1)
  }

  const handleIncrease = () => {
    if (quantity < max) onQuantityChange(quantity + 1)
  }

  return (
    <div className="flex items-center gap-1.5"> {/* Reduced gap */}
      <button
        onClick={handleDecrease}
        className="flex items-center justify-center w-8 h-8 text-base font-bold text-gray-700 transition bg-gray-200 rounded-full dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 dark:text-gray-200"
      >
        −
      </button>

      <span className="w-8 text-lg font-semibold text-center text-gray-900 dark:text-gray-100">
        {quantity}
      </span>

      <button
        onClick={handleIncrease}
        className="flex items-center justify-center w-8 h-8 text-base font-bold text-gray-700 transition bg-gray-200 rounded-full dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 dark:text-gray-200"
      >
        +
      </button>
    </div>
  )
}
