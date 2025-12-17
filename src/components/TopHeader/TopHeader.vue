<template>
  <div class="header">
    <div class="header-right">
      <el-badge :is-dot="info > 0">
        <el-icon><Bell /></el-icon>
      </el-badge>
      <div>
        <el-avatar
          src="https://images.icon-icons.com/1736/PNG/512/4043277-avatar-person-pilot-traveller_113245.png"
        />
      </div>
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          欢迎你，{{ userStore.username }}
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item icon="User" command="User"
              >个人中心</el-dropdown-item
            >
            <el-dropdown-item icon="SwitchButton" command="SwitchButton"
              >退出登录</el-dropdown-item
            >
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useUserStore } from "@/pinia/useUserStore";
import { useRouter } from "vue-router";

const info = ref(5); // 模拟后端传递的未查看消息数
const userStore = useUserStore();
const router = useRouter();

const handleCommand = (command: string) => {
  if (command === "SwitchButton") {
    userStore.logout();
    router.push("/login");
  }
  if (command === "User") {
    router.push("/personal");
  }
};
</script>

<style scoped>
.header {
  height: 100%;
  display: flex;
  justify-content: end;
  align-items: center;
  padding: 0 2em;
}
.header-right {
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 2em;
}

:deep(.el-dropdown-link:hover) {
  color: #0eb0c9;
  outline: none;
}
:deep(.el-dropdown-link) {
  outline: none;
}
:deep(.el-dropdown-menu__item:hover) {
  color: #0eb0c9;
}
</style>
