import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '53a'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '785'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', 'b8a'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', 'a9a'),
            routes: [
              {
                path: '/the-bystials-and-bystial-like-cards',
                component: ComponentCreator('/the-bystials-and-bystial-like-cards', '391'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/the-ishizu-cards',
                component: ComponentCreator('/the-ishizu-cards', '12c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/the-non-ishizu-tearlaments-staples',
                component: ComponentCreator('/the-non-ishizu-tearlaments-staples', '6ed'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/the-tearlaments-cards',
                component: ComponentCreator('/the-tearlaments-cards', 'e55'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/what-are-tearlaments-and-ishizus-and-why-play-this-format',
                component: ComponentCreator('/what-are-tearlaments-and-ishizus-and-why-play-this-format', '30f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/',
                component: ComponentCreator('/', 'efb'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
