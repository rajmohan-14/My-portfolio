import type { Metadata } from 'next'
import './globals.css'
import ThemeProvider from '@/components/new/ThemeProvider'

export const metadata: Metadata = {
  title: 'Raj Mohan | Backend Developer & AI Engineer',
  description:
    'Backend-focused Python developer building scalable APIs, real-time systems, and AI-powered applications with Django, FastAPI, and modern infrastructure. Final-year ISE student at SJBIT, Bengaluru.',
  keywords: [
    'Raj Mohan',
    'Backend Developer',
    'Python Developer',
    'FastAPI',
    'Django',
    'AI Engineer',
    'Software Engineer',
    'Portfolio',
  ],
  authors: [{ name: 'Raj Mohan' }],
  openGraph: {
    title: 'Raj Mohan | Backend Developer & AI Engineer',
    description:
      'Backend-focused Python developer building scalable APIs, real-time systems, and AI-powered applications.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raj Mohan | Backend Developer & AI Engineer',
    description:
      'Backend-focused Python developer building scalable APIs, real-time systems, and AI-powered applications.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Inline script to prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
