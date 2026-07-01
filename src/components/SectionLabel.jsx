export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 text-[0.6875rem] tracking-[0.18em] uppercase text-gold mb-14">
      <span className="block w-8 h-px bg-gold flex-shrink-0" />
      {children}
    </div>
  )
}
