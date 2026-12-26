import AnimatedSection from './AnimatedSection'

interface SectionHeaderProps {
  label: string
  title: string
  description?: string
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <AnimatedSection className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-sm text-accent tracking-wider uppercase">
          {label}
        </span>
        <div className="h-px flex-1 max-w-[60px] bg-accent/30" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-3">
        {title}
      </h2>
      {description && (
        <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </AnimatedSection>
  )
}
