'use client'

import { useState } from 'react'
import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'
import { Github, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface Project {
  title: string
  subtitle: string
  description: string
  problem: string
  highlights: string[]
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  featured?: boolean
  screenshot?: string
}

const projects: Project[] = [
  {
    title: 'PulseAI',
    subtitle: 'AI-Integrated Event-Driven Backend Platform',
    description:
      'A production-grade, event-driven backend where every user action is published as a Kafka event, classified by an AI worker, embedded into a FAISS vector store, and made queryable through natural-language RAG.',
    problem:
      'Demonstrates how to combine event-driven architecture with AI classification and semantic search in a single cohesive backend — the kind of system modern platforms need but rarely show end-to-end.',
    highlights: [
      'Microservices architecture with FastAPI, JWT access/refresh token rotation, and RBAC',
      'Apache Kafka producer-consumer pipeline with multiple independent consumer groups for parallel, non-blocking event processing',
      'FAISS vector database with LLM-powered natural language querying over historical events',
      'Real-time zero-shot AI event classification triggering severity-based alerts',
      'Celery + Redis async processing with Celery Beat for scheduled AI digests',
      'Full Docker Compose orchestration of 6+ services with Prometheus and Grafana observability',
    ],
    techStack: [
      'FastAPI',
      'Apache Kafka',
      'Docker',
      'PostgreSQL',
      'Redis',
      'Celery',
      'JWT',
      'FAISS',
      'Groq / Llama 3',
      'Prometheus',
      'Grafana',
      'SQLAlchemy',
    ],
    githubUrl: 'https://github.com/rajmohan-14/pulseai',
    featured: true,
  },
  {
    title: 'Talent Market Scout',
    subtitle: 'AI Research Agent for Talent Market Intelligence',
    description:
      'An AI research agent built as an explicit LangGraph state machine that turns a hiring request like "Data Analyst, Bangalore" into an evidence-backed talent market brief with job counts, salary ranges, skill demand, and hiring difficulty.',
    problem:
      'Answering "how competitive is this role" by hand takes hours and is rarely backed by evidence. This agent does it from live job postings with full statistical rigor.',
    highlights: [
      'LangGraph StateGraph with typed state — every routing decision is a conditional edge, not hidden in prompts',
      'Two human-in-the-loop pauses with interrupt() and Command(resume=...) for clarification and plan approval',
      'Tool calling with LangChain — model chooses the search call, Python enforces guardrails',
      'Parallel skill extraction with LangGraph Send across batches of 25 postings',
      'Evidence-linked brief — every insight carries posting IDs and a Pydantic validator rejects mismatches',
      'Long-term memory via LangGraph Store (SQLite) for user preferences across sessions',
    ],
    techStack: [
      'Python',
      'LangGraph',
      'LangChain',
      'Groq',
      'FastAPI',
      'Adzuna API',
      'Pydantic',
    ],
    githubUrl: 'https://github.com/rajmohan-14/talent-market-scout',
    featured: true,
  },
  {
    title: 'Online Exam Integrity Monitor',
    subtitle: 'Real-Time Proctoring System',
    description:
      'A full-stack Django web application that enables institutions to conduct online exams with real-time integrity monitoring. Uses browser event streams, WebSockets, and behavioural analysis to detect suspicious activity — no external proctoring software required.',
    problem:
      'Online exam proctoring typically requires expensive external software. This system monitors integrity using only browser-native events, with real-time WebSocket dashboards and automated reporting.',
    highlights: [
      'Real-time proctoring supporting 50+ concurrent sessions using Django Channels and WebSockets',
      'Celery + Redis async pipeline processing 100+ violation events per session',
      'Celery Beat scheduling automated PDF report generation via ReportLab',
      'JWT-based role-based access control (Student / Examiner) with RESTful API endpoints',
      'Live examiner dashboard with per-student trust scores and webcam snapshot capture',
      'Behavioural monitoring: tab switches, copy/paste, focus loss, right-click detection with configurable penalty weights',
    ],
    techStack: [
      'Python',
      'Django',
      'Django Channels',
      'WebSockets',
      'Celery',
      'Redis',
      'PostgreSQL',
      'ReportLab',
    ],
    githubUrl: 'https://github.com/rajmohan-14/exam-integrity-monitor',
    featured: true,
    screenshot: '/projects/exam-monitor.jpg',
  },
  {
    title: 'Event Booking Platform',
    subtitle: 'Full-Stack Ticket Booking System (Lumen)',
    description:
      'A full-stack event ticket booking application built test-first (TDD), where customers find upcoming events, book tickets and cancel bookings, while admins manage events and seats. FastAPI REST API backend with React SPA frontend.',
    problem:
      'A complete ticket booking system that handles concurrency correctly — a test races 100 users for the last 5 tickets against a real database to ensure booking integrity under load.',
    highlights: [
      'FastAPI REST API with JWT authentication via HttpOnly cookies and CSRF protection',
      'Full CRUD for events with admin roles, search/filter with pagination',
      'Concurrency-safe booking with database-level locking — tested with 100 concurrent users',
      'TDD workflow with comprehensive test suite including race condition tests',
      'React SPA frontend with Tailwind CSS, responsive design',
      'Deployed on Render with PostgreSQL',
    ],
    techStack: [
      'FastAPI',
      'React',
      'PostgreSQL',
      'JWT',
      'CSRF',
      'Tailwind CSS',
      'Alembic',
      'Pydantic',
    ],
    githubUrl: 'https://github.com/rajmohan-14/event-booking',
    liveUrl: 'https://lumen-0tc4.onrender.com',
    screenshot: '/projects/event-booking.jpg',
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <AnimatedSection delay={index * 100}>
      <div
        className={`glass-card overflow-hidden hover-lift group ${
          project.featured ? 'border-accent/20' : ''
        }`}
      >
        {/* Header gradient bar */}
        <div className="h-1 bg-accent-gradient opacity-60 group-hover:opacity-100 transition-opacity" />

        {/* Screenshot */}
        {project.screenshot && (
          <div className="relative w-full h-48 md:h-56 overflow-hidden border-b border-border-subtle/50">
            <Image
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              fill
              className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary/60 to-transparent" />
          </div>
        )}

        <div className="p-6 md:p-8">
          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-1 group-hover:text-accent-light transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-text-muted font-mono">
                {project.subtitle}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border-subtle text-text-secondary
                           hover:text-text-primary hover:border-accent/40 hover:bg-accent/5
                           transition-all duration-200"
                aria-label={`${project.title} GitHub`}
              >
                <Github className="w-4 h-4" />
              </Link>
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-border-subtle text-text-secondary
                             hover:text-text-primary hover:border-accent/40 hover:bg-accent/5
                             transition-all duration-200"
                  aria-label={`${project.title} live demo`}
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-text-secondary leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Problem / Why it matters */}
          <div className="bg-bg-primary/50 rounded-lg px-4 py-3 mb-5 border border-border-subtle/50">
            <p className="text-sm text-text-muted">
              <span className="text-accent font-medium">Why it matters:</span>{' '}
              {project.problem}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-badge text-[11px]">
                {tech}
              </span>
            ))}
          </div>

          {/* Expandable highlights */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm text-accent hover:text-accent-light transition-colors"
          >
            {isExpanded ? 'Show less' : 'Technical highlights'}
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              isExpanded ? 'max-h-[500px] mt-4' : 'max-h-0'
            }`}
          >
            <ul className="space-y-2">
              {project.highlights.map((highlight, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm text-text-secondary leading-relaxed"
                >
                  <span className="text-accent mt-1.5 shrink-0">&#8226;</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="section-container">
        <SectionHeader
          label="Projects"
          title="What I&apos;ve built"
          description="Real projects with real engineering decisions. Every technology listed is one I actually used."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
