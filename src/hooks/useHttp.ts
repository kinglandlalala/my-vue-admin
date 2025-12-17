import { ref, onMounted, unref } from "vue";
import { post } from "@/utils/http";

export function useHttp<T>(url: string, initialParams: any) {
  const dataList = ref<T[]>([]);
  const loading = ref(false);
  const totals = ref(0);
  const pageInfo = ref({
    page: 1,
    pageSize: 10,
  });
  const loadData = async () => {
    loading.value = true;

    try {
      const {
        data: { list, total },
      } = await post(url, { ...unref(initialParams), ...unref(pageInfo) });
      dataList.value = list;
      totals.value = total;
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    loadData();
  });

  const handleSizeChange = (size: number) => {
    pageInfo.value.pageSize = size;
    loadData();
  };
  const handleCurrentChange = (page: number) => {
    pageInfo.value.page = page;
    loadData();
  };
  const resetPagination = () => {
    pageInfo.value.page = 1;
    pageInfo.value.pageSize = 10;
    loadData();
  };

  return {
    dataList,
    loading,
    totals,
    pageInfo,
    handleSizeChange,
    handleCurrentChange,
    resetPagination,
    loadData,
  };
}
