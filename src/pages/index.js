import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import Layout from '@theme/Layout';

import FloorpLogo from '@site/static/img/favicon.png';
import styles from './index.module.css';

const quickLinks = [
    {
        to: '/docs/installation',
        icon: 'fa-solid fa-download',
        title: <Translate>Install Floorp</Translate>,
        description: <Translate>Set up Floorp on your desktop operating system.</Translate>,
    },
    {
        to: '/docs/features',
        icon: 'fa-solid fa-layer-group',
        title: <Translate>Explore features</Translate>,
        description: <Translate>Learn how workspaces, tab layouts, and customization work.</Translate>,
    },
    {
        to: '/docs/other/faq',
        icon: 'fa-solid fa-circle-question',
        title: <Translate>Get support</Translate>,
        description: <Translate>Find answers to common questions and known issues.</Translate>,
    },
];

function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroGrid}>
                <div className={styles.heroCopy}>
                    <span className={styles.eyebrow}>
                        <span className={styles.eyebrowDot} aria-hidden="true" />
                        <Translate>Official Floorp documentation</Translate>
                    </span>
                    <h1 className={styles.title}>
                        <Translate>Floorp Docs</Translate>
                    </h1>
                    <p className={styles.subtitle}>
                        <Translate>Guides for installing, customizing, and troubleshooting Floorp Browser.</Translate>
                    </p>
                    <div className={styles.actions}>
                        <Link className={styles.primaryAction} to="/docs">
                            <Translate>Get Started</Translate>
                        </Link>
                        <Link className={styles.secondaryAction} href="https://floorp.app">
                            <Translate>Floorp Website</Translate>
                            <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </div>
                <div className={styles.logoPanel} aria-hidden="true">
                    <div className={styles.logoGlow} />
                    <img src={FloorpLogo} alt="" className={styles.logo} />
                </div>
            </div>
        </section>
    );
}

function QuickLinks() {
    return (
        <section className={styles.quickLinks}>
            {quickLinks.map((link) => (
                <Link className={styles.quickCard} to={link.to} key={link.to}>
                    <span className={styles.quickCardIcon}>
                        <i className={link.icon} aria-hidden="true" />
                    </span>
                    <span className={styles.quickCardBody}>
                        <span className={styles.quickCardTitle}>{link.title}</span>
                        <span className={styles.quickCardDescription}>{link.description}</span>
                    </span>
                    <span className={styles.quickCardArrow} aria-hidden="true">→</span>
                </Link>
            ))}
        </section>
    );
}

export default function Home() {
    return (
        <Layout noFooter={true}>
            <div className={styles.landing}>
                <Hero />
                <QuickLinks />
            </div>
        </Layout>
    );
}
