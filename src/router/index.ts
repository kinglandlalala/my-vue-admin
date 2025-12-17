import { createRouter, createWebHistory } from "vue-router";
import routes from "./routes";
import { useUserStore } from "@/pinia/useUserStore";

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 路由守卫
router.beforeEach((to, _from, next) => {
  const userStore = useUserStore();
  const hasToken = userStore.token || sessionStorage.getItem("token");

  // 登录页面直接放行
  if (to.path === "/login") {
    if (hasToken) {
      next("/"); // 已登录用户访问登录页，跳转到首页
    } else {
      next();
    }
    return;
  }

  // 非登录页面需要先检查登录状态
  if (!hasToken) {
    next("/login");
    return;
  }

  // 已登录用户检查权限
  const requiresAuth = to.meta.requiresAuth;
  if (requiresAuth) {
    const requiredRoles = Array.isArray(requiresAuth) ? requiresAuth : [];
    const userRoles = Array.isArray(userStore.roles) ? userStore.roles : [];

    const hasRequiredRole =
      requiredRoles.length === 0 ||
      requiredRoles.some((role) => userRoles.includes(role));

    if (!hasRequiredRole) {
      next("/404");
      return;
    }
  }

  // 所有检查通过
  next();
});

export default router;
