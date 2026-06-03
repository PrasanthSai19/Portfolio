'use client'
import styles from './AboutSection.module.css'

const metrics = [
  { num: '60%', label: 'Regression Cycle Reduction' },
  { num: '95%', label: 'Test Suite Stability at Bread Financial' },
  { num: '200+', label: 'Automated High-Priority Test Cases' },
  { num: '4wks', label: 'Onboarding Accelerated for Junior QAs' },
]

export default function AboutSection() {
  return (
    <section id="about">
      <div className={styles.section}>
        <div>
          <div className={styles.eyebrow}>About Me</div>
          <h2 className={styles.heading}>
            Engineering <em>quality</em><br />at every layer
          </h2>
          <p className={styles.body}>
            I&apos;m a results-driven SDET with 4+ years of experience architecting scalable test automation frameworks across
            Fintech and enterprise SaaS domains. My work spans the full SDLC — from shift-left testing strategies
            to production release pipelines.
          </p>
          <p className={styles.body}>
            Currently at <strong style={{color:'var(--off-white)'}}>Bread Financial</strong>, I&apos;ve built Cypress frameworks
            from scratch, integrated CI/CD pipelines, and eliminated flaky tests — driving real deployment confidence
            across 3 release environments.
          </p>
          <div className={styles.links}>
            <a href="https://linkedin.com" target="_blank" className={styles.socialLink}>
              ↗ LinkedIn
            </a>
            <a href="https://github.com" target="_blank" className={styles.socialLink}>
              ↗ GitHub
            </a>
            <a href="mailto:prashanthsai7889@gmail.com" className={styles.socialLink}>
              ✉ Email
            </a>
          </div>
        </div>
        <div className={styles.metricsGrid}>
          {metrics.map(m => (
            <div key={m.num} className={styles.metricCard}>
              <div className={styles.metricNum}>{m.num}</div>
              <div className={styles.metricLabel}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
