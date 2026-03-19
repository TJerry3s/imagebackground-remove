export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center text-sm text-gray-600">
          <p>© 2026 Image Background Remover. Built with Next.js and AI.</p>
          <p className="mt-2">
            Powered by{' '}
            <a href="https://www.remove.bg" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
              remove.bg
            </a>
            {' '}and{' '}
            <a href="https://clipdrop.co" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
              Clipdrop
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
