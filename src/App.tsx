import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUp,
  CakeSlice,
  Gift,
  Heart,
  Mail,
  Music2,
  Pause,
  PartyPopper,
  Play,
  Sparkles,
  Star,
  RotateCcw,
  Wind,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { birthday, loveReasons, memories } from './data'
import './App.css'

const petals = Array.from({ length: 16 }, (_, index) => index)
const reasonDoodles = ['♡', '✧', '✿', '♫', '∞', '✦']

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle?: string
}) {
  return (
    <motion.header
      className="section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
      <svg className="section-heading-doodle" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <path d="m15 5 3 8 8 1-7 5 2 8-7-5-7 5 2-8-7-5 8-1 5-8Z" />
        <path d="M42 19c-6-7-16-2-14 5 1 5 10 11 14 14 4-3 13-9 14-14 1-7-9-12-14-5Z" />
        <path d="M40 42c-4 0-7 1-10 3m17-2 2 2" />
      </svg>
    </motion.header>
  )
}

function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal}
          className="ambient-heart"
          style={
            {
              '--x': `${(petal * 37) % 100}%`,
              '--delay': `${-(petal * 0.73)}s`,
              '--duration': `${12 + (petal % 6)}s`,
            } as CSSProperties
          }
        >
          ♥
        </span>
      ))}
    </div>
  )
}

