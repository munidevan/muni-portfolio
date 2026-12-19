interface Props {
  label: string
  title: string
}

export default function SectionHeading({ label, title }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="section-label">
        <span className="h-px w-8 bg-accent-400" />
        {label}
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
