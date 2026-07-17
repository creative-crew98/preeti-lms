import type { Metadata } from 'next'
import { HandHeart, Compass, Sun, Sparkles, Heart } from 'lucide-react'
import Reveal from '@/components/Reveal'
import Aura from '@/components/Aura'
import Portrait from '@/components/Portrait'
import Button from '@/components/Button'
import Eyebrow from '@/components/Eyebrow'

export const metadata: Metadata = {
  title: 'About — Preeti Soulpreneur',
  description:
    "Meet Preeti — coach, healer, and guide for women's soul-aligned transformation.",
}

const values = [
  {
    icon: HandHeart,
    title: 'Compassion First',
    desc: 'Every session starts from empathy, never judgment.',
  },
  {
    icon: Compass,
    title: 'Radical Clarity',
    desc: "We name what's really going on before we try to fix it.",
  },
  {
    icon: Sun,
    title: 'Inner Alignment',
    desc: 'Lasting change comes from the inside out, not willpower.',
  },
  {
    icon: Sparkles,
    title: 'Sustainable Growth',
    desc: 'Small, honest steps that actually stick.',
  },
]

const timeline = [
  {
    year: '2016',
    text: 'Left a demanding corporate career after burnout — and began my own healing journey.',
  },
  {
    year: '2018',
    text: 'Trained in mindfulness-based coaching and trauma-informed practices.',
  },
  {
    year: '2020',
    text: 'Started coaching women 1:1, blending soul work with practical life design.',
  },
  {
    year: '2023',
    text: 'Launched the Soul Transformation Program — now run in 15+ countries.',
  },
  {
    year: 'Today',
    text: '1,000+ women coached, and building a global soulpreneur community.',
  },
]

export default function About() {
  return (
    <>
      <section className='grain relative overflow-hidden px-6 pb-24 pt-16 lg:px-25 lg:pt-20'>
        <Aura className='right-[-10%] top-[-10%] h-[380px] w-[380px] bg-gold/25' />
        <div className='mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2'>
          <Reveal>
            <Eyebrow>My Journey</Eyebrow>
            <h1 className='mt-5 font-display text-5xl font-medium leading-[1.1] text-ink'>
              From Struggle to{' '}
              <span className='italic text-transparent bg-clip-text bg-gradient-to-r from-ink-2 to-gold'>
                Purpose
              </span>
            </h1>
            <p className='mt-6 max-w-lg leading-relaxed text-ink-soft'>
              I&apos;ve been where you are — feeling lost, overwhelmed, and
              disconnected from myself. For years I chased external success
              while quietly falling apart inside. My own healing journey taught
              me that transformation doesn&apos;t start with doing more — it
              starts with coming home to yourself. Now, I help women like you do
              the same.
            </p>
            <Button href='/contact' className='mt-8'>
              Book Your Free Clarity Call
            </Button>
          </Reveal>
          <Reveal delay={0.15}>
            <Portrait
              tone='lilac'
              className='aspect-square w-full rounded-[5px] shadow-[0_30px_60px_-20px_rgba(43,27,74,0.35)]'
            />
          </Reveal>
        </div>
      </section>

      {/* VALUES */}
      <section className='bg-cream-2 px-6 py-24 lg:px-10'>
        <Reveal className='mx-auto max-w-xl text-center'>
          <Eyebrow>
            <span className='mx-auto'>What I Believe</span>
          </Eyebrow>
          <h2 className='mt-4 font-display text-4xl font-medium text-ink'>
            Values That Guide My Work
          </h2>
        </Reveal>
        <div className='mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 0.08}
              className='rounded-[5px] border border-ink/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-lg'
            >
              <span className='flex h-12 w-12 items-center justify-center rounded-full bg-lilac-soft text-ink'>
                <v.icon size={20} />
              </span>
              <h3 className='mt-5 font-display text-lg text-ink'>{v.title}</h3>
              <p className='mt-2 text-sm leading-relaxed text-ink-soft'>
                {v.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className='px-6 py-24 lg:px-10'>
        <Reveal className='mx-auto max-w-xl text-center'>
          <Eyebrow>
            <span className='mx-auto'>My Story</span>
          </Eyebrow>
          <h2 className='mt-4 font-display text-4xl font-medium text-ink'>
            The Path So Far
          </h2>
        </Reveal>
        <div className='relative mx-auto mt-16 max-w-2xl'>
          <div className='absolute left-[27px] top-2 bottom-2 w-px bg-gold-soft sm:left-1/2' />
          <div className='space-y-10'>
            {timeline.map((t, i) => (
              <Reveal
                key={t.year}
                delay={i * 0.08}
                className={`relative flex items-start gap-6 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10 sm:text-right sm:flex-row-reverse'}`}
              >
                <span className='z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold-soft bg-cream font-display text-sm text-ink shadow-sm'>
                  {t.year}
                </span>
                <p className='pt-3 text-sm leading-relaxed text-ink-soft'>
                  {t.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='grain relative overflow-hidden px-6 py-24 text-center lg:px-10'>
        <Aura className='left-1/2 top-0 h-[280px] w-[460px] -translate-x-1/2 bg-lilac/30' />
        <Reveal>
          <Heart
            className='mx-auto mb-4 text-gold'
            fill='currentColor'
            size={22}
          />
          <h2 className='font-display text-4xl font-medium text-ink sm:text-5xl'>
            Let&apos;s Write Your Next Chapter
          </h2>
          <div className='mt-8 flex justify-center'>
            <Button href='/contact'>Book Your Free Clarity Call</Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
