import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'
import Link from 'next/link'
import { Mail, Github, Linkedin, PenLine, FileText, ArrowUpRight } from 'lucide-react'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rajmohan14k@gmail.com',
    href: 'mailto:rajmohan14k@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/rajmohan14',
    href: 'https://linkedin.com/in/rajmohan14',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/rajmohan-14',
    href: 'https://github.com/rajmohan-14',
  },
  {
    icon: PenLine,
    label: 'Medium',
    value: 'medium.com/@rajmohan14k',
    href: 'https://medium.com/@rajmohan14k',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-bg-secondary/50" />

      <div className="section-container relative z-10">
        <SectionHeader
          label="Contact"
          title="Let's connect"
          description="Have an interesting opportunity or project in mind? I'd love to hear from you."
        />

        <div className="max-w-2xl">
          {/* Contact Links */}
          <div className="space-y-4 mb-10">
            {contactLinks.map((link, idx) => (
              <AnimatedSection key={link.label} delay={idx * 80}>
                <Link
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="glass-card p-5 flex items-center gap-4 group hover-lift"
                >
                  <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 group-hover:bg-accent/15 transition-colors">
                    <link.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-text-muted font-mono uppercase tracking-wider mb-0.5">
                      {link.label}
                    </div>
                    <div className="text-text-primary group-hover:text-accent-light transition-colors truncate">
                      {link.value}
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </AnimatedSection>
            ))}
          </div>

          {/* Resume Download */}
          <AnimatedSection delay={300}>
            <Link
              href="/Raj-Mohan-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-lg font-medium
                         bg-accent text-bg-primary hover:bg-accent-light transition-all duration-200
                         shadow-lg shadow-accent/20 hover:shadow-accent/30"
            >
              <FileText className="w-5 h-5" />
              Download Resume
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
