export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              className="w-8 h-8 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <h1 className="text-xl font-bold text-gray-900">
              Image Background Remover
            </h1>
          </div>
          <nav className="flex gap-4">
            <a href="https://www.remove.bg/api" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
              API
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
