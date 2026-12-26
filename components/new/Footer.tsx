export default function Footer() {
  return (
    <footer className="border-t border-border-primary py-8">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-text-muted text-sm">
            <span className="font-mono text-accent">{'<'}</span>
            <span className="text-text-secondary mx-1">Raj Mohan</span>
            <span className="font-mono text-accent">{'/>'}</span>
            <span className="ml-2">&copy; {new Date().getFullYear()}</span>
          </div>

          <div className="text-text-muted text-sm">
            Built with Next.js &amp; Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  )
}
