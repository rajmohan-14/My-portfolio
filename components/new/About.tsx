import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'
import { MapPin, GraduationCap, Trophy, Code2 } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.E. in ISE, SJBIT',
    detail: 'CGPA: 8.18 · SGPA: 9.04',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bengaluru, India',
    detail: 'Open to remote',
  },
  {
    icon: Trophy,
    label: 'Hackathons',
    value: '2x State-Level Winner',
    detail: '300+ teams each',
  },
  {
    icon: Code2,
    label: 'Focus',
    value: 'Backend & AI/LLM',
    detail: 'Python · Django · FastAPI',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeader
          label="About"
          title="A bit about me"
        />

        <div className="grid lg:grid-cols-[1fr,auto] gap-12 lg:gap-16 items-start">
          {/* Bio */}
          <AnimatedSection delay={100}>
            <div className="space-y-5 text-text-secondary leading-relaxed text-[17px]">
              <p>
                I&apos;m a final-year Information Science and Engineering student at SJB Institute
                of Technology, Bengaluru, with a strong focus on backend development and AI/LLM
                systems. I work primarily with Python, Django, and FastAPI to build production-grade
                APIs, real-time systems, and event-driven architectures.
              </p>
              <p>
                My projects reflect what I care about in engineering: clean architecture,
                reliable distributed systems, and solving real problems. I&apos;ve built everything
                from a real-time exam proctoring platform with WebSocket-based monitoring to an
                event-driven backend with Kafka, Celery, and AI-powered semantic search using
                FAISS and LLMs.
              </p>
              <p>
                Beyond traditional backend work, I&apos;m deeply interested in AI engineering —
                building systems that integrate LLMs practically using tools like LangGraph,
                RAG pipelines, and vector databases to create agents that do useful work. I
                approach AI as another layer of the backend that needs the same rigor as any
                distributed system.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m usually competing in hackathons — with two
                state-level wins at CodeCarnage 2025 and Axiom 2025, competing against 300+
                teams each — or exploring how systems are designed at scale.
              </p>
            </div>
          </AnimatedSection>

          {/* Highlight Cards */}
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-2 gap-3 lg:w-[280px]">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-card p-4 hover-lift group"
                >
                  <item.icon className="w-5 h-5 text-accent mb-3 group-hover:text-accent-light transition-colors" />
                  <div className="text-xs text-text-muted font-mono uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className="text-sm font-semibold text-text-primary mb-0.5">
                    {item.value}
                  </div>
                  <div className="text-xs text-text-muted">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
