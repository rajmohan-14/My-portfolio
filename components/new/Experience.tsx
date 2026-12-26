import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'
import { Calendar, MapPin } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-bg-secondary/50" />

      <div className="section-container relative z-10">
        <SectionHeader
          label="Experience"
          title="Professional experience"
        />

        <AnimatedSection delay={100}>
          <div className="glass-card p-6 md:p-8 max-w-3xl hover-lift">
            {/* Company header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-1">
                  MythoQuantum Explorers Pvt. Ltd.
                </h3>
                <p className="text-sm text-accent font-medium mb-2">
                  Research Analyst Intern
                </p>
                <p className="text-xs text-text-muted">
                  Enterprise AI &amp; Deep-Tech
                </p>
              </div>
              <div className="flex flex-col gap-1.5 text-sm text-text-muted shrink-0">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5" />
                  Nov 2024 &ndash; Jan 2025
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  Remote
                </div>
              </div>
            </div>

            {/* Contributions */}
            <ul className="space-y-3">
              <li className="flex gap-3 text-text-secondary leading-relaxed">
                <span className="text-accent mt-1 shrink-0">&#8226;</span>
                Conducted technical research on technologies, frameworks, and tools
                across 5+ enterprise AI projects, documenting findings and comparisons
                in concise technical reports for the team.
              </li>
              <li className="flex gap-3 text-text-secondary leading-relaxed">
                <span className="text-accent mt-1 shrink-0">&#8226;</span>
                Queried and analysed project data using SQL and Python to identify
                patterns for project planning, and shared findings with cross-functional
                teammates in an Agile workflow.
              </li>
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
