import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CardIcon from '@site/src/components/CardIcon';
import styles from './index.module.css';

const sections = [
  {
    title: 'About',
    icon: 'user-round',
    to: '/about',
    text: 'How I went from bench scientist to technical writer and product enablement, and why I care about responsible, AI-assisted workflows.',
  },
  {
    title: 'CV and recommendations',
    icon: 'file-user',
    to: '/cv',
    text: 'My experience, skills, and tools, and coworker recommendations pulled from LinkedIn.',
  },
  {
    title: 'Portfolio',
    icon: 'briefcase-business',
    to: '/portfolio',
    text: 'Writing samples: guides, API references, tutorials, and more.',
  },
  {
    title: 'Blog',
    icon: 'pen-line',
    to: '/blog',
    text: 'Notes on technical writing, docs tooling, and content strategy.',
  },
];

function Banner() {
  return (
    <header className={styles.banner}>
      <div className={`container ${styles.bannerInner}`}>
        <div className={styles.bannerText}>
          <p className={styles.eyebrow}>
            Senior Technical Writer | Product Enablement Content | Knowledge
            Base Manager
          </p>
          <Heading as="h1" className={styles.title}>
            Hi, I&apos;m Barbara Morach.
          </Heading>
          <p className={styles.subtitle}>
            I build and manage AI-enabled, data-driven documentation workflows
            for regulated and SaaS products.
          </p>
          <div className={styles.buttons}>
            <Link className={styles.primaryButton} to="/portfolio">
              View my portfolio
            </Link>
            <Link className={styles.secondaryButton} to="/cv">
              Read my CV
            </Link>
          </div>
          <p className={styles.pipelineNote}>
            This site is built docs-as-code.{' '}
            <Link
              className={styles.pipelineLink}
              to="/portfolio/docs-as-code-pipeline">
              See how I made it <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
        <img
          className={styles.headshot}
          src={useBaseUrl('/img/headshot.jpg')}
          alt="Barbara Morach"
          width="320"
          height="320"
        />
      </div>
    </header>
  );
}

function SectionCards() {
  return (
    <section className={styles.sections}>
      <div className="container">
        <div className={styles.grid}>
          {sections.map(({title, icon, to, text}) => (
            <Link key={title} to={to} className={styles.card}>
              <CardIcon name={icon} className={styles.cardIcon} />
              <Heading as="h2" className={styles.cardTitle}>
                {title}
              </Heading>
              <p className={styles.cardText}>{text}</p>
              <span className={styles.cardLink}>
                Go to {title} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout description="Senior Technical Writer | Product Enablement Content | Knowledge Base Manager">
      <Banner />
      <main>
        <SectionCards />
      </main>
    </Layout>
  );
}
