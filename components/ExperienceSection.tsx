'use client'
import styles from './ExperienceSection.module.css'

const exp = [
  {
    company: 'Bread Financial',
    period: 'Dec 2024 — Present',
    role: 'Software Development Engineer in Test',
    bullets: [
      { h: 'Architected a Cypress automation framework from scratch', r: ' for a Fintech web application, reducing manual testing effort by 45% and enabling deployment confidence across 3 release environments.' },
      { h: 'Built and maintained automated test scripts', r: ' for ServiceNow Incident and Problem Management modules using ATF, eliminating 50% of repetitive manual validation each sprint.' },
      { h: 'Reduced regression testing time by 60%', r: ' by designing modular, reusable test suites integrated directly into the CI/CD pipeline for continuous feedback.' },
      { h: 'Achieved 95% test suite stability', r: ' leveraging Cypress auto-waiting and synchronization strategies, reducing flaky tests from ~20% to under 5% within 8 weeks.' },
      { h: 'Uncovered 15+ critical edge-case bugs', r: ' via structured exploratory testing before production go-live, preventing customer-impacting incidents.' },
    ]
  },
  {
    company: 'Cognizant Technology Solutions',
    period: 'Jun 2022 — Nov 2024',
    role: 'Software Test Engineer',
    bullets: [
      { h: 'Designed a custom BDD automation framework', r: ' using Java, Selenium WebDriver, and Cucumber for a large-scale enterprise app, scaling automation coverage from 45% to 75% in 6 months.' },
      { h: 'Developed comprehensive API test suites using RestAssured', r: ' covering response payloads, HTTP status codes, auth flows, and business rules — improving service integration confidence.' },
      { h: 'Built a real-time test reporting dashboard using Allure Reports', r: ', reducing post-execution analysis time by 60% with live pass/fail trends and defect traceability.' },
      { h: 'Improved build stability from 65% to 90%', r: ' through continuous suite maintenance, flaky test analysis, and systematic test data management.' },
      { h: 'Mentored 2 junior QA engineers', r: ' on Selenium framework best practices, POM design patterns, and effective test case writing — accelerating their onboarding by 4 weeks.' },
    ]
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience">
      <div className={styles.section}>
        <div className={styles.eyebrow}>Experience</div>
        <h2 className={styles.heading}>Where I&apos;ve <em>made impact</em></h2>
        <div className={styles.timeline}>
          {exp.map(e => (
            <div key={e.company} className={styles.entry}>
              <div className={styles.entryLeft}>
                <div className={styles.company}>{e.company}</div>
                <div className={styles.period}>{e.period}</div>
              </div>
              <div className={styles.entryRight}>
                <div className={styles.dot} />
                <div className={styles.role}>{e.role}</div>
                <ul className={styles.bullets}>
                  {e.bullets.map((b, i) => (
                    <li key={i} className={styles.bullet}>
                      <span><span className={styles.bulletHighlight}>{b.h}</span>{b.r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
