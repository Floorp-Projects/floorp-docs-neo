import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';

import FloorpLogo from '/static/img/favicon.png';

const essentialTopics = [
  {
    icon: 'fa-solid fa-download',
    title: <Translate id="home.cards.installation.title">Installation</Translate>,
    description: (
      <Translate id="home.cards.installation.description">
        Install Floorp on Windows, macOS, or Linux.
      </Translate>
    ),
    to: '/docs/installation',
  },
  {
    icon: 'fa-solid fa-compass',
    title: <Translate id="home.cards.startAndHub.title">Floorp Start and Floorp Hub</Translate>,
    description: (
      <Translate id="home.cards.startAndHub.description">
        Learn where Floorp settings and browser customization begin.
      </Translate>
    ),
    to: '/docs/features/start-and-hub',
  },
  {
    icon: 'fa-solid fa-layer-group',
    title: <Translate id="home.cards.workspaces.title">Workspaces</Translate>,
    description: (
      <Translate id="home.cards.workspaces.description">
        Group tabs by task and keep each workspace synchronized.
      </Translate>
    ),
    to: '/docs/features/workspaces',
  },
  {
    icon: 'fa-solid fa-table-columns',
    title: <Translate id="home.cards.tabBarLayout.title">Tab Bar Layout</Translate>,
    description: (
      <Translate id="home.cards.tabBarLayout.description">
        Choose horizontal or vertical tabs and configure the tab bar.
      </Translate>
    ),
    to: '/docs/features/tab-bar-layout',
  },
  {
    icon: 'fa-solid fa-rectangle-list',
    title: <Translate id="home.cards.panelSidebar.title">Panel Sidebar</Translate>,
    description: (
      <Translate id="home.cards.panelSidebar.description">
        Keep frequently used websites and tools one click away.
      </Translate>
    ),
    to: '/docs/features/panel-sidebar',
  },
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: <Translate id="home.cards.issueTracker.title">Common Issues</Translate>,
    description: (
      <Translate id="home.cards.issueTracker.description">
        Check known DRM, Flatpak, portable, and mobile limitations.
      </Translate>
    ),
    to: '/docs/issue-tracker',
  },
];

function DocsLabels() {
  return (
    <div className="sp_container">
      <div className="left-section">
        <h1>
          <Translate>Floorp Docs</Translate>
        </h1>
        <p><Translate>Do you have any questions?</Translate></p>
        <div className="buttons">
          <Link className="get-started" to="/docs">
            <Translate>Get Started</Translate>
          </Link>
          <Link className="open-website" to="https://floorp.app">
            <Translate>Floorp Website</Translate>
          </Link>
        </div>
      </div>
      <div className="right-section">
        <img src={FloorpLogo} alt="Floorp Logo" className="logo" />
      </div>
    </div>
  );
}

function EssentialTopics() {
  return (
    <section className="essential-topics" aria-labelledby="essential-topics-title">
      <h2 id="essential-topics-title">
        <Translate id="home.essentialTopics.title">Essential guides</Translate>
      </h2>
      <div className="essential-topics__grid">
        {essentialTopics.map((topic) => (
          <Link className="topic-card" to={topic.to} key={topic.to}>
            <span className="topic-card__icon" aria-hidden="true">
              <i className={topic.icon} />
            </span>
            <span className="topic-card__content">
              <span className="topic-card__title">{topic.title}</span>
              <span className="topic-card__description">{topic.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout noFooter={true}>
      <main>
        <DocsLabels />
        <EssentialTopics />
      </main>
    </Layout>
  );
}
