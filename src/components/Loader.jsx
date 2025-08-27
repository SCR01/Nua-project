function Loader() {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      <p className="ml-4 text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  )
}

export default Loader


