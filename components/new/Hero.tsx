'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown, Github, Linkedin, FileText, ExternalLink, PenLine } from 'lucide-react'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section
      id="home"
      className="relative z-0 min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Accent orbs */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-emerald-accent/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10 pt-24 pb-20">
        <div className="grid lg:grid-cols-[1fr,auto] gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="max-w-2xl">
            {/* Status badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-8
                         transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-accent" />
              </span>
              <span className="text-sm text-text-secondary">
                Open to internship &amp; full-time opportunities
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary leading-[1.1] mb-6
                         transition-all duration-700 delay-100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Building scalable systems.{' '}
              <span className="gradient-text">Engineering intelligent solutions.</span>
            </h1>

            {/* Description */}
            <p
              className={`text-lg md:text-xl text-text-secondary leading-relaxed mb-8 max-w-xl
                         transition-all duration-700 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              I&apos;m Raj Mohan, a backend-focused Python developer passionate about building
              scalable applications, high-performance APIs, and AI-powered systems using
              Django and FastAPI.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-wrap gap-4 mb-10
                         transition-all duration-700 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium
                           bg-accent text-bg-primary hover:bg-accent-light transition-all duration-200
                           shadow-lg shadow-accent/20 hover:shadow-accent/30"
              >
                View My Projects
                <ExternalLink className="w-4 h-4" />
              </Link>
              <Link
                href="/Raj-Mohan-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium
                           border border-border text-text-primary hover:bg-bg-elevated transition-all duration-200"
              >
                <FileText className="w-4 h-4" />
                Download Resume
              </Link>
            </div>

            {/* Social Links */}
            <div
              className={`flex items-center gap-4
                         transition-all duration-700 delay-[400ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <span className="text-sm text-text-muted">Find me on</span>
              <div className="h-px w-8 bg-border" />
              <div className="flex gap-3">
                <Link
                  href="https://github.com/rajmohan-14"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-border-subtle text-text-secondary
                             hover:text-text-primary hover:border-accent/40 hover:bg-accent/5
                             transition-all duration-200"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </Link>
                <Link
                  href="https://linkedin.com/in/rajmohan14"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-border-subtle text-text-secondary
                             hover:text-text-primary hover:border-accent/40 hover:bg-accent/5
                             transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </Link>
                <Link
                  href="https://medium.com/@rajmohan14k"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-border-subtle text-text-secondary
                             hover:text-text-primary hover:border-accent/40 hover:bg-accent/5
                             transition-all duration-200"
                  aria-label="Medium"
                >
                  <PenLine className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div
            className={`hidden lg:flex justify-center transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-accent-gradient rounded-full opacity-20 blur-2xl" />
              <div className="relative w-64 h-64 xl:w-72 xl:h-72 rounded-full overflow-hidden border-2 border-border-subtle">
                <Image
                  src="/profilePic.png"
                  alt="Raj Mohan"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 delay-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Link
          href="#about"
          className="flex flex-col items-center gap-2 text-text-muted hover:text-text-secondary transition-colors"
        >
          <span className="text-xs font-mono tracking-wider uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </Link>
      </div>
    </section>
  )
}
