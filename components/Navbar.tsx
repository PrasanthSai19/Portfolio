'use client'
import { useEffect, useState } from 'react'
import styles from './Navbar.module.css'

const links = ['About','Skills','Experience','Projects','Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
  }

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo} onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>
        <span className={styles.logoMono}>{'<'}</span>
        <span>PS</span>
        <span className={styles.logoMono}>{'/>'}</span>
      </div>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l}>
            <button className={`${styles.link} ${active===l?styles.active:''}`} onClick={()=>scrollTo(l)}>
              {l}
            </button>
          </li>
        ))}
      </ul>
      <a href="mailto:prashanthsai7889@gmail.com" className={styles.cta}>
        Hire Me
      </a>
    </nav>
  )
}
