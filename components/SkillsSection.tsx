'use client'
import styles from './SkillsSection.module.css'

const cats = [
  {
    icon: '⚡',
    title: 'Test Automation',
    tags: [
      {t:'Cypress',p:true},{t:'Selenium WebDriver',p:true},{t:'Playwright',p:true},
      {t:'TestNG'},{t:'JUnit'},{t:'Cucumber/BDD'}
    ]
  },
  {
    icon: '🔗',
    title: 'API Testing',
    tags: [
      {t:'RestAssured',p:true},{t:'Postman',p:true},{t:'Karate'},
      {t:'JSON/XML Validation'},{t:'OAuth 2.0'},{t:'JWT'},{t:'Newman CLI'}
    ]
  },
  {
    icon: '⚙️',
    title: 'CI/CD & DevOps',
    tags: [
      {t:'Jenkins',p:true},{t:'GitHub Actions',p:true},{t:'Git/GitHub'},
      {t:'Docker (basic)'},{t:'Slack Integration'},{t:'Pipeline Design'}
    ]
  },
  {
    icon: '💻',
    title: 'Languages',
    tags: [
      {t:'Java',p:true},{t:'JavaScript',p:true},{t:'Python (basic)'},
      {t:'Gherkin'},{t:'JetBrains Mono'}
    ]
  },
  {
    icon: '📊',
    title: 'Reporting & Tools',
    tags: [
      {t:'Allure Reports',p:true},{t:'ExtentReports'},{t:'TestRail'},
      {t:'Zephyr Scale'},{t:'JIRA'},{t:'Confluence'},{t:'ServiceNow ATF'}
    ]
  },
  {
    icon: '🏋️',
    title: 'Performance & Methods',
    tags: [
      {t:'JMeter',p:true},{t:'Agile/Scrum'},{t:'Shift-Left Testing'},
      {t:'BDD / POM'},{t:'Risk-Based Testing'},{t:'STLC'}
    ]
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.eyebrow}>Technical Skills</div>
        <h2 className={styles.heading}>Full-spectrum <em>QA engineering</em></h2>
        <div className={styles.grid}>
          {cats.map(c => (
            <div key={c.title} className={styles.category}>
              <div className={styles.catIcon}>{c.icon}</div>
              <div className={styles.catTitle}>{c.title}</div>
              <div className={styles.tags}>
                {c.tags.map(t => (
                  <span key={t.t} className={`${styles.tag} ${t.p ? styles.tagPrimary : ''}`}>{t.t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
