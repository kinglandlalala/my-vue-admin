<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="4">
        <el-card shadow="hover">
          <div class="revenue">
            <div class="title">
              <div class="round">
                <el-icon><Document /></el-icon>
              </div>
              <h4 class="text">今日总收入</h4>
            </div>
            <div class="number">
              <h3>239,824￥</h3>
              <div>
                <el-tag type="success" size="small">+12.5%</el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover">
          <div class="revenue">
            <div class="title">
              <div class="round">
                <el-icon><Document /></el-icon>
              </div>
              <h4 class="text">本月总收入</h4>
            </div>
            <div class="number">
              <h3>29,240,000￥</h3>
              <div>
                <el-tag type="danger" size="small">-21%</el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover">
          <div class="revenue">
            <div class="title">
              <div class="round">
                <el-icon><Document /></el-icon>
              </div>
              <h4 class="text">会员卡储值</h4>
            </div>
            <div class="number">
              <h3>14,326,539￥</h3>
              <div>
                <el-tag type="success" size="small">+7.5%</el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover">
          <div class="revenue">
            <div class="title">
              <div class="round">
                <el-icon><Document /></el-icon>
              </div>
              <h4 class="text">总服务费</h4>
            </div>
            <div class="number">
              <h3>1,239,824￥</h3>
              <div>
                <el-tag type="success" size="small">+2.5%</el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover">
          <div class="revenue">
            <div class="title">
              <div class="round">
                <el-icon><Document /></el-icon>
              </div>
              <h4 class="text">总停车费</h4>
            </div>
            <div class="number">
              <h3>139,824￥</h3>
              <div>
                <el-tag type="danger" size="small">-3.2%</el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover">
          <div class="revenue">
            <div class="title">
              <div class="round">
                <el-icon><Document /></el-icon>
              </div>
              <h4 class="text">总电费</h4>
            </div>
            <div class="number">
              <h3>739,824￥</h3>
              <div>
                <el-tag type="success" size="small">+2%</el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <el-card shadow="hover">
          <div ref="chartRef" style="height: 25em; width: 100%"></div>
        </el-card>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <el-card shadow="hover">
          <el-input placeholder="请输入站点名称" v-model.trim="name">
            <template #append>
              <el-button icon="Search" @click="loadData" />
            </template>
          </el-input>
          <el-table :data="tableData" style="width: 100%" v-loading="loading">
            <el-table-column
              type="index"
              label="序号"
              width="60"
            ></el-table-column>
            <el-table-column prop="name" label="充电站名称" />
            <el-table-column prop="id" label="充电站ID" />
            <el-table-column prop="city" label="所属城市" />
            <el-table-column prop="count" label="充电桩总量" />
            <el-table-column label="单日总收入（元）" width="130" sortable>
              <template #default="scope">
                <span style="padding-right: 0.5em">{{
                  calculateDailyTotal(scope.row)
                }}</span>
                <el-tag
                  :type="scope.row.percent > 0 ? 'success' : 'danger'"
                  size="small"
                  >{{ scope.row.percent.toFixed(2) }}%</el-tag
                >
              </template>
            </el-table-column>
            <el-table-column prop="month" label="月度总收入（万元）" sortable>
              <template #default="scope">
                <span style="padding-right: 0.5em">{{ scope.row.month }}</span>
                <el-tag
                  :type="scope.row.mpercent > 0 ? 'success' : 'danger'"
                  size="small"
                  >{{ scope.row.mpercent.toFixed(2) }}%</el-tag
                >
              </template>
            </el-table-column>
            <el-table-column prop="electricity" label="电费营收（元）" />
            <el-table-column prop="parkingFee" label="停车费营收（元）" />
            <el-table-column prop="serviceFee" label="服务费营收（元）" />
            <el-table-column prop="member" label="会员储值金（元）" />
          </el-table>
          <el-pagination
            size="small"
            background
            :total="totals"
            v-model:current-page="pageInfo.page"
            v-model:page-size="pageInfo.pageSize"
            :page-sizes="[10, 20, 30, 40]"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { revenueChart } from "@/api/chargingStation";
import { ref, onMounted } from "vue";
import { useResizeChart } from "@/hooks/useResizeChart";
import { revenueList } from "@/api/chargingStation";
import { usePagination } from "@/hooks/usePagination";

const option = {
  color: ["#409eff", "#ff4d4f"],
  legend: {},
  xAxis: {
    type: "category",
    data: ["一月", "二月", "三月", "四月", "五月", "六月", "七月"],
  },
  yAxis: [
    {
      type: "value",
      name: "销售",
      position: "left",
    },
    {
      type: "value",
      name: "访问量",
      position: "right",
    },
  ],
  series: [
    {
      name: "",
      data: [],
      type: "bar",
      yAxisIndex: 0,
      itemStyle: {
        color: "#409eff",
      },
    },
    {
      name: "",
      data: [],
      type: "line",
      yAxisIndex: 1,
      itemStyle: {
        color: "#ff4d4f",
      },
      smooth: true,
    },
  ],
  tooltip: {
    trigger: "axis",
  },
};
const chartRef = ref<HTMLElement | null>(null);

const setChartData = async () => {
  const res = await revenueChart();
  if (res.code === 200) {
    option.series[0].data = res.data.list[0].data;
    option.series[1].data = res.data.list[1].data;
    option.series[0].name = res.data.list[0].name;
    option.series[1].name = res.data.list[1].name;
    return option;
  }
};

useResizeChart(chartRef, setChartData);

const tableData = ref([]);
const loading = ref(true);
const name = ref("");
const loadData = async () => {
  loading.value = true;
  const res = await revenueList({
    name: name.value,
    page: pageInfo.page, // 使用分页组件的页码
    pageSize: pageInfo.pageSize, // 使用分页组件的每页条数
  });
  if (res.code === 200) {
    tableData.value = res.data.list;
    setTotals(res.data.total); // 设置总数
    loading.value = false;
  }
};

onMounted(() => {
  loadData();
});

const calculateDailyTotal = (row: any) => {
  return row.parkingFee + row.serviceFee + row.member + row.electricity;
};

const { totals, pageInfo, handleSizeChange, handleCurrentChange, setTotals } =
  usePagination(loadData);
</script>
<style scoped>
.revenue {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1em;
}

.revenue .title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
}

.round {
  width: 2em;
  height: 2em;
  border-radius: 50%;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.revenue .number {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5em;
  font-size: 1.5em;
}
.el-tag {
  font-size: 0.5em;
}

.el-row {
  margin-bottom: 1em;
}

.el-pagination {
  margin-top: 1em;
}
</style>
