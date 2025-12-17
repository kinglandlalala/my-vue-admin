<template>
  <el-tabs
    v-model="tabsStore.currentTab.name"
    type="card"
    editable
    @edit="handleTabEdit"
    @tab-click="handleClick"
  >
    <el-tab-pane
      v-for="tab in tabsStore.tabs"
      :key="tab.url"
      :label="tab.name"
      :name="tab.name"
    >
      <template #label>
        <span class="tab-label">
          <el-icon><component :is="tab.icon" /></el-icon>
          <span>&nbsp;{{ tab.name }}</span>
        </span>
      </template>
    </el-tab-pane>
  </el-tabs>
  <router-view v-slot="{Component}">
    <keep-alive>
      <component :is="Component" :key="$route.name" v-if="$route.meta.keepAlive" />
    </keep-alive>
    <component :is="Component" :key="$route.name" v-if="!$route.meta.keepAlive" />
  </router-view>
</template>

<script setup lang="ts">
import { watch } from "vue";
import type { TabsPaneContext } from "element-plus";
import { useTabsStore } from "@/pinia/useTabsStore";
import { useRouter, useRoute } from "vue-router";
import type { MenuItem } from "@/types/user";
import { useUserStore } from "@/pinia/useUserStore";
import { ElMessage } from "element-plus";

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const tabsStore = useTabsStore();

function findObjectByUrl(arr: MenuItem[], url: string): MenuItem | null {
  for (const item of arr) {
    if (item.url === url) return item;
    if (item.children?.length) {
      const found = findObjectByUrl(item.children, url);
      if (found) return found;
    }
  }
  return null;
}

watch(
  () => route.path,
  (newPath) => {
    const found = findObjectByUrl(userStore.menu, newPath);
    if (found) {
      tabsStore.addTab({
        name: found.name,
        url: found.url,
        icon: found.icon,
      });
      tabsStore.setCurrentTab(found.name, found.url);
    }
  },
  { immediate: true }
);

const handleClick = (pane: TabsPaneContext) => {
  const tab = tabsStore.tabs.find((t) => t.name === pane.props.name);
  if (tab) {
    tabsStore.setCurrentTab(tab.name, tab.url);
    router.push(tab.url);
  }
};

const handleTabEdit = (targetName: string, action: "remove" | "add") => {
  if (action !== "remove") return;

  if (tabsStore.tabs.length <= 1) {
    ElMessage.warning("不能删除最后一个标签页");
    return;
  }

  const tabToRemove = tabsStore.tabs.find((t) => t.name === targetName);
  if (!tabToRemove) return;

  const index = tabsStore.tabs.findIndex(t => t.name === targetName);
  tabsStore.removeTab(tabToRemove);

  if (targetName === tabsStore.currentTab.name) {
    const newIndex = index > 0 ? index - 1 : 0;
    const newActiveTab = tabsStore.tabs[newIndex];
    tabsStore.setCurrentTab(newActiveTab.name, newActiveTab.url);
    router.push(newActiveTab.url);
  }
};
</script>

<style scoped>
.tab-label {
  display: flex;
  align-items: center;
}

.el-tabs {
    width: 100%;
    padding: .5em 0 ;
}

:deep(.el-tabs__new-tab) {
  display: none;
}

:deep(.el-tabs__header) {
  background-color: white;
}

</style>