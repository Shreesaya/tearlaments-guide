import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/tearlaments-guide/markdown-page',
    component: ComponentCreator('/tearlaments-guide/markdown-page', '9c8'),
    exact: true
  },
  {
    path: '/tearlaments-guide/',
    component: ComponentCreator('/tearlaments-guide/', '408'),
    routes: [
      {
        path: '/tearlaments-guide/',
        component: ComponentCreator('/tearlaments-guide/', '8f3'),
        routes: [
          {
            path: '/tearlaments-guide/',
            component: ComponentCreator('/tearlaments-guide/', '228'),
            routes: [
              {
                path: '/tearlaments-guide/the-bystials-and-bystial-like-cards',
                component: ComponentCreator('/tearlaments-guide/the-bystials-and-bystial-like-cards', '140'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tearlaments-guide/the-ishizu-cards',
                component: ComponentCreator('/tearlaments-guide/the-ishizu-cards', 'db6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tearlaments-guide/the-non-ishizu-tearlaments-staples',
                component: ComponentCreator('/tearlaments-guide/the-non-ishizu-tearlaments-staples', 'c2a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tearlaments-guide/the-tearlaments-cards',
                component: ComponentCreator('/tearlaments-guide/the-tearlaments-cards', 'f0b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tearlaments-guide/what-are-tearlaments-and-ishizus-and-why-play-this-format',
                component: ComponentCreator('/tearlaments-guide/what-are-tearlaments-and-ishizus-and-why-play-this-format', 'c31'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tearlaments-guide/',
                component: ComponentCreator('/tearlaments-guide/', 'cdc'),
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
