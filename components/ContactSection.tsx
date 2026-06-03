'use client'
import styles from './ContactSection.module.css'

export default function ContactSection() {
  return (
    <>
      <section id="contact">
        <div className={styles.section}>
          <div className={styles.eyebrow}>Contact</div>
          <h2 className={styles.heading}>
            Let&apos;s build<br /><em>something great</em>
          </h2>
          <p className={styles.sub}>
            I&apos;m open to SDET roles.
            If you&apos;re looking for someone who owns quality end-to-end — let&apos;s talk.
          </p>
          <a href="mailto:prashanthsai7889@gmail.com" className={styles.emailLink}>
            prashanthsai7889@gmail.com
          </a>
          <div className={styles.links}>
            <a href="tel:+918639321632" className={styles.link}>+91 8639321632</a>
            <a href="https://www.linkedin.com/in/g-poorna-prasanth-sai-217018185" target="_blank" className={styles.link}>↗ LinkedIn</a>
            <a href="https://github.com/PrasanthSai19/PrasanthSai19" target="_blank" className={styles.link}>↗ GitHub</a>
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <span>© 2025 </span>
        <span className={styles.footerAccent}>G Poorna Prasanth Sai</span>
        <span> · SDET · Bengaluru, India</span>
      </footer>
    </>
  )
}
