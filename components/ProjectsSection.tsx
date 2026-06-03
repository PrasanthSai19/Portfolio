'use client'
import styles from './ProjectsSection.module.css'

const projects = [
  {
    num: '01',
    title: 'End-to-End Cypress Automation Framework',
    sub: 'Bread Financial',
    body: 'Modular Cypress framework (JavaScript) built from scratch using Page Object Model and custom command abstraction. 150+ test cases across web UI workflows. Integrated with Jenkins CI + Slack failure notifications.',
    tags: ['Cypress','JavaScript','POM','Jenkins','Slack','ServiceNow ATF','CI/CD']
  },
  {
    num: '02',
    title: 'Java-Selenium-Cucumber BDD Framework',
    sub: 'Cognizant',
    body: 'Scalable BDD framework using Java 11, Selenium 4, Cucumber, and TestNG with parallel execution support — reducing suite runtime by 40%. Data-driven testing via Apache POI with Allure HTML reports.',
    tags: ['Java','Selenium 4','Cucumber','TestNG','Apache POI','Allure','BDD']
  },
  {
    num: '03',
    title: 'API Test Automation Suite',
    sub: 'RestAssured + Postman',
    body: '80+ automated API tests validating CRUD operations, OAuth 2.0, JWT auth, and contract testing for backend microservices. Postman collections with Newman CLI integrated into CI for smoke runs post-deployment.',
    tags: ['RestAssured','Postman','Newman','OAuth 2.0','JWT','Contract Testing']
  },
  {
    num: '04',
    title: 'Performance Testing — Financial App',
    sub: 'JMeter',
    body: 'Load, stress, and spike test plans for a high-traffic financial web application simulating 500+ concurrent users. Identified 3 critical performance bottlenecks; collaborated on fixes improving response time by 28%.',
    tags: ['JMeter','Load Testing','Stress Testing','Spike Testing','Performance']
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.eyebrow}>Projects</div>
        <h2 className={styles.heading}>What I&apos;ve <em>built</em></h2>
        <div className={styles.grid}>
          {projects.map(p => (
            <div key={p.num} className={styles.card}>
              <div className={styles.cardNum}>{p.num}</div>
              <div className={styles.cardSub}>{p.sub}</div>
              <div className={styles.cardTitle}>{p.title}</div>
              <p className={styles.cardBody}>{p.body}</p>
              <div className={styles.tags}>
                {p.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
