import { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('src/pages/IndexPage.vue') },
      {
        path: 'learnCenter',
        component: () => import('pages/LearnCenter/LearnCenter.vue'),
      },
      {
        path: 'learnCourse/:id',
        component: () => import('pages/LearnCourse/LearnCourse.vue'),
        name: 'learnCourse',
      },
      {
        path: 'personalCenter',
        component: () => import('src/pages/PersonCenter/PersonalCenter.vue'),
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
