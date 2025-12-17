import { defineStore } from "pinia";
import { ref } from "vue";
import type { RowType } from "@/types/station";

export const useStationStore = defineStore("station", () => {
  const rowData = ref<RowType>({
    id: "",
    name: "",
    city: "",
    address: "",
    person: "",
    tel: "",
    fast: "",
    slow: "",
    status: 1,
    now: "",
    fault: "",
  });

  const setRowData = (row: RowType) => {
    rowData.value = row;
  };

  return {
    rowData,
    setRowData,
  };
});
