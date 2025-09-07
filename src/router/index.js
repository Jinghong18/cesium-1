import { createRouter, createWebHistory } from "vue-router";
const routes = [
  {
    path: "/",
    redirect: "/nav",
  },
  {
    path: "/nav",
    name: "navigation_page",
    component: () =>
      import(
        "@/views/navigation_page/index-page.vue"
      ),
  },
  {
    path: "/guanqu",
    name: "灌区",
    component: () =>
      import("@/views/big-screen/index-page.vue"),
  },
  {
    path: "/qiao",
    name: "桥梁",
    component: () =>
      import(
        "@/views/big-zijiang-daqiao/index-page.vue"
      ),
  },
];

const router = createRouter({
  history: createWebHistory("/"),
  routes: routes,
});

export default router;
