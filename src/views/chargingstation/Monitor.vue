<template>
  <div>
    <!-- 查询 -->
    <el-card shadow="never">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-input
            v-model.trim="formData.input"
            style="max-width: 600px"
            placeholder="请输入站点名称或ID"
            class="input-with-select"
          >
            <template #append>
              <el-select
                v-model="select"
                placeholder="Select"
                style="width: 115px"
              >
                <el-option label="按名称查询" value="name" />
                <el-option label="按ID查询" value="id" />
              </el-select>
            </template>
          </el-input>
        </el-col>
        <el-col :span="8">
          <el-select placeholder="充电站状态" v-model="formData.value">
            <el-option label="全部" :value="1" />
            <el-option label="使用中" :value="2" />
            <el-option label="空闲中" :value="3" />
            <el-option label="维护中" :value="4" />
            <el-option label="待维修" :value="5" />
          </el-select>
        </el-col>
        <el-col :span="8">
          <el-button type="primary" @click="loadData">查询</el-button>
          <el-button type="info" @click="resetForm">重置</el-button>
        </el-col>
      </el-row>
    </el-card>

    <!-- 统计信息 -->
    <el-card shadow="never">
      <el-row>
        <el-col :span="6">
          <el-statistic title="累计充电量(度)" :value="268900"></el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="累计充电次数(次)" :value="1389"></el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="服务区域(个)" :value="88"></el-statistic>
        </el-col>
        <el-col :span="6">
          <el-statistic title="累计效益(元)" :value="5622178"></el-statistic>
        </el-col>
      </el-row>
    </el-card>

    <!-- 新增充电站 -->
    <el-card shadow="never">
      <el-button type="primary" icon="Plus" @click="handleAdd">新增充电站</el-button>
    </el-card>

    <!-- 充电站列表 -->
    <el-card shadow="never">
      <el-table :data="tableData" v-loading="loading">
        <el-table-column type="index" width="60" label="序号"></el-table-column>
        <el-table-column prop="name" label="站点名称"></el-table-column>
        <el-table-column prop="id" label="站点ID"></el-table-column>
        <el-table-column prop="city" label="所属城市"></el-table-column>
        <el-table-column prop="fast" label="快充数"></el-table-column>
        <el-table-column prop="slow" label="慢充数"></el-table-column>
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag v-if="scope.row.status === 1" type="info">待确认</el-tag>
            <el-tag v-if="scope.row.status === 2" type="primary">使用中</el-tag>
            <el-tag v-if="scope.row.status === 3" type="success">空闲中</el-tag>
            <el-tag v-if="scope.row.status === 4" type="warning">维护中</el-tag>
            <el-tag v-if="scope.row.status === 5" type="danger">待维修</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="now" label="正在充电"></el-table-column>
        <el-table-column prop="fault" label="故障数"></el-table-column>
        <el-table-column prop="person" label="负责人"></el-table-column>
        <el-table-column prop="tel" label="负责人电话"></el-table-column>
        <el-table-column label="操作" width="140">
          <template #default="scope">
            <el-button type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 30, 40]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        background
      />
    </el-card>
  </div>
  <StationForm :dialogVisible="dialogVisible" @update:dialogVisible="dialogVisible = $event" />
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getList } from "@/api/chargingStation.ts";
import StationForm from "@/views/chargingstation/components/StationForm.vue";
import type { RowType } from "@/types/station";
import { useStationStore } from "@/pinia/useStationStore";
import { del } from "@/api/chargingStation.ts";
import { ElMessage, ElMessageBox } from "element-plus";


const dialogVisible = ref(false);

const formData = ref({
  input: "",
  value: 1,
})
const select = ref("name");
const tableData = ref<RowType[]>([]);
const loading = ref(true);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);

const loadData = async () => {
  const res = await getList({
    status: formData.value.value,
    page: currentPage.value,
    pageSize: pageSize.value,
    [select.value]: formData.value.input,
  });
  if (res.code === 200) {
    loading.value = false;
    tableData.value = res.data.list;
    total.value = res.data.total;
  }
};

const handleSizeChange = (val: number) => {
  pageSize.value = val;
  loadData();
};

const handleCurrentChange = (val: number) => {
  currentPage.value = val;
  loadData();
};

const resetForm = () => {
  formData.value.input = "";
  formData.value.value = 1;
  select.value = "name";
  loadData();
}

onMounted(() => {
  loadData();
});

const handleEdit = (row: RowType) => {
  dialogVisible.value = true;
  useStationStore().setRowData(row);
}

const handleDelete = (id: string) => {
  ElMessageBox.confirm("确认删除该充电站吗？", "删除充电站", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(() => {
    del({id}).then(res => {
      if (res.code === 200) {
        ElMessage.success("删除成功");
        loadData();
      } else {
        ElMessage.error("删除失败");
      }
    });
  });
}

const handleAdd = () => {
  dialogVisible.value = true;
  useStationStore().setRowData({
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
}
</script>

<style scoped>
.el-card {
  margin-bottom: 1em;
}

.el-pagination {
  margin-top: 1em;
  display: flex;
  justify-content: end;
}
</style>
