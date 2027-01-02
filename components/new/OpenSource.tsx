'use client'

import SectionHeader from './SectionHeader'
import AnimatedSection from './AnimatedSection'
import { Github, ExternalLink, GitPullRequest, GitMerge, Star } from 'lucide-react'
import Link from 'next/link'

interface Contribution {
  repo: string
  repoUrl: string
  org: string
  description: string
  prs: {
    title: string
    number: number
    url: string
    status: 'merged' | 'open'
  }[]
  stars: string
  language: string
}

const contributions: Contribution[] = [
  {
    repo: 'potpie',
    repoUrl: 'https://github.com/potpie-ai/potpie',
    org: 'potpie-ai',
    description: 'AI-native software development lifecycle platform for codebase understanding and automation.',
    prs: [
      {
        title: 'fix(pots): key repo defaults with the canonical repo normalizer',
        number: 1133,
        url: 'https://github.com/potpie-ai/potpie/pull/1133',
        status: 'merged',
      },
      {
        title: 'fix(pots): match legacy repo-default keys that kept .git',
        number: 1138,
        url: 'https://github.com/potpie-ai/potpie/pull/1138',
        status: 'open',
      },
    ],
    stars: '2.5k+',
    language: 'Python',
  },
  {
    repo: 'devtrack',
    repoUrl: 'https://github.com/Priyanshu-byte-coder/devtrack',
    org: 'Priyanshu-byte-coder',
    description: 'Developer productivity dashboard for tracking coding activity, goals, and project progress.',
    prs: [
      {
        title: 'fix(webhooks): validate custom webhook bodies and apply create-time name rules on rename',
        number: 4536,
        url: 'https://github.com/Priyanshu-byte-coder/devtrack/pull/4536',
        status: 'merged',
      },
    ],
    stars: '—',
    language: 'TypeScript',
  },
  {
    repo: 'hydradb-cli',
    repoUrl: 'https://github.com/hydra-db/hydradb-cli',
    org: 'hydra-db',
    description: 'Agent-friendly command line interface for HydraDB memory, recall, and ingestion.',
    prs: [
      {
        title: 'fix(config): refuse a blank database or collection in config set',
        number: 101,
        url: 'https://github.com/hydra-db/hydradb-cli/pull/101',
        status: 'merged',
      },
      {
        title: 'fix(recall): refuse an unknown --search-mode in recall keyword',
        number: 104,
        url: 'https://github.com/hydra-db/hydradb-cli/pull/104',
        status: 'open',
      },
    ],
    stars: '—',
    language: 'Python',
  },
  {
    repo: 'unstract',
    repoUrl: 'https://github.com/Zipstack/unstract',
    org: 'Zipstack',
    description: 'No-code LLM platform to launch APIs and ETL pipelines for unstructured data extraction.',
    prs: [
      {
        title: '[FIX] Use unstract-network when dev-essentials compose runs standalone',
        number: 2531,
        url: 'https://github.com/Zipstack/unstract/pull/2531',
        status: 'open',
      },
    ],
    stars: '4k+',
    language: 'Python',
  },
]

export default function OpenSource() {
  const mergedCount = contributions.reduce(
    (acc, c) => acc + c.prs.filter((pr) => pr.status === 'merged').length,
    0
  )
  const openCount = contributions.reduce(
    (acc, c) => acc + c.prs.filter((pr) => pr.status === 'open').length,
    0
  )

  return (
    <section id="open-source" className="py-24 md:py-32 overflow-hidden">
      <div className="section-container">
      <SectionHeader
        label="Community"
        title="Open Source Contributions"
        description="Contributing to projects that solve real problems in the developer ecosystem."
      />

      {/* Stats */}
      <AnimatedSection>
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="glass-card px-6 py-4 text-center">
            <div className="text-2xl font-bold text-accent">{mergedCount}</div>
            <div className="text-sm text-zinc-400">PRs Merged</div>
          </div>
          <div className="glass-card px-6 py-4 text-center">
            <div className="text-2xl font-bold text-emerald-400">{openCount}</div>
            <div className="text-sm text-zinc-400">PRs Open</div>
          </div>
          <div className="glass-card px-6 py-4 text-center">
            <div className="text-2xl font-bold text-zinc-200">{contributions.length}</div>
            <div className="text-sm text-zinc-400">Projects</div>
          </div>
        </div>
      </AnimatedSection>

      {/* Contribution Cards */}
      <div className="max-w-4xl mx-auto space-y-6">
        {contributions.map((contrib, index) => (
          <AnimatedSection key={contrib.repo} delay={index * 100}>
            <div className="glass-card p-6 hover-lift">
              {/* Repo Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-zinc-400 text-sm">{contrib.org} /</span>
                    <Link
                      href={contrib.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-zinc-100 hover:text-accent transition-colors"
                    >
                      {contrib.repo}
                    </Link>
                    <Link
                      href={contrib.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                  <p className="text-sm text-zinc-400 mb-3">{contrib.description}</p>
                  <div className="flex items-center gap-4 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          contrib.language === 'Python'
                            ? 'bg-blue-400'
                            : 'bg-yellow-400'
                        }`}
                      />
                      {contrib.language}
                    </span>
                    {contrib.stars !== '—' && (
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5" />
                        {contrib.stars}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* PRs */}
              <div className="border-t border-zinc-800 pt-4 space-y-3">
                {contrib.prs.map((pr) => (
                  <Link
                    key={pr.number}
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 group"
                  >
                    <div className="mt-0.5">
                      {pr.status === 'merged' ? (
                        <GitMerge className="w-4 h-4 text-purple-400" />
                      ) : (
                        <GitPullRequest className="w-4 h-4 text-emerald-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <span className="text-sm text-zinc-300 group-hover:text-accent transition-colors line-clamp-1 break-all">
                        {pr.title}
                      </span>
                      <span className="text-xs text-zinc-500 ml-1 shrink-0">#{pr.number}</span>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${
                        pr.status === 'merged'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {pr.status === 'merged' ? 'Merged' : 'Open'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* GitHub Profile Link */}
      <AnimatedSection delay={400}>
        <div className="text-center mt-10">
          <Link
            href="https://github.com/rajmohan-14"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-accent transition-colors"
          >
            <Github className="w-4 h-4" />
            View all activity on GitHub
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </AnimatedSection>
      </div>
    </section>
  )
}
