import {
  Star,
  Heart,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  HandHeart,
  Compass,
  Sun,
} from 'lucide-react'
import Reveal from '@/components/Reveal'
import Aura from '@/components/Aura'
import Portrait from '@/components/Portrait'
import Button from '@/components/Button'
import Eyebrow from '@/components/Eyebrow'
import CountUp from '@/components/CountUp'
import TestimonialCarousel from '@/components/TestimonialCarousel'
import NewsletterForm from '@/components/NewsletterForm'

const stats = [
  { value: 6, suffix: '+', label: 'Years of Experience' },
  { value: 1000, suffix: '+', label: 'Clients Empowered' },
  { value: 15, suffix: '+', label: 'Countries Impacted' },
  { value: 5000, suffix: '+', label: 'Hours of Coaching' },
]

const journeyPoints = [
  { icon: HandHeart, label: 'Healed my past' },
  { icon: Compass, label: 'Reconnected with my soul' },
  { icon: Sun, label: 'Built a purpose-driven life' },
  { icon: Sparkles, label: 'Now I help others do the same' },
]

const struggles = [
  'Stuck in overthinking and self-doubt',
  'Healing from past wounds',
  'Lack of clarity and direction',
  'Feeling unfulfilled in life',
]

const imagine = [
  'Confident, calm and in control',
  'Emotionally healed and empowered',
  'Clear about your purpose',
  'Living a life you love',
]

const programs = [
  {
    title: '1:1 Soul Coaching',
    desc: 'Personalized coaching to heal, clarify and transform your life.',
    points: ['Deep Healing', 'Clarity & Direction', 'Personalized Action Plan'],
    tone: 'lilac' as const,
    featured: false,
  },
  {
    title: 'Soul Transformation Program',
    desc: 'A powerful 8-week journey to become your highest self.',
    points: [
      'Inner Healing',
      'Mindset Transformation',
      'Soul-Aligned Life Design',
    ],
    tone: 'gold' as const,
    featured: true,
  },
  {
    title: 'Group Coaching',
    desc: 'Heal and grow in a supportive community of like-minded women.',
    points: ['Group Support', 'Live Coaching Calls', 'Shared Transformation'],
    tone: 'blush' as const,
    featured: false,
  },
]

const testimonials = [
  {
    name: 'Neha',
    role: 'Soul Transformation Program',
    quote: 'I healed my past and found self-love.',
  },
  {
    name: 'Shruti',
    role: '1:1 Soul Coaching',
    quote: 'I gained clarity and changed my career.',
  },
  {
    name: 'Aarti',
    role: 'Group Coaching',
    quote: 'I feel confident and in control of my life.',
  },
  {
    name: 'Priya',
    role: 'Soul Transformation Program',
    quote: 'I built a life of purpose and fulfillment.',
  },
]

const process = [
  {
    n: '01',
    title: 'Discover',
    desc: 'We dive deep into your story and current challenges.',
  },
  { n: '02', title: 'Heal', desc: 'Release past wounds and limiting beliefs.' },
  {
    n: '03',
    title: 'Transform',
    desc: 'Shift your mindset and create inner alignment.',
  },
  {
    n: '04',
    title: 'Rise',
    desc: 'Take aligned action and create your dream life.',
  },
]

