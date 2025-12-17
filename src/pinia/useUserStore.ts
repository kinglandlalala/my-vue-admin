import { defineStore } from "pinia";
import { loginApi } from "../api/user";
import { ElMessage } from "element-plus";
interface LoginParams {
  username: string;
  password: string;
}
export const useUserStore = defineStore("user", {
  state: () => ({
    token: sessionStorage.getItem("token") || null,
    roles: sessionStorage.getItem("roles")
      ? JSON.parse(sessionStorage.getItem("roles")!)
      : [],
    username: sessionStorage.getItem("username") || "",
    menu: sessionStorage.getItem("menu")
      ? JSON.parse(sessionStorage.getItem("menu")!)
      : [],
  }),
  actions: {
    async login(data: LoginParams) {
      try {
        const res = await loginApi(data);

        if (res.code === 200) {
          this.token = res.data.token;
          this.roles = res.data.user.roles;
          this.menu = res.data.menulist;
          this.username = res.data.user.username;

          sessionStorage.setItem("token", res.data.token);
          sessionStorage.setItem("roles", JSON.stringify(res.data.user.roles));
          sessionStorage.setItem("username", res.data.user.username);
          sessionStorage.setItem("menu", JSON.stringify(res.data.menulist));
        } else {
          ElMessage.error(res.msg || "登录失败");
          throw new Error(res.msg || "登录失败");
        }

        return res;
      } catch (error) {
        console.log("登录失败:", error);
        ElMessage.error("网络错误或账号密码错误");
        throw error;
      }
    },
    logout() {
      this.token = "";
      this.roles = [];
      this.username = "";
      this.menu = [];

      sessionStorage.removeItem("token");
      sessionStorage.removeItem("roles");
      sessionStorage.removeItem("username");
      sessionStorage.removeItem("menu");
    },
  },
});
