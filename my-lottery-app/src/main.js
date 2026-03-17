import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router"; // 引入你刚才写的 router 配置文件
import { i18n } from "./i18n"; // 引入国际化配置
import "vant/lib/index.css"; // 全局引入 Vant 样式（如果按需引入失效的保险做法）

const app = createApp(App);

app.use(router); // 👈 必须有这一行，注册路由
app.use(i18n); // 注册国际化

app.mount("#app");
