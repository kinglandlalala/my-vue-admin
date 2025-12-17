<template>
  <el-container>
    <el-aside width="200px">
      <Menu />
    </el-aside>
    <el-container>
      <el-header>
        <TopHeader />
      </el-header>
      <el-main>
        <TabsLayout />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import Menu from "@/components/navMenu/Menu.vue";
import TopHeader from "@/components/TopHeader/TopHeader.vue";
import TabsLayout from "@/layouts/TabsLayout.vue";
</script>

<style scoped>
.el-aside {
  height: 100vh;
  width: 13em;
  background-color: white;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  margin-right: 1em;
}

.el-header {
  background-color: white;
  padding: 0;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}

.el-main {
  background-color: white;
  height: 80vh;
  overflow: auto;
  margin-top: 1em;
  padding: 0 1em;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}

:deep(.is-active) {
  color: #0eb0c9;
}

:deep(.el-tabs__item:hover) {
  color: #0eb0c9;
}
</style>
