'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import styles from './VideoIntro.module.css'

const CinematicLayer = dynamic(() => import('./CinematicLayer'), { ssr: false })

// SVG icons
const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <path d="M2 1.5l10 5.5-10 5.5V1.5z"/>
  </svg>
)
const PauseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <rect x="2" y="1" width="4" height="12" rx="1"/>
    <rect x="8" y="1" width="4" height="12" rx="1"/>
  </svg>
)
const MuteIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 2L4 5H1v6h3l4 3V2zM11 5l4 4m0-4l-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </svg>
)
const UnmuteIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 2L4 5H1v6h3l4 3V2z"/>
    <path d="M11 5.5a3.5 3.5 0 010 5M13 3.5a6.5 6.5 0 010 9" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </svg>
)
const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M2 4l4 4 4-4"/>
  </svg>
)

export default function VideoIntro() {
  const fgVideoRef  = useRef<HTMLVideoElement>(null)
  const bgVideoRef  = useRef<HTMLVideoElement>(null)
  const heroRef     = useRef<HTMLDivElement>(null)
  const topRef      = useRef<HTMLDivElement>(null)
  const firstName   = useRef<HTMLDivElement>(null)
  const lastName    = useRef<HTMLDivElement>(null)
  const roleRef     = useRef<HTMLDivElement>(null)
  const scrollRef   = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)

  const [playing, setPlaying]         = useState(true)
  const [muted, setMuted]             = useState(false)
  const [soundHint, setSoundHint]     = useState(false)
  const nextSectionRef                = useRef<HTMLDivElement>(null)

  // Entrance GSAP animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    // Hero fade-in
    tl.fromTo(heroRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.4, ease: 'power2.out' }
    )
    // Tagline
    .to(topRef.current,
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      '-=0.8'
    )
    // First name
    .to(firstName.current,
      { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' },
      '-=0.5'
    )
    // Last name
    .to(lastName.current,
      { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' },
      '-=0.85'
    )
    // Role
    .to(roleRef.current,
      { opacity: 1, duration: 0.9, ease: 'power2.out' },
      '-=0.6'
    )
    // Controls
    .to(controlsRef.current,
      { opacity: 1, duration: 0.7, ease: 'power2.out' },
      '-=0.4'
    )
    // Scroll indicator
    .to(scrollRef.current,
      { opacity: 1, duration: 0.7, ease: 'power2.out' },
      '-=0.3'
    )

    // Sound hint: hide after 4s
    const timer = setTimeout(() => setSoundHint(false), 4000)
    return () => {
      clearTimeout(timer)
      tl.kill()
    }
  }, [])

  // Ensure videos play with sound on mount
  useEffect(() => {
    const v = fgVideoRef.current
    const b = bgVideoRef.current
    if (!v) return
    v.muted = false
    v.play().catch(() => {
      // Autoplay with sound blocked; fall back to muted
      v.muted = true
      setMuted(true)
      v.play().catch(() => {})
    })
    if (b) b.play().catch(() => {})
  }, [])

  const togglePlay = useCallback(() => {
    const v = fgVideoRef.current
    const b = bgVideoRef.current
    if (!v) return
    if (playing) {
      v.pause(); b?.pause()
    } else {
      v.play(); b?.play()
    }
    setPlaying(p => !p)
  }, [playing])

  const toggleMute = useCallback(() => {
    const v = fgVideoRef.current
    if (!v) return
    v.muted = !muted
    setMuted(m => !m)
  }, [muted])

  const scrollToNext = useCallback(() => {
    nextSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      {/* ── Hero ── */}
      <section ref={heroRef} className={styles.hero} style={{ opacity: 0 }}>

        {/* Ambient blurred bg */}
        <video
          ref={bgVideoRef}
          className={styles.ambientBg}
          src="/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />

        {/* Three.js particle layer */}
        <CinematicLayer />

        {/* Gradient overlays */}
        <div className={styles.gradTop}    />
        <div className={styles.gradBottom} />
        <div className={styles.gradLeft}   />
        <div className={styles.gradRight}  />
        <div className={styles.warmGlow}   />
        <div className={styles.blueGlow}   />

        {/* Foreground video */}
        <div className={styles.videoWrap}>
          <video
            ref={fgVideoRef}
            className={styles.fgVideo}
            src="/hero.mp4"
            autoPlay
            loop
            playsInline
            preload="auto"
          />
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Top row — tagline */}
          <div ref={topRef} className={styles.topArea} style={{ opacity: 0 }}>
            <span className={styles.tagline}>Available for new projects — 2025</span>
          </div>

          {/* Centre — name + role */}
          <div className={styles.nameArea}>
            <div ref={firstName} className={styles.firstName}>Alexander</div>
            <div ref={lastName}  className={styles.lastName}>Reeves</div>
            <div ref={roleRef}   className={styles.roleWrap} style={{ opacity: 0 }}>
              <div className={styles.divider} />
              <p className={styles.role}>
                <span className={styles.roleAccent}>Creative Developer</span>
                {' '}· Interactive Design · Motion & 3D · Brand Experiences
              </p>
            </div>
          </div>

          {/* Bottom — scroll */}
          <div className={styles.bottomArea}>
            <div ref={scrollRef} className={styles.scrollIndicator} style={{ opacity: 0 }} onClick={scrollToNext}>
              <span className={styles.scrollLabel}>Scroll</span>
              <div className={styles.scrollLine}>
                <div className={styles.scrollPulse} />
              </div>
              <ChevronIcon />
            </div>
          </div>
        </div>

        {/* Sound hint badge */}
        <div className={`${styles.soundBadge} ${!soundHint ? styles.hidden : ''}`}>
          <div className={styles.soundDot} />
          <span className={styles.soundText}>Tap for sound</span>
        </div>

        {/* Controls */}
        <div ref={controlsRef} className={styles.controls} style={{ opacity: 0 }}>
          <button
            className={styles.controlBtn}
            onClick={togglePlay}
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            className={styles.controlBtn}
            onClick={toggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            {muted ? <MuteIcon /> : <UnmuteIcon />}
          </button>
        </div>
      </section>

      {/* ── Next Section ── */}
      <section ref={nextSectionRef} className={styles.nextSection}>
        <div className={styles.nextContent}>
          <p className={styles.nextEyebrow}>Selected work</p>
          <h2 className={styles.nextHeading}>
            Crafting <em>moments</em><br />that matter
          </h2>
          <p className={styles.nextBody}>
            I design and build immersive digital experiences at the intersection
            of interaction design, motion, and cutting-edge frontend engineering.
            Every pixel intentional. Every animation purposeful.
          </p>
        </div>
      </section>
    </>
  )
}
