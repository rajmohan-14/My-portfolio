import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-6">
      <div className="text-center">
        <div className="font-mono text-7xl md:text-9xl font-bold gradient-text mb-4">
          404
        </div>
        <h1 className="text-xl md:text-2xl font-semibold text-text-primary mb-3">
          Page not found
        </h1>
        <p className="text-text-muted mb-8 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium
                     bg-accent text-bg-primary hover:bg-accent-light transition-all duration-200"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}
