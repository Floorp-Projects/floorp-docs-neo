// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'index',
    'installation',
    {
      type: 'category',
      label: 'Features',
      link: {type: 'doc', id: 'features/features'},
      items: [
        'features/start-and-hub',
        'features/interface-and-themes',
        'features/tab-bar-layout',
        'features/tab-customization',
        'features/advanced-ui-customization',
        'features/workspaces',
        'features/panel-sidebar',
        'features/split-view',
        'features/webapps',
        'features/shortcuts-and-palette',
        'features/mouse-gestures',
        'features/context-menus',
        'features/backup',
        'features/performance',
        'features/remote-notifications',
        'features/hide-screen-display',
        'features/glossary',
      ],
    },
    {
      type: 'category',
      label: 'Issue Tracker',
      link: {type: 'doc', id: 'issue-tracker/issue-tracker'},
      items: [
        'issue-tracker/drm',
        'issue-tracker/flatpak',
        'issue-tracker/portable',
        'issue-tracker/mobile',
      ],
    },
    {
      type: 'category',
      label: 'Other',
      link: {type: 'doc', id: 'other/other'},
      items: [
        'other/faq',
        'other/issue-checklist',
        'other/false-positive',
        'other/floorp-portable-default-browser',
        'other/floorp-managed-by-organization',
      ],
    },
    {
      type: 'category',
      label: 'Contributing',
      link: {type: 'doc', id: 'contributing/contributing'},
      items: [
        'contributing/floorp',
        'contributing/floorp-docs',
        'contributing/donate',
      ],
    },
    {
      type: 'category',
      label: 'Building Floorp',
      link: {type: 'doc', id: 'building/building'},
      items: [
        'building/windows',
        'building/mac',
        'building/linux',
      ],
    },
    'roadmaps/roadmaps',
    {
      type: 'category',
      label: 'Project Values',
      link: {type: 'doc', id: 'values/values'},
      items: [
        'values/sustainable-web',
        'values/research',
      ],
    },
  ],
};

export default sidebars;
