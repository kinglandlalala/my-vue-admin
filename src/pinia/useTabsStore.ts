import { defineStore } from "pinia";
import { ref } from "vue";
import type { MenuItem } from "@/types/user";

export const useTabsStore = defineStore("tabs", () => {
  const tabs = ref<MenuItem[]>([]);

  const addTab = (tab: MenuItem) => {
    if (!tabs.value.find((item) => item.url === tab.url)) {
      tabs.value.push(tab);
    }
  };

  const currentTab = ref<{ name: string; url: string }>({ name: "", url: "" });

  const setCurrentTab = (name: string, url: string) => {
    currentTab.value = { name, url };
  };

  const removeTab = (tab: MenuItem) => {
    const index = tabs.value.findIndex(item => item.url === tab.url);
    if (index !== -1) {
      tabs.value.splice(index, 1);
    }
  };

  return {
    tabs,
    addTab,
    currentTab,
    setCurrentTab,
    removeTab,
  };
});