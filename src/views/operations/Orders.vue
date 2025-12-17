<template>
  <el-card shadow="never">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-input
          placeholder="请输入订单号"
          v-model="searchParams.orderNumber"
        ></el-input>
      </el-col>
      <el-col :span="6">
        <el-select placeholder="订单状态" v-model="searchParams.status">
          <el-option label="全部" value="1"></el-option>
          <el-option label="进行中" value="2"></el-option>
          <el-option label="已完成" value="3"></el-option>
          <el-option label="异常" value="4"></el-option>
        </el-select>
      </el-col>
      <el-col :span="6">
        <el-input
          placeholder="设备编号"
          v-model="searchParams.number"
        ></el-input>
      </el-col>
      <el-col :span="6">
        <el-button type="primary" @click="handleSearch">查询</el-button>
        <el-button type="info" @click="handleReset">重置</el-button>
      </el-col>
      <el-col :span="6">
        <el-input
          placeholder="请输入站点名称"
          v-model="searchParams.name"
        ></el-input>
      </el-col>
      <el-col :span="6">
        <el-date-picker
          v-model="date"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          @change="handleDateChange"
          value-format="YYYY-MM-DD"
        />
      </el-col>
    </el-row>
  </el-card>
  <el-card shadow="never">
    <el-button
      type="danger"
      :disabled="selectionList.length === 0"
      @click="handleBatchDelete"
    >
      批量删除
    </el-button>
    <el-button
      type="primary"
      icon="Download"
      :disabled="selectionList.length === 0"
      @click="handleExport"
      >导出订单</el-button
    >
  </el-card>
  <el-card shadow="never">
    <el-table
      :data="dataList"
      style="width: 100%"
      v-loading="loading"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" />
      <el-table-column type="index" label="序号" />
      <el-table-column prop="orderNumber" label="订单号" />
      <el-table-column prop="number" label="设备编号" />
      <el-table-column prop="date" label="订单日期" />
      <el-table-column prop="startTime" label="开始时间" />
      <el-table-column prop="endTime" label="结束时间" />
      <el-table-column prop="price" label="订单金额" />
      <el-table-column prop="pay" label="支付方式" />
      <el-table-column prop="status" label="订单状态">
        <template #default="scope">
          <el-tag
            :type="
              scope.row.status === 1
                ? 'primary'
                : scope.row.status === 2
                ? 'success'
                : scope.row.status === 3
                ? 'danger'
                : 'warning'
            "
            >{{
              scope.row.status === 1
                ? "进行"
                : scope.row.status === 2
                ? "完成"
                : scope.row.status === 3
                ? "异常"
                : "取消"
            }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="140">
        <template #default="scope">
          <el-button
            type="primary"
            size="small"
            @click="handleDetail(scope.row.orderNumber)"
            >详情</el-button
          >
          <el-button type="danger" size="small">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-model:current-page="pageInfo.page"
      v-model:page-size="pageInfo.pageSize"
      :small="true"
      :total="totals"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      background
    />
  </el-card>
</template>

<script setup lang="ts">
import { ref} from "vue";
import { useHttp } from "@/hooks/useHttp";
import { batchDelete } from "@/api/operation";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { useTabsStore } from "@/pinia/useTabsStore";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

interface SearchParams {
  orderNumber: string;
  status: number;
  number: string;
  name: string;
  startDate: string;
  endDate: string;
}
interface SelectionList {
  orderNumber: string;
  number: string;
  name: string;
  startDate: string;
  endDate: string;
  price: number;
  pay: string;
  status: number;
}

const date = ref([]);
const searchParams = ref<SearchParams>({
  orderNumber: "",
  status: 1,
  number: "",
  name: "",
  startDate: "",
  endDate: "",
});

const handleDateChange = (val: string[]) => {
  searchParams.value.startDate = val[0];
  searchParams.value.endDate = val[1];
};

const {
  dataList,
  loading,
  totals,
  pageInfo,
  handleSizeChange,
  handleCurrentChange,
  resetPagination,
} = useHttp<SelectionList>("/orderList", searchParams);

const handleReset = () => {
  resetPagination();
  searchParams.value = {
    orderNumber: "",
    status: 1,
    number: "",
    name: "",
    startDate: "",
    endDate: "",
  };
  date.value = [];
};

const handleSearch = () => {
  resetPagination();
};

const selectionList = ref<SelectionList[]>([]);
const handleSelectionChange = (val: SelectionList[]) => {
  selectionList.value = val;
};

const handleBatchDelete = async () => {
  const orderNumbers = selectionList.value.map((item) => item.orderNumber);
  try {
    await batchDelete(orderNumbers);
    ElMessage.success("删除成功");
    handleReset();
  } catch (error) {
    ElMessage.error("删除失败");
  }
};

const router = useRouter();
const tabsStore = useTabsStore();

const handleDetail = (orderNumber: string) => {
  tabsStore.addTab({ name: "订单详情", url: "/operations/detail", icon: "Share" });
  tabsStore.setCurrentTab("订单详情", "/operations/detail");
  router.push({
    path: "/operations/detail",
    query: {
      orderNumber,
    },
  });
};

const handleExport = () => {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(selectionList.value);
  XLSX.utils.book_append_sheet(wb, ws, "订单数据");
  const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  saveAs(
    new Blob([wbout], { type: "application/octet-stream" }),
    "订单数据.xlsx"
  );
};
</script>

<style scoped>
.el-col {
  margin-bottom: 1em;
}

.el-card {
  margin-bottom: 1em;
}

.el-pagination {
  margin-top: 1em;
}
</style>
