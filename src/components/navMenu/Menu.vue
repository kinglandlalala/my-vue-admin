<template>
  <div class="logo">
    <font-awesome-icon
      icon="fa-brands fa-vuejs"
      size="2xl"
      style="color: #0eb0c9"
    />
    <h3>Vue Admin</h3>
  </div>
  <el-menu :default-active="$route.path" router>
    <MenuItem v-for="item in menuItems" :key="item.url" :item="item" />
  </el-menu>
</template>

<script setup lang="ts">
import { useUserStore } from "@/pinia/useUserStore";
import MenuItem from "./MenuItem.vue";

const userStore = useUserStore();
console.log(userStore.menu);
const menuItems = userStore.menu;
</script>

<style scoped>
.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #495c69;
  font-size: larger;
  margin: 1em 0;
}

.el-menu {
  border-right: none;
}

:deep(.el-menu-item:hover) {
  color: #0eb0c9;
}
</style>