export default function Home() {
  return (
    <>
      {/* ─────────────────── HERO ─────────────────── */}
      {/* Layout: left text | right portrait with script quote overlaid at bottom-center */}
      <section className='grain relative overflow-hidden px-25 pb-24 pt-16 lg:px-25 lg:pt-20'>
        <Aura className='left-[-10%] top-[-10%] h-[420px] w-[420px] bg-lilac/40' />
        <Aura className='right-[-8%] top-[10%] h-[360px] w-[360px] bg-gold/20 [animation-delay:2s]' />

        <div className='mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2'>
          {/* Left: copy */}
          <Reveal>
            <Eyebrow>Live a Purposeful &amp; Aligned Life</Eyebrow>
            <h1 className='mt-5 font-display text-5xl font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl'>
              Heal. Transform.
              <br />
              Become Your{' '}
              <span className='italic text-transparent bg-clip-text bg-gradient-to-r from-ink-2 to-gold'>
                Highest Self.
              </span>
            </h1>
            <p className='mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink-soft'>
              I help women heal from within, overcome blocks, and create a life
              of confidence, clarity and soul-aligned success.
            </p>

            <div className='mt-9 flex flex-wrap items-center gap-4'>
              <Button href='/contact'>Book Your Free Clarity Call</Button>
              <Button href='/about' variant='secondary' icon={false}>
                <span className='flex items-center gap-2'>
                  <span className='flex h-6 w-6 items-center justify-center rounded-[5px] bg-ink text-cream'>
                    <svg
                      viewBox='0 0 10 10'
                      className='ml-0.5 h-2.5 w-2.5'
                      fill='currentColor'
                    >
                      <path d='M1 0v10l8-5z' />
                    </svg>
                  </span>
                  Watch My Story
                </span>
              </Button>
            </div>

            {/* Social proof */}
            <div className='mt-10 flex items-center gap-4'>
              <div className='flex -space-x-3'>
                {['#C9B6E4', '#F0CFC0', '#E7CB9A', '#B98B3E'].map((c, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: c }}
                    className='h-10 w-10 border-2 rounded-full border-cream inline-block'
                  />
                ))}
              </div>
              <div>
                <div className='flex gap-0.5 text-gold'>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill='currentColor'
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <p className='text-sm text-ink-soft'>500+ Women Transformed</p>
              </div>
            </div>
          </Reveal>

          {/* Right: Portrait with script quote overlaid at bottom-center */}
          <Reveal delay={0.15} className='relative'>
            <Portrait
              tone='lilac'
              className='aspect-square w-full rounded-[5px] shadow-[0_30px_60px_-20px_rgba(43,27,74,0.35)]'
            />
            <div className='absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 rounded-b-[5px] bg-gradient-to-t from-ink/50 via-ink/15 to-transparent px-8 pb-6 pt-16 text-center'>
              <p className='font-script text-xl leading-snug text-cream'>
                You don&apos;t need to have it all figured out to move forward.
              </p>
              <p className='flex items-center gap-1 text-sm text-cream/90'>
                — Preeti{' '}
                <Heart size={12} className='text-gold' fill='currentColor' />
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────── STATS BAR ─────────────────── */}
      <section className='grain bg-ink py-12'>
        <div className='mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 sm:grid-cols-4 lg:px-10'>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className='text-center'>
              <p className='font-display text-3xl font-semibold text-gold sm:text-4xl'>
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className='mt-1.5 text-xs uppercase tracking-[0.15em] text-cream/60 sm:text-sm'>
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─────────────────── MY JOURNEY ─────────────────── */}
      {/* Layout: left portrait | right text */}
      <section className='px-6 py-24 lg:px-25'>
        <div className='mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2'>
          <Reveal>
            <Portrait
              tone='blush'
              className='aspect-[4/3] w-full rounded-[5px]'
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>My Journey</Eyebrow>
            <h2 className='mt-4 font-display text-4xl font-medium text-ink'>
              From Struggle to Purpose
            </h2>
            <p className='mt-5 max-w-lg leading-relaxed text-ink-soft'>
              I&apos;ve been where you are — feeling lost, overwhelmed, and
              disconnected from myself. My healing journey helped me find
              clarity, confidence and purpose. Now, I help women like you do the
              same.
            </p>

            <div className='mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4'>
              {journeyPoints.map((p) => (
                <div key={p.label} className='flex flex-col items-start gap-2'>
                  <span className='flex h-10 w-10 items-center justify-center rounded-[5px] bg-lilac-soft text-ink'>
                    <p.icon size={17} />
                  </span>
                  <p className='text-xs leading-snug text-ink-soft'>
                    {p.label}
                  </p>
                </div>
              ))}
            </div>

            <Button href='/about' className='mt-9'>
              Read My Full Story
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────── STRUGGLE / IMAGINE ─────────────────── */}
      {/* Layout: struggle card | arrow | imagine card | quote card */}
      <section className='bg-cream-2 px-6 py-24 lg:px-10'>
        <Reveal className='mx-auto max-w-2xl text-center'>
          <h2 className='font-display text-4xl font-medium text-ink'>
            The Struggle is Real. But So is Transformation.
          </h2>
          <div className='hr-flourish mx-auto mt-6 w-32' />
        </Reveal>

        <div className='mx-auto mt-14 grid max-w-6xl items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr_auto_0.8fr]'>
          {/* Struggle */}
          <Reveal className='rounded-[5px] border border-gold-soft/60 bg-blush/40 p-8'>
            <h3 className='font-display text-xl text-ink'>
              You might be feeling&hellip;
            </h3>
            <ul className='mt-5 space-y-3.5'>
              {struggles.map((s) => (
                <li
                  key={s}
                  className='flex items-start gap-2.5 text-sm text-ink-soft'
                >
                  <CheckCircle2
                    size={16}
                    className='mt-0.5 shrink-0 text-gold'
                  />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Arrow */}
          <div className='hidden items-center justify-center lg:flex'>
            <span className='flex h-11 w-11 items-center justify-center rounded-[5px] border border-gold/40 text-gold'>
              <ArrowRight size={18} />
            </span>
          </div>

          {/* Imagine */}
          <Reveal
            delay={0.1}
            className='rounded-[5px] border border-lilac/50 bg-lilac-soft/60 p-8'
          >
            <h3 className='font-display text-xl text-ink'>
              Imagine feeling&hellip;
            </h3>
            <ul className='mt-5 space-y-3.5'>
              {imagine.map((s) => (
                <li
                  key={s}
                  className='flex items-start gap-2.5 text-sm text-ink-soft'
                >
                  <CheckCircle2
                    size={16}
                    className='mt-0.5 shrink-0 text-ink-2'
                  />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className='hidden lg:block' />

          {/* Quote block */}
          <Reveal
            delay={0.2}
            className='flex items-center justify-center rounded-[5px] bg-ink p-8 text-center'
          >
            <p className='font-script text-2xl leading-snug text-cream'>
              You can create the life you dream of.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────── PROGRAMS ─────────────────── */}
      {/* Layout: 4-col grid — 3 program cards + 1 CTA card */}
      <section className='px-6 py-24 lg:px-10'>
        <Reveal className='mx-auto max-w-xl text-center'>
          <Eyebrow>
            <span className='mx-auto'>What I Offer</span>
          </Eyebrow>
          <h2 className='mt-4 font-display text-4xl font-medium text-ink'>
            Ways I Can Support You
          </h2>
        </Reveal>

        <div className='mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-4'>
          {programs.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.1}
              className={`group relative flex flex-col rounded-[5px] border p-8 transition-all duration-500 hover:-translate-y-1.5 ${
                p.featured
                  ? 'border-transparent bg-ink text-cream shadow-[0_20px_50px_-15px_rgba(43,27,74,0.5)] lg:scale-105'
                  : 'border-ink/10 bg-white hover:border-gold/40 hover:shadow-xl'
              }`}
            >
              {p.featured && (
                <span className='absolute -top-3 left-1/2 -translate-x-1/2 rounded-[5px] bg-gold px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink'>
                  Most Popular
                </span>
              )}
              <h3
                className={`font-display text-xl ${p.featured ? 'text-cream' : 'text-ink'}`}
              >
                {p.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${p.featured ? 'text-cream/70' : 'text-ink-soft'}`}
              >
                {p.desc}
              </p>
              <ul className='mt-6 space-y-2.5'>
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className={`flex items-center gap-2 text-sm ${p.featured ? 'text-cream/85' : 'text-ink-soft'}`}
                  >
                    <CheckCircle2 size={15} className='text-gold' />
                    {pt}
                  </li>
                ))}
              </ul>
              <Button
                href='/services'
                variant={p.featured ? 'primary' : 'secondary'}
                className={`mt-8 ${p.featured ? '!bg-gold !text-ink' : ''}`}
              >
                Learn More
              </Button>
            </Reveal>
          ))}

          {/* 4th card: CTA */}
          <Reveal
            delay={0.3}
            className='flex flex-col justify-center rounded-[5px] bg-blush/50 p-8'
          >
            <h3 className='font-display text-lg text-ink'>
              Not sure which program is for you?
            </h3>
            <p className='mt-3 text-sm leading-relaxed text-ink-soft'>
              Book a free clarity call and let&apos;s find the right path for
              you.
            </p>
            <Button href='/contact' className='mt-6'>
              Book Your Call
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────── TESTIMONIALS ─────────────────── */}
      {/* Dark bg, 4-card horizontal carousel */}
      <section className='grain bg-ink px-6 py-24 lg:px-10'>
        <Reveal className='mx-auto max-w-xl text-center'>
          <h2 className='font-display text-4xl font-medium text-cream'>
            Real People. Real Transformations.
          </h2>
        </Reveal>
        <div className='mt-14'>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      {/* ─────────────────── PROCESS ─────────────────── */}
      {/* 4-step horizontal process with connecting line */}
      <section className='px-6 py-24 lg:px-10'>
        <Reveal className='mx-auto max-w-xl text-center'>
          <h2 className='font-display text-4xl font-medium text-ink'>
            My Coaching Process
          </h2>
          <p className='mt-3 text-sm text-ink-soft'>
            A simple yet powerful process to help you transform from within.
          </p>
        </Reveal>

        <div className='relative mx-auto mt-16 grid max-w-5xl gap-10 sm:grid-cols-4'>
          {/* Connecting line */}
          <div className='absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold-soft to-transparent sm:block' />
          {process.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className='relative text-center'>
              <span className='relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-soft bg-cream font-display text-lg text-ink shadow-sm'>
                {s.n}
              </span>
              <h3 className='mt-5 font-display text-lg text-ink'>{s.title}</h3>
              <p className='mt-2 text-sm leading-relaxed text-ink-soft'>
                {s.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─────────────────── LEAD MAGNET ─────────────────── */}
      {/* Lilac bg, horizontal card: portrait | text | email form */}
      <section className='bg-lilac-soft px-6 py-24 lg:px-10'>
        <Reveal className='mx-auto flex max-w-5xl flex-col items-center gap-8 rounded-[5px] bg-white/60 p-10 backdrop-blur-sm sm:flex-row'>
          <Portrait tone='gold' className='h-32 w-32 shrink-0 rounded-[5px]' />
          <div className='flex-1 text-center sm:text-left'>
            <Eyebrow>Free Resource</Eyebrow>
            <h3 className='mt-3 font-display text-2xl text-ink'>
              Soul Clarity Workbook
            </h3>
            <p className='mt-2 max-w-md text-sm leading-relaxed text-ink-soft'>
              A beautiful workbook to help you gain clarity, heal and take the
              first step towards your transformation.
            </p>
          </div>
          <NewsletterForm cta='Download Now' className='max-w-sm' />
        </Reveal>
      </section>

      {/* ─────────────────── FINAL CTA ─────────────────── */}
      <section className='grain relative overflow-hidden px-6 py-24 text-center lg:px-10'>
        <Aura className='left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 bg-lilac/30' />
        <Reveal>
          <Heart
            className='mx-auto mb-4 text-gold'
            fill='currentColor'
            size={22}
          />
          <h2 className='font-display text-4xl font-medium text-ink sm:text-5xl'>
            Ready to Transform Your Life?
          </h2>
          <p className='mx-auto mt-4 max-w-md text-ink-soft'>
            You don&apos;t have to do it alone. I&apos;m here to support you
            every step of the way.
          </p>
          <div className='mt-8 flex justify-center'>
            <Button href='/contact'>Book Your Free Clarity Call</Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
