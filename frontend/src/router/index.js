import { createRouter, createWebHistory } from 'vue-router';
import PostList from '../components/PostList.vue';
import PostView from '../components/PostView.vue';

const routes = [
  {
    path: '/',
    name: 'PostList',
    component: PostList
  },
  {
    path: '/post/:id',
    name: 'PostView',
    component: PostView
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
