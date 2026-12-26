import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'SQL', 'C++'],
  },
  {
    title: 'Backend',
    skills: [
      'FastAPI',
      'Django',
      'Django REST Framework',
      'Django Channels',
      'Celery',
      'SQLAlchemy (async)',
      'Pydantic',
    ],
  },
  {
    title: 'Databases & Messaging',
    skills: ['PostgreSQL', 'Redis', 'Apache Kafka', 'SQLite'],
  },
  {
    title: 'AI / LLM',
    skills: [
      'LLM Integration (Groq, Llama 3)',
      'Semantic Search',
      'FAISS',
      'SentenceTransformers',
      'LangGraph',
      'LangChain',
      'Prompt Engineering',
      'RAG Pipelines',
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'Prometheus',
      'Grafana',
      'Git',
      'GitHub',
    ],
  },
  {
    title: 'Concepts',
    skills: [
      'RESTful APIs',
      'Event-Driven Architecture',
      'WebSockets',
      'JWT Auth & RBAC',
      'Async Programming',
      'Microservices',
      'DSA',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-bg-secondary/50" />

      <div className="section-container relative z-10">
        <SectionHeader
          label="Skills"
          title="Technical toolkit"
          description="Technologies and tools I work with, verified against my actual project experience."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <AnimatedSection key={category.title} delay={idx * 80}>
              <div className="glass-card p-6 h-full hover-lift group">
                <h3 className="text-sm font-mono text-accent uppercase tracking-wider mb-4 group-hover:text-accent-light transition-colors">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="tech-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
