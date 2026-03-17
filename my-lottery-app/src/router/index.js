import { createRouter, createWebHashHistory } from "vue-router";
// 暂时直接在 App.vue 同级创建页面组件
import FormView from "../views/FormView.vue";
import DrawView from "../views/DrawView.vue";

const routes = [
  { path: "/", component: FormView },
  { path: "/draw", component: DrawView },
];

export const router = createRouter({
  history: createWebHashHistory(), // 使用 Hash 模式，兼容性最好且部署简单
  routes,
});
