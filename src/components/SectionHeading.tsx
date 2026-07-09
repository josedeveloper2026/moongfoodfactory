interface SectionHeadingProps {
  title: string
  subtitle?: string
  light?: boolean
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`text-center max-w-2xl mx-auto mb-12 md:mb-16 ${className}`}>
      <h2
        className={`text-3xl md:text-4xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-moong-text'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg ${
            light ? 'text-white/80' : 'text-moong-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
