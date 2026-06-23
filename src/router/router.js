import { createMemoryHistory, createRouter } from 'vue-router';
import Index from '../components/Index.vue';
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', redirect: '/index' },
    {
      path: '/index',
      component: Index,
      redirect: '/tourist',
      children: [
        {
          path: '/tourist',
          component: () => import('../components/subcomponents/Tourist.vue'),
        },
        {
          path: '/order',
          component: () => import('../components/subcomponents/Order.vue'),
        },
        {
          path: '/ticket',
          component: () => import('../components/subcomponents/Ticket.vue'),
        },
      ],
    },
  ],
});
export default router;