function App() {
  const prefersReducedMotion = useReducedMotion()
  const [letterOpen, setLetterOpen] = useState(false)
  const [giftOpen, setGiftOpen] = useState(false)
  const [candlesBlown, setCandlesBlown] = useState(false)
  const [blowEffect, setBlowEffect] = useState(false)
  const [activeReason, setActiveReason] = useState<number | null>(null)
  const [showTop, setShowTop] = useState(false)
  const [bluePlaying, setBluePlaying] = useState(false)
  const [blueAudioError, setBlueAudioError] = useState('')
  const [birthdayTuneError, setBirthdayTuneError] = useState('')
  const blueAudio = useRef<HTMLAudioElement>(null)
  const birthdayAudioContext = useRef<AudioContext | null>(null)
  const scrollProgress = useRef<HTMLDivElement>(null)

  const playBirthdayTune = async () => {
    setBirthdayTuneError('')
    try {
      const context = birthdayAudioContext.current ?? new window.AudioContext()
      birthdayAudioContext.current = context
      await context.resume()

      const notes = [
        { frequency: 523.25, duration: 0.24 },
        { frequency: 659.25, duration: 0.24 },
        { frequency: 783.99, duration: 0.36 },
        { frequency: 1046.5, duration: 0.48 },
        { frequency: 783.99, duration: 0.24 },
        { frequency: 880, duration: 0.24 },
        { frequency: 783.99, duration: 0.44 },
        { frequency: 659.25, duration: 0.28 },
        { frequency: 587.33, duration: 0.28 },
        { frequency: 523.25, duration: 0.7 },
      ]
      let startAt = context.currentTime + 0.03

      notes.forEach(({ frequency, duration }) => {
        const oscillator = context.createOscillator()
        const envelope = context.createGain()
        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(frequency, startAt)
        envelope.gain.setValueAtTime(0.0001, startAt)
        envelope.gain.exponentialRampToValueAtTime(0.16, startAt + 0.025)
        envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)
        oscillator.connect(envelope)
        envelope.connect(context.destination)
        oscillator.start(startAt)
        oscillator.stop(startAt + duration + 0.02)
        startAt += duration + 0.045
      })
    } catch (error) {
      setBirthdayTuneError(
        `The birthday tune could not play${error instanceof Error ? `: ${error.message}` : '.'}`,
      )
    }
  }

  const blowOutCandles = () => {
    setCandlesBlown(true)
    setBlowEffect(true)
    window.setTimeout(() => setBlowEffect(false), 1200)
    void playBirthdayTune()
  }

  const toggleBlueTrack = async () => {
    const audio = blueAudio.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      return
    }

    setBlueAudioError('')
    try {
      await audio.play()
    } catch (error) {
      setBluePlaying(false)
      setBlueAudioError(
        `Blue could not play${error instanceof Error ? `: ${error.message}` : '.'}`,
      )
    }
  }

  useEffect(() => {
    const updateScrollState = () => {
      setShowTop(window.scrollY > 700)
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollableHeight > 0
        ? Math.max(0, Math.min(window.scrollY / scrollableHeight, 1))
        : 0
      scrollProgress.current?.style.setProperty('--scroll-progress', String(progress))
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  useEffect(() => () => {
    blueAudio.current?.pause()
    if (birthdayAudioContext.current && birthdayAudioContext.current.state !== 'closed') {
      void birthdayAudioContext.current.close()
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.to('.hero-confetti', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 0.8 },
      })
      gsap.to('.party-glow', {
        scale: 1.14,
        opacity: 0.7,
        ease: 'none',
        scrollTrigger: { trigger: '.party-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
    })
    return () => context.revert()
  }, [])

  return (
    <main>
      <div className="scroll-progress" ref={scrollProgress} aria-hidden="true">
        <span />
      </div>
      <Ambient />
      <section className="hero-section" id="home">
        <nav className="nav" aria-label="Main navigation">
          <a className="nav-mark" href="#home" aria-label="Back to the birthday home">
            <Heart size={20} fill="currentColor" />
          </a>
          <div className="nav-links">
            <a href="#memories">Memories</a>
            <a href="#childhood">Childhood</a>
            <a href="#party">Party</a>
            <a href="#gifts">Gifts</a>
          </div>
          <a className="nav-note" href="#us">Just for you <Sparkles size={14} /></a>
        </nav>

        <div className="hero-confetti" aria-hidden="true">
          <span className="balloon balloon-one" />
          <span className="balloon balloon-two" />
          <span className="balloon balloon-three" />
          <span className="confetti confetti-one">✦</span>
          <span className="confetti confetti-two">✧</span>
          <span className="confetti confetti-three">♥</span>
          <span className="confetti confetti-four">✦</span>
          <span className="hero-sparkle sparkle-one">✧</span>
          <span className="hero-sparkle sparkle-two">✦</span>
        </div>

        <div className="hero-layout">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow"><span className="eyebrow-heart">♥</span> Today is all about you</span>
            <h1>
              <span>Happy</span>
              <strong><span className="hero-birthday-word">Birthday</span></strong>
              <em>{birthday.girlfriendName}</em>
            </h1>
            <p>{birthday.heroMessage}</p>
            <a className="primary-button" href="#memories">
              Let’s celebrate <Heart size={17} fill="currentColor" />
            </a>
            <span className="hero-aside">A little page made with a lot of love</span>
          </motion.div>

          <motion.div
            className="hero-portrait-wrap"
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            <div className="portrait-halo" />
            <div className="portrait-frame">
              <span className="portrait-tape" />
              <img src="/images/birthday-girl.jpg" alt="The birthday girl in a heart-decorated selfie" />
              <span className="portrait-caption">My favorite person ♡</span>
            </div>
            <span className="portrait-doodle doodle-heart">♡</span>
            <span className="portrait-doodle doodle-flower">✿</span>
          </motion.div>
        </div>

        <a className="scroll-cue" href="#memories"><span /> Scroll for your surprise</a>
      </section>

      <section className="memory-section section" id="memories">
        <SectionHeading
          eyebrow="Little moments, big feelings"
          title="Our memories"
          subtitle="The sweetest story is the one we keep making together."
        />
        <div className="memory-backdrop-shape" aria-hidden="true">
          <svg viewBox="0 0 1100 900" preserveAspectRatio="none">
            <defs>
              <linearGradient id="memory-backdrop-wash" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f7eaff" stopOpacity=".94" />
                <stop offset=".52" stopColor="#d6b8eb" stopOpacity=".82" />
                <stop offset="1" stopColor="#f8d1e6" stopOpacity=".92" />
              </linearGradient>
            </defs>
            <path
              d="M132 118C225 55 320 111 408 101c93-11 147-67 247-26 91 37 104 104 194 127 89 23 140 86 100 157-37 66 18 115-27 182-46 68-126 47-205 97-91 57-141 136-240 101-83-29-129 25-213-18-79-40-51-111-104-168-56-60-6-111-36-177-33-72-71-203 8-258Z"
              fill="url(#memory-backdrop-wash)"
              stroke="rgba(255,255,255,.62)"
              strokeWidth="3"
            />
          </svg>
        </div>
        <div className="memory-grid">
          {memories.map((memory, index) => (
            <motion.article
              className={`memory-card tone-${memory.tone}`}
              key={memory.title}
              initial={{ opacity: 0, y: 26, rotate: index % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: (index % 4) * 0.07, duration: 0.6, ease: 'easeOut' }}
              tabIndex={0}
            >
              <div className={`polaroid-photo sticker-${index % 4}`}>
                <img
                  src={memory.image}
                  alt={memory.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: memory.objectPosition }}
                />
                <span className="photo-sticker" aria-hidden="true">
                  <Heart size={15} fill="currentColor" />
                </span>
              </div>
              <div className="memory-copy">
                <span className="memory-date"><span aria-hidden="true">{memory.symbol}</span> {memory.date}</span>
                <h3>{memory.title}</h3>
                <p>{memory.caption}</p>
              </div>
              <div className="memory-reveal">{memory.note}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="childhood-section section" id="childhood">
        <SectionHeading
          eyebrow="A little look back"
          title="Your childhood"
          subtitle="Two little snapshots, and a lifetime of happy memories tucked inside them."
        />
        <div className="childhood-card">
          <div className="childhood-photos" aria-label="Childhood photographs">
            <figure className="childhood-photo childhood-photo-one">
              <span className="childhood-tape" aria-hidden="true" />
              <img
                src="/images/childhood/childhood-01.webp"
                alt="Her as a little girl, holding a flower in the garden"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Little garden days <span aria-hidden="true">♡</span></figcaption>
            </figure>
            <figure className="childhood-photo childhood-photo-two">
              <span className="childhood-tape" aria-hidden="true" />
              <img
                src="/images/childhood/childhood-02.webp"
                alt="A childhood mirror selfie in a little black dress"
                loading="lazy"
                decoding="async"
              />
              <figcaption>A moment to remember <span aria-hidden="true">✦</span></figcaption>
            </figure>
            <span className="childhood-doodle" aria-hidden="true">✿</span>
          </div>
          <div className="childhood-copy">
            <span className="mini-label">A little note to your younger self</span>
            <h3>That happy little girl is still inside you.</h3>
            <p>
              You’ve always had a happy light about you, and you still do. Looking at these photos
              feels like a little time machine—the flowers, the curious eyes, and the carefree days
              when every small thing could become a story. Those memories are yours to keep, and that
              joyful little girl is still part of the wonderful woman you are today.
            </p>
            <blockquote className="childhood-quote">
              <p>
                Dear little you: keep finding wonder in the flowers, dreaming your big dreams, and
                holding on to that happy heart. One day you’ll miss these carefree days, but you’ll
                carry their laughter with you wherever life takes you.
              </p>
              <cite>With love, from the you of today</cite>
            </blockquote>
            <span className="handwritten">You still make every day brighter ♡</span>
          </div>
        </div>
      </section>

      <section className="reasons-section section" id="us">
        <SectionHeading
          eyebrow="My favorite kind of us"
          title="Little things I adore"
          subtitle="Tap a heart for a tiny reminder of why you make my world feel brighter."
        />
        <div className="reason-grid">
          {loveReasons.map((reason, index) => (
            <motion.button
              type="button"
              className={`reason-card ${activeReason === index ? 'active' : ''}`}
              key={reason.title}
              onClick={() => setActiveReason(activeReason === index ? null : index)}
              aria-expanded={activeReason === index}
              whileHover={prefersReducedMotion ? undefined : {
                y: -7,
                scale: 1.02,
                rotate: index % 2 ? 0.45 : -0.45,
                transition: { duration: 0.2, delay: 0 },
              }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98, transition: { duration: 0.1, delay: 0 } }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.94, rotate: index % 2 ? 1 : -1 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: prefersReducedMotion ? 0 : index * 0.08,
                duration: prefersReducedMotion ? 0 : 0.6,
                ease: 'easeOut',
              }}
            >
              <span className="reason-doodle" aria-hidden="true">{reasonDoodles[index]}</span>
              <span className="reason-number">0{index + 1}</span>
              <Heart className="reason-heart" size={19} fill="currentColor" />
              <AnimatePresence>
                {activeReason === index && (
                  <motion.span
                    className="reason-heart-burst"
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.35 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.5 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                  >
                    <span>♡</span><span>✧</span><span>♡</span>
                  </motion.span>
                )}
              </AnimatePresence>
              <h3>{reason.title}</h3>
              <AnimatePresence>
                {activeReason === index && (
                  <motion.p
                    id={`reason-${index}-details`}
                    initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                  >
                    {reason.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="party-section section" id="party">
        <div className="party-glow" aria-hidden="true" />
        <div className="party-confetti" aria-hidden="true">
          <span>✦</span><span>✧</span><span>♡</span><span>✿</span><span>✦</span>
          <span>✧</span><span>♡</span><span>✦</span><span>✿</span><span>✧</span>
        </div>
        <SectionHeading
          eyebrow="Twenty-two candles, one amazing you"
          title="Cheers to 22!"
          subtitle="A little extra sparkle for your 22nd birthday — make a wish, save me a slice, and let’s celebrate you."
        />
        <div className="party-details">
          <div className="party-art">
            <span className="party-balloon party-balloon-pink" aria-hidden="true" />
            <span className="party-balloon party-balloon-lilac" aria-hidden="true" />
            <span className="party-balloon party-balloon-peach" aria-hidden="true" />
            <span className="party-star party-star-one" aria-hidden="true">✦</span>
            <span className="party-star party-star-two" aria-hidden="true">✧</span>
            <span className="party-star party-star-three" aria-hidden="true">♡</span>
            <div className={`cake-scene ${candlesBlown ? 'candles-blown' : ''} ${blowEffect ? 'blow-effect' : ''}`}>
              <img
                className="realistic-cake"
                src="/images/lily-birthday-cake.webp"
                alt="Pink-and-white birthday cake decorated with a large pink lily and the words Happy Birthday and Love"
                loading="lazy"
                decoding="async"
              />
              <img className="gold-candles" src="/images/gold-candles.png" alt="" />
              <span className="candle-flames" aria-hidden="true">
                <i /><i /><i /><i /><i />
              </span>
              <span className="candle-smoke" aria-hidden="true">
                <i /><i /><i /><i /><i />
              </span>
              <span className="wind-gust" aria-hidden="true"><i /><i /><i /></span>
              <span className="cake-glint" aria-hidden="true">✦</span>
            </div>
            <button
              className="candle-control"
              type="button"
              onClick={candlesBlown ? () => setCandlesBlown(false) : blowOutCandles}
              aria-pressed={candlesBlown}
            >
              {candlesBlown ? <RotateCcw size={16} /> : <Wind size={17} />}
              {candlesBlown ? 'Light the candles again' : 'Make a wish & blow'}
            </button>
            <p className="birthday-tune-note" aria-live="polite">
              <Music2 size={14} />
              {birthdayTuneError || 'Blow out the candles to hear a little birthday tune'}
            </p>
          </div>
          <div className="party-message">
            <span className="party-icon"><PartyPopper size={22} /></span>
            <span className="birthday-age">22 & fabulous <Sparkles size={14} /></span>
            <h3>Make a wish, birthday girl!</h3>
            <p>
              Today we’re celebrating 22 wonderful years of you: the girl who fills every room with
              happiness and makes ordinary days feel like a party. May this next chapter bring you
              all the laughter, love, and lovely surprises your heart can hold.
            </p>
            <a className="party-link" href="#gifts">There’s more waiting below <ArrowUp size={15} /></a>
          </div>
        </div>
      </section>

      <section className="letter-section section" id="letter">
        <SectionHeading eyebrow="A little love note" title="Words from my heart" />
        <div className="letter-scrapbook-decor" aria-hidden="true">
          <span className="letter-sticker letter-sticker-note">
            <span>💌</span><small>just for you</small>
          </span>
          <span className="letter-sticker letter-sticker-flower">🌷</span>
          <span className="letter-sticker letter-sticker-heart">💖</span>
          <span className="letter-doodle letter-doodle-xoxo">xoxo ♡</span>
          <span className="letter-doodle letter-doodle-sparkles">✦ ✧</span>
          <svg className="letter-doodle-trail" viewBox="0 0 190 150">
            <path d="M12 128C48 92 19 64 63 58s48 35 77 13S145 22 179 18" />
            <path d="m167 13 13 5-9 10" />
          </svg>
        </div>
        <div className={`envelope-stage ${letterOpen ? 'open' : ''}`}>
          <motion.button
            className={`envelope ${letterOpen ? 'open' : ''}`}
            type="button"
            onClick={() => setLetterOpen((value) => !value)}
            aria-label={letterOpen ? 'Close love letter' : 'Open love letter'}
            whileTap={{ scale: 0.98 }}
          >
            <span className="envelope-back" />
            <span className="letter-peek"><Heart size={20} fill="currentColor" /></span>
            <span className="envelope-front" />
            <span className="envelope-stamp" aria-hidden="true">✿</span>
            <span className="envelope-address" aria-hidden="true">
              For my Ladduu <small>sealed with love</small>
            </span>
            <span className="envelope-flap" />
            <span className="wax-seal"><Heart size={18} fill="currentColor" /></span>
          </motion.button>
          <AnimatePresence>
            {letterOpen && (
              <motion.article
                className="love-letter"
                aria-label="A pink floral love letter to Ladduu"
                initial={{ opacity: 0, y: 70, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 100, damping: 18, delay: 0.2 }}
              >
                <span className="letter-template-heart" aria-hidden="true">♥</span>
                <div className="letter-template-heading">
                  <h3>For my Ladduu ♡</h3>
                </div>
                <div className="letter-template-copy">
                  <p className="letter-greeting">My Laddu,</p>
                  <p>{birthday.letter.note}</p>
                  {birthday.letter.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <div className="letter-template-signoff">
                  <span>{birthday.letter.closing}</span>
                  <strong>{birthday.letter.signature}</strong>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
          {letterOpen && (
            <button className="fold-letter" type="button" onClick={() => setLetterOpen(false)}>
              Fold the letter
            </button>
          )}
          {!letterOpen && <p className="tap-letter"><Mail size={15} /> Tap the seal to open</p>}
        </div>
      </section>

      <section className="gift-section section" id="gifts">
        <SectionHeading
          eyebrow="A promise I want to keep forever"
          title="A gift for our forever"
          subtitle="My loyalty, a ring made just for you, and one question close to my heart."
        />
        <div className="gift-glitter" aria-hidden="true">
          {['✦', '✧', '♡', '✦', '✧', '💖', '✦', '◇', '✧', '♡', '✦', '✨'].map((sparkle, index) => (
            <span
              key={index}
              style={
                {
                  '--x': `${(index * 29 + 7) % 96}%`,
                  '--delay': `${-index * 1.15}s`,
                  '--duration': `${9 + (index % 4) * 1.5}s`,
                  '--drift': `${((index % 5) - 2) * 18}px`,
                } as CSSProperties
              }
            >
              {sparkle}
            </span>
          ))}
        </div>
        <div className="gift-doodles" aria-hidden="true">
          <span className="gift-side-sticker gift-side-sticker-heart">💝</span>
          <span className="gift-side-sticker gift-side-sticker-diamond">💎</span>
          <span className="gift-side-sticker gift-side-sticker-sparkle">✨</span>
          <span className="gift-handwritten-doodle">forever &amp; always ♡</span>
          <svg className="gift-doodle-trail" viewBox="0 0 220 140">
            <path d="M8 116C42 58 76 129 111 74s62-30 98-65" />
            <path d="m192 10 18-3-7 17" />
          </svg>
        </div>
        <div className="gift-stage">
          <div className="gift-decoration" aria-hidden="true"><Star /><span>♡</span><Sparkles /></div>
          <motion.button
            className={`gift-box ${giftOpen ? 'opened' : ''}`}
            type="button"
            onClick={() => setGiftOpen((value) => !value)}
            aria-label={giftOpen ? 'Close your birthday gift' : 'Open your birthday gift'}
            aria-expanded={giftOpen}
          >
            <span className="gift-lid" />
            <span className="gift-ribbon-v" />
            <span className="gift-ribbon-h" />
            <span className="gift-bow-tail gift-bow-tail-left" />
            <span className="gift-bow-tail gift-bow-tail-right" />
            <span className="gift-bow bow-left" />
            <span className="gift-bow bow-right" />
            <span className="gift-bow-knot" />
            <span className="gift-body" />
            <span className="gift-badge"><Gift size={20} /></span>
          </motion.button>
          {giftOpen && (
            <div className="gift-burst" aria-hidden="true">
              <span
                className="gift-burst-item gift-burst-sticker gift-burst-stitch"
                style={
                  {
                    '--burst-x': 'clamp(-350px, -30vw, -112px)',
                    '--burst-y': '-258px',
                    '--burst-rotation': '-12deg',
                    '--burst-delay': '0s',
                  } as CSSProperties
                }
              >
                <img src="/images/gift-stitch.webp" alt="" />
              </span>
              <span
                className="gift-burst-item gift-burst-sticker gift-burst-lily"
                style={
                  {
                    '--burst-x': 'clamp(112px, 30vw, 350px)',
                    '--burst-y': '-258px',
                    '--burst-rotation': '11deg',
                    '--burst-delay': '.08s',
                  } as CSSProperties
                }
              >
                <img src="/images/gift-lilies.webp" alt="" />
              </span>
              <span
                className="gift-burst-item gift-burst-heart"
                style={
                  {
                    '--burst-x': 'clamp(-280px, -24vw, -110px)',
                    '--burst-y': '-286px',
                    '--burst-rotation': '-16deg',
                    '--burst-delay': '.14s',
                  } as CSSProperties
                }
              >
                🤍
              </span>
              <span
                className="gift-burst-item gift-burst-heart"
                style={
                  {
                    '--burst-x': 'clamp(110px, 24vw, 280px)',
                    '--burst-y': '-310px',
                    '--burst-rotation': '14deg',
                    '--burst-delay': '.2s',
                  } as CSSProperties
                }
              >
                🤍
              </span>
            </div>
          )}
          <AnimatePresence>
            {giftOpen && (
              <motion.div
                className="proposal-banner"
                id="proposal-banner"
                aria-label="A promise and a marriage proposal"
                initial={{ opacity: 0, scale: 0.75, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 110, damping: 14 }}
              >
                <svg className="proposal-ring" viewBox="0 0 160 160" role="img" aria-labelledby="proposal-ring-title">
                  <title id="proposal-ring-title">A unique rose-gold diamond ring with a lily-inspired setting</title>
                  <defs>
                    <linearGradient id="proposal-gold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#fff0b5" />
                      <stop offset=".48" stopColor="#d99549" />
                      <stop offset="1" stopColor="#fff1c8" />
                    </linearGradient>
                    <linearGradient id="proposal-diamond" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#fff" />
                      <stop offset=".5" stopColor="#c9f3ff" />
                      <stop offset="1" stopColor="#edb4d2" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="80" cy="111" rx="43" ry="26" fill="none" stroke="url(#proposal-gold)" strokeWidth="11" transform="rotate(-14 80 111)" />
                  <ellipse cx="80" cy="111" rx="43" ry="26" fill="none" stroke="#fff5dd" strokeOpacity=".8" strokeWidth="2" transform="rotate(-14 80 111)" />
                  <path d="M80 84C64 70 53 60 59 49c11 1 19 13 21 28 2-17 10-29 21-28 6 11-5 21-21 35Z" fill="#e991b7" stroke="#be5d8a" strokeWidth="2" />
                  <path d="M80 76C67 66 64 58 68 51c6 4 10 11 12 20 2-9 6-16 12-20 4 7 1 15-12 25Z" fill="url(#proposal-diamond)" stroke="#fff" strokeWidth="2" />
                  <path d="m80 24 24 23-24 34-24-34Z" fill="url(#proposal-diamond)" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
                  <path d="M80 24v57M56 47h48M56 47l24 10 24-10M68 35l12 22 12-22" fill="none" stroke="#92bbd4" strokeWidth="2" />
                  <circle cx="48" cy="67" r="5" fill="#d9f7ff" stroke="#fff" strokeWidth="2" />
                  <circle cx="112" cy="67" r="5" fill="#d9f7ff" stroke="#fff" strokeWidth="2" />
                  <path d="m119 36 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#fff" />
                  <path d="M58 90 47 84m55 6 11-6M66 98l-8-4m36 4 8-4" stroke="#fff4dd" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <span className="proposal-ring-glint" aria-hidden="true">✦</span>
                <span className="proposal-kicker">My promise to you</span>
                <h3>My loyalty, always</h3>
                <p>{birthday.loyaltyPromise}</p>
                <span className="proposal-divider" aria-hidden="true">✦　♡　✦</span>
                <h2>Will you marry me?</h2>
                <span className="proposal-caption">My heart, my future, my forever—yours.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="gift-prompt">
          <CakeSlice size={17} />
          {giftOpen ? 'A promise, a ring, and a question from my heart' : 'Open your present to discover my promise'}
        </div>
        <a className="lily-surprise-link" href="/lilies.html">
          <Sparkles size={17} aria-hidden="true" />
          A little surprise
        </a>
      </section>

      <section className="final-section" id="final-moment">
        <div className="final-confetti" aria-hidden="true"><span>✦</span><span>♡</span><span>✧</span><span>♥</span></div>
        <motion.div
          className="final-copy"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">The best is still ahead</span>
          <p>{birthday.finalMessage}</p>
          <h2>Happy Birthday, {birthday.girlfriendName} <Heart size={29} fill="currentColor" /></h2>
          <a href="#home">Back to the top <ArrowUp size={15} /></a>
        </motion.div>
      </section>

      <aside className={`floating-song-player ${bluePlaying ? 'is-playing' : ''}`} aria-label="Memory soundtrack">
        <button
          className="floating-song-toggle"
          type="button"
          onClick={() => void toggleBlueTrack()}
          aria-label={bluePlaying ? 'Pause Blue by Yung Kai' : 'Play Blue by Yung Kai'}
          aria-pressed={bluePlaying}
        >
          {bluePlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
        <span className="floating-song-copy">
          <span className="floating-song-title">Blue</span>
          <span className="floating-song-artist">Yung Kai</span>
        </span>
        <span className="floating-song-equalizer" aria-hidden="true"><i /><i /><i /><i /></span>
        <audio
          ref={blueAudio}
          className="floating-song-audio"
          src="/audio/blue-yung-kai.mp3"
          preload="none"
          onPlay={() => {
            setBluePlaying(true)
            setBlueAudioError('')
          }}
          onPause={() => setBluePlaying(false)}
          onEnded={() => setBluePlaying(false)}
          onError={() => {
            setBluePlaying(false)
            setBlueAudioError('Blue could not be loaded. Check the MP3 in public/audio.')
          }}
        />
        {blueAudioError && <span className="floating-song-error" role="status">{blueAudioError}</span>}
      </aside>

      <AnimatePresence>
        {showTop && (
          <motion.button
            className="back-to-top"
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
