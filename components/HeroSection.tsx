'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import styles from './HeroSection.module.css'

const CinematicLayer = dynamic(() => import('./CinematicLayer'), { ssr: false })

const MuteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/>
    <line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
)

const UnmuteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
  </svg>
)

export default function HeroSection() {
  const heroRef    = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef<HTMLDivElement>(null)
  const fgVideoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted]         = useState(false)
  const [soundHint, setSoundHint] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.4 })
    tl.fromTo(heroRef.current, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.out' })
      .to(contentRef.current, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' }, '-=0.5')
      .to(scrollRef.current,  { opacity: 1, duration: 0.8 }, '-=0.2')
    const t = setTimeout(() => setSoundHint(false), 5000)
    return () => { tl.kill(); clearTimeout(t) }
  }, [])

  // Ensure video plays with sound on mount
  useEffect(() => {
    const v = fgVideoRef.current
    if (!v) return
    v.muted = false
    v.play().catch(() => {
      // Autoplay with sound may be blocked by browser; fall back to muted
      v.muted = true
      setMuted(true)
      v.play().catch(() => {})
    })
  }, [])

  const toggleMute = useCallback(() => {
    const v = fgVideoRef.current
    if (!v) return
    const next = !muted
    v.muted = next
    if (!next) {
      // browsers require user gesture — play with sound
      v.play().catch(() => {})
    }
    setMuted(next)
    setSoundHint(false)
  }, [muted])

  const scrollToAbout = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={heroRef} className={styles.hero} style={{ opacity: 0 }}>
      {/* Ambient blurred BG — always silent */}
      <video className={styles.ambientBg} src="/hero.mp4" autoPlay loop muted playsInline />

      <CinematicLayer />
      <div className={styles.gradLeft} />
      <div className={styles.gradBottom} />
      <div className={styles.gradTop} />
      <div className={styles.warmGlow} />

      {/* Foreground video — muted toggled by button */}
      <div className={styles.videoWrap}>
        <video
          ref={fgVideoRef}
          className={styles.fgVideo}
          src="/hero.mp4"
          autoPlay
          loop
          playsInline
        />
      </div>

      {/* Tap-for-sound hint badge */}
      <div className={`${styles.soundBadge} ${!soundHint ? styles.badgeHidden : ''}`} onClick={toggleMute}>
        <div className={styles.soundDot} />
        <span className={styles.soundText}>Tap for sound</span>
      </div>

      {/* Mute / Unmute button — bottom right */}
      <button
        className={`${styles.muteBtn} ${!muted ? styles.muteBtnActive : ''}`}
        onClick={toggleMute}
        aria-label={muted ? 'Unmute video' : 'Mute video'}
        title={muted ? 'Unmute' : 'Mute'}
      >
        {muted ? <MuteIcon /> : <UnmuteIcon />}
        <span className={styles.muteBtnLabel}>{muted ? 'Sound Off' : 'Sound On'}</span>
      </button>

      {/* Main content */}
      <div ref={contentRef} className={styles.content} style={{ opacity: 0, transform: 'translateY(30px)' }}>
        <div className={styles.available}>
          <div className={styles.dot} />
          Available for opportunities
        </div>
        <div className={styles.tagline}>SDET</div>
        <div className={styles.nameFirst}>Prasanth</div>
        <div className={styles.nameLast}>Sai</div>
        <p className={styles.role}>
          Building <span className={styles.roleHighlight}>scalable automation frameworks</span> that eliminate bottlenecks,
          accelerate releases, and own quality across the full SDLC — from Cypress to Playwright to CI/CD pipelines.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statNum}>4+</div>
            <div className={styles.statLabel}>Years Experience</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNum}>60%</div>
            <div className={styles.statLabel}>Regression Reduction</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNum}>75%</div>
            <div className={styles.statLabel}>Automation Coverage</div>
          </div>
        </div>
        <div className={styles.ctas}>
          <button className={styles.ctaPrimary} onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}>
            View Experience
          </button>
          <a href="mailto:prashanthsai7889@gmail.com" className={styles.ctaSecondary} style={{ display: 'flex', alignItems: 'center' }}>
            Get in Touch
          </a>
        </div>
      </div>

      <div ref={scrollRef} className={styles.scrollInd} style={{ opacity: 0 }} onClick={scrollToAbout}>
        <span className={styles.scrollLabel}>Scroll</span>
        <div className={styles.scrollLine}><div className={styles.scrollPulse} /></div>
      </div>
    </section>
  )
}
