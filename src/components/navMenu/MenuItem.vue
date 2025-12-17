<template>
  <el-sub-menu
    v-if="props.item.children && props.item.children.length"
    :index="props.item.url"
  >
    <template #title>
      <el-icon>
        <component :is="props.item.icon"></component>
      </el-icon>
      <span>{{ props.item.name }}</span>
    </template>
    <MyMenu
      v-for="child in props.item.children"
      :key="child.url"
      :item="child"
    />
  </el-sub-menu>
  <el-menu-item v-else :index="props.item.url" v-show="props.item.name !== '订单详情'" @click="toTab(props.item.name, props.item.url, props.item.icon)">
    <el-icon>
      <component :is="props.item.icon"></component>
    </el-icon>
    <span>{{ props.item.name }}</span>
  </el-menu-item>
</template>

<script setup lang="ts">
import { defineProps, defineOptions } from "vue";
import type { MenuItem as MenuItemType } from "@/types/user";
import { useTabsStore } from "@/pinia/useTabsStore";

const tabsStore = useTabsStore();
const toTab = (name: string, url: string, icon: any) => {
  tabsStore.addTab({ name, url, icon });
  tabsStore.setCurrentTab(name, url);
};

const props = defineProps<{
  item: MenuItemType;
}>();

defineOptions({
  name: "MyMenu",
});


</script>

<style scoped>
.is-active {
  color: #0eb0c9;
}
</style>
