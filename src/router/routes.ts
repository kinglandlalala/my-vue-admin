import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("@/layouts/defaultLayout.vue"),
    meta: {
      requiresAuth: true,
    },
    redirect: "/dashboard",
    children: [
      {
        path: "/dashboard",
        name: "dashboard",
        component: () => import("@/views/dashboard/Dashboard.vue"),
      },
      {
        path: "/chargingstation/monitor",
        name: "monitor",
        component: () => import("@/views/chargingstation/Monitor.vue"),
      },
      {
        path: "/chargingstation/revenue",
        name: "revenue",
        component: () => import("@/views/chargingstation/Revenue.vue"),
      },
      {
        path: "/chargingstation/fault",
        name: "fault",
        component: () => import("@/views/chargingstation/Fault.vue"),
      },
      {
        path: "/map",
        name: "map",
        component: () => import("@/views/map/ElectronicMap.vue"),
      },
      {
        path: "/operations/orders",
        name: "orders",
        component: () => import("@/views/operations/Orders.vue"),
        meta: {
          keepAlive: true,
        }
      },
      {
        path: "/operations/detail",
        name: "detail",
        component: () => import("@/views/operations/Detail.vue"),
      },
      {
        path: "/operations/total",
        name: "total",
        component: () => import("@/views/operations/Total.vue"),
      },
      {
        path: "/alarm",
        name: "alarm",
        component: () => import("@/views/alarm/Alarm.vue"),
      },
      {
        path: "/equipment",
        name: "equipment",
        component: () => import("@/views/equipment/Equipment.vue"),
      },
      {
        path: "/document",
        name: "document",
        component: () => import("@/views/document/Document.vue"),
        meta: {
          requiresAuth: ["admin"],
        },
      },
      {
        path: "/system",
        name: "system",
        component: () => import("@/views/system/System.vue"),
        meta: {
          requiresAuth: ["admin"],
        },
      },
      {
        path: "/personal",
        name: "personal",
        component: () => import("@/views/personal/Personal.vue"),
      },

    ]
  },
  {
    path: "/login",
    component: () => import("@/views/Login.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import("@/views/NotFound.vue"),
  },
];

export default routes;
