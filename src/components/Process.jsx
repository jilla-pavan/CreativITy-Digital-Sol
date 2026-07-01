import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SectionLabel from './SectionLabel'

const steps = [
  {
    num: '01', title: 'Discovery',
    body: 'We map your audience, competitors, and conversion goals before opening a design tool. The brief is the blueprint.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-muted" strokeWidth="1.5" fill="none">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>
      </svg>
    ),
  },
  {
    num: '02', title: 'Design',
    body: 'High-fidelity mockups grounded in business logic. You approve every screen before development begins — no surprises.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-muted" strokeWidth="1.5" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
  },
  {
    num: '03', title: 'Development',
    body: 'Pixel-perfect implementation on modern infrastructure. Fast by default, secure by design, and built to scale with your growth.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-muted" strokeWidth="1.5" fill="none">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    num: '04', title: 'Growth',
    body: 'Launch is the beginning. We monitor, iterate, and optimize based on real user data — turning your website into a compounding asset.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-muted" strokeWidth="1.5" fill="none">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
]

export default function Process() {
  const { ref, visible } = useReveal()

  return (
    <section id="process" className="py-28 px-6 md:px-12" style={{ background: '#1c1c1c' }}>
      <SectionLabel>How we work</SectionLabel>

      <motion.h2
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="font-serif text-[clamp(2.25rem,3.5vw,3.25rem)] font-light leading-[1.1] max-w-lg mb-16"
      >
        Idea to launch in four precise steps.
      </motion.h2>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        style={{ gap: '1px', background: 'rgba(255,255,255,0.07)' }}
      >
        {steps.map(({ num, title, body, icon }, i) => (
          <motion.div
            key={num}
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
            className="relative p-10 flex flex-col"
            style={{ background: '#1c1c1c' }}
          >
            <span className="text-[0.6875rem] tracking-[0.14em] text-white/12 mb-8 block">{num}</span>
            <div className="w-10 h-10 border border-white/12 flex items-center justify-center mb-6 flex-shrink-0">
              {icon}
            </div>
            <div className="text-[1rem] font-medium text-cream mb-3 tracking-[0.01em]">{title}</div>
            <p className="text-[0.8125rem] text-muted leading-[1.8] font-light">{body}</p>
            {/* connector line (not on last) */}
            {i < 3 && (
              <div className="hidden lg:block absolute top-14 right-0 w-px h-10 opacity-30" style={{ background: '#b8952a' }} />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
