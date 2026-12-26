import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'
import { Trophy, Award, ExternalLink } from 'lucide-react'
import Link from 'next/link'

const achievements = [
  {
    icon: Trophy,
    title: '2x State-Level Hackathon Winner',
    description: 'CodeCarnage 2025 and Axiom 2025 — 24-hour hackathons with 300+ teams each',
    type: 'achievement' as const,
  },
]

const certifications = [
  {
    icon: Award,
    title: 'AWS Cloud Technical Essentials',
    issuer: 'Amazon Web Services (Coursera)',
    date: 'Apr 2026',
    url: 'https://coursera.org/verify/6MRYJECK3Q2Z',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeader
          label="Achievements"
          title="Achievements & Certifications"
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {/* Achievements */}
          {achievements.map((item, idx) => (
            <AnimatedSection key={item.title} delay={idx * 100}>
              <div className="glass-card p-6 hover-lift group h-full">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 shrink-0">
                    <item.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent-light transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}

          {/* Certifications */}
          {certifications.map((cert, idx) => (
            <AnimatedSection key={cert.title} delay={(achievements.length + idx) * 100}>
              <div className="glass-card p-6 hover-lift group h-full">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 shrink-0">
                    <cert.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-1 group-hover:text-accent-light transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-text-muted mb-1">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-text-muted mb-3">
                      {cert.date}
                    </p>
                    {cert.url && (
                      <Link
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-light transition-colors"
                      >
                        Verify
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
