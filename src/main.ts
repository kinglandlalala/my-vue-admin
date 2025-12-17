import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { faVuejs } from "@fortawesome/free-brands-svg-icons";
import {
  faBoxesStacked,
  faChargingStation,
  faBarsProgress,
  faWrench,
  faNewspaper,
  faListCheck,
  faChartPie,
  faSackDollar,
  faCalendarCheck,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";
import { createPinia } from "pinia";
import "./mock";
import permission from "./directive/permission";

library.add(
  faVuejs,
  faChargingStation,
  faBoxesStacked,
  faBarsProgress,
  faWrench,
  faNewspaper,
  faListCheck,
  faChartPie,
  faSackDollar,
  faCalendarCheck,
  faBolt
);
const pinia = createPinia();
const app = createApp(App);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

app.component("font-awesome-icon", FontAwesomeIcon);
app.directive("permission", permission);
app.use(router);
app.use(ElementPlus);
app.use(pinia);
app.mount("#app");
