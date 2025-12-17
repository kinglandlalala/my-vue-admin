<template>
  <el-row :gutter="20">
    <el-col :md="18">
      <!-- 设备运行状态卡片 -->
      <el-card shadow="hover">
        <div class="title">
          <h3>今日设备运行状态</h3>
          <p>
            更新时间: 2025-10-7<el-icon><Refresh /></el-icon>
          </p>
        </div>
        <div class="equipment">
          <div class="item">
            <h4>充电桩使用率</h4>
            <div class="icon">
              <font-awesome-icon
                icon="fa-solid fa-charging-station"
                style="color: #0eb0c9"
                size="2xl"
              />
            </div>
            <h2>2263 / 3398</h2>
            <div class="statistic-card">
              <el-statistic :value="47">
                <template #title>
                  <div style="display: inline-flex; align-items: center">
                    异常设备
                    <el-tooltip
                      effect="dark"
                      content="当前异常设备数量"
                      placement="top"
                    >
                      <el-icon style="margin-left: 4px" :size="12">
                        <Warning />
                      </el-icon>
                    </el-tooltip>
                  </div>
                </template>
              </el-statistic>
              <span>相较昨日</span>
              <span>
                24%
                <el-icon color="green"><CaretTop /></el-icon>
              </span>
            </div>
          </div>
          <div class="item">
            <h4>充电柜使用率</h4>
            <div class="icon">
              <font-awesome-icon
                icon="fa-solid fa-boxes-stacked"
                size="2xl"
                style="color: #1177b0"
              />
            </div>
            <h2>655 / 1233</h2>
            <div class="statistic-card">
              <el-statistic :value="22">
                <template #title>
                  <div style="display: inline-flex; align-items: center">
                    异常设备
                    <el-tooltip
                      effect="dark"
                      content="当前异常设备数量"
                      placement="top"
                    >
                      <el-icon style="margin-left: 4px" :size="12">
                        <Warning />
                      </el-icon>
                    </el-tooltip>
                  </div>
                </template>
              </el-statistic>
              <span>相较昨日</span>
              <span>
                14%
                <el-icon color="red"><CaretBottom /></el-icon>
              </span>
            </div>
          </div>
          <div class="item">
            <h4>充电站使用率</h4>
            <div class="icon">
              <font-awesome-icon
                icon="fa-solid fa-bars-progress"
                size="2xl"
                style="color: #fccb16"
              />
            </div>
            <h2>72 / 95</h2>
            <div class="statistic-card">
              <el-statistic :value="9">
                <template #title>
                  <div style="display: inline-flex; align-items: center">
                    异常设备
                    <el-tooltip
                      effect="dark"
                      content="当前异常设备数量"
                      placement="top"
                    >
                      <el-icon style="margin-left: 4px" :size="12">
                        <Warning />
                      </el-icon>
                    </el-tooltip>
                  </div>
                </template>
              </el-statistic>
              <span>相较昨日</span>
              <span>
                4%
                <el-icon color="green"><CaretTop /></el-icon>
              </span>
            </div>
          </div>
        </div>
      </el-card>

      <!-- 常用功能卡片 -->
      <el-card shadow="hover">
        <template #header>
          <div><h1>常用功能</h1></div>
        </template>
        <div class="common-functions">
          <div class="function-item">
            <div class="bg-color1">
              <font-awesome-icon
                icon="fa-solid fa-wrench"
                size="2xl"
                style="color: #363433"
              />
            </div>
            <span>设备维修</span>
          </div>
          <div class="function-item">
            <div class="bg-color2">
              <font-awesome-icon
                icon="fa-solid fa-newspaper"
                size="2xl"
                style="color: #fa5d19"
              />
            </div>
            <span>每日日报</span>
          </div>
          <div class="function-item">
            <div class="bg-color3">
              <font-awesome-icon
                icon="fa-solid fa-list-check"
                size="2xl"
                style="color: #1781b5"
              />
            </div>
            <span>任务进度</span>
          </div>
          <div class="function-item">
            <div class="bg-color4">
              <font-awesome-icon
                icon="fa-solid fa-chart-pie"
                size="2xl"
                style="color: #ffd111"
              />
            </div>
            <span>营收占比</span>
          </div>
          <div class="function-item">
            <div class="bg-color5">
              <font-awesome-icon
                icon="fa-solid fa-sack-dollar"
                size="2xl"
                style="color: #ed556a"
              />
            </div>
            <span>营收统计</span>
          </div>
          <div class="function-item">
            <div class="bg-color6">
              <font-awesome-icon
                icon="fa-solid fa-calendar-check"
                size="2xl"
                style="color: #12aa9c"
              />
            </div>
            <span>待办事项</span>
          </div>
        </div>
      </el-card>

      <!-- 能源统计图表卡片 -->
      <el-card shadow="hover">
        <template #header>
          <div><h1>能源统计</h1></div>
        </template>
        <el-row class="chart-row">
          <el-col :md="7">
            <div class="chart" ref="chartRef1"></div>
          </el-col>
          <el-col :md="17">
            <div class="chart" ref="chartRef2"></div>
          </el-col>
        </el-row>
      </el-card>
    </el-col>

    <el-col :md="6">
      <!-- 设备总览卡片 -->
      <el-card shadow="hover">
        <template #header>
          <div><h1>设备总览</h1></div>
        </template>
        <div class="device-overview" ref="chartRef3"></div>
      </el-card>

      <!-- 营收统计卡片 -->
      <el-card shadow="hover">
        <template #header>
          <div><h1>营收统计</h1></div>
        </template>
        <div class="revenue-statistics">
          <ul class="revenue-list">
            <li class="revenue-item">
              <span class="revenue-rank">1</span>
              <span class="revenue-city">广州</span>
              <span class="revenue-amount">52,457</span>
              <span class="revenue-change"
                >24% <el-icon color="green"><CaretTop /></el-icon
              ></span>
            </li>
            <li class="revenue-item">
              <span class="revenue-rank">2</span>
              <span class="revenue-city">上海</span>
              <span class="revenue-amount">323,234</span>
              <span class="revenue-change"
                >24% <el-icon color="red"><CaretBottom /></el-icon
              ></span>
            </li>
            <li class="revenue-item">
              <span class="revenue-rank">3</span>
              <span class="revenue-city">广州</span>
              <span class="revenue-amount">192,255</span>
              <span class="revenue-change"
                >24% <el-icon color="red"><CaretBottom /></el-icon
              ></span>
            </li>
            <li class="revenue-item">
              <span class="revenue-rank">4</span>
              <span class="revenue-city">珠海</span>
              <span class="revenue-amount">17,540</span>
              <span class="revenue-change"
                >24% <el-icon color="green"><CaretTop /></el-icon
              ></span>
            </li>
            <li class="revenue-item">
              <span class="revenue-rank">5</span>
              <span class="revenue-city">深圳</span>
              <span class="revenue-amount">662,337</span>
              <span class="revenue-change"
                >24% <el-icon color="red"><CaretBottom /></el-icon
              ></span>
            </li>
            <li class="revenue-item">
              <span class="revenue-rank">6</span>
              <span class="revenue-city">厦门</span>
              <span class="revenue-amount">22,941</span>
              <span class="revenue-change"
                >24% <el-icon color="green"><CaretTop /></el-icon
              ></span>
            </li>
            <li class="revenue-item">
              <span class="revenue-rank">7</span>
              <span class="revenue-city">长沙</span>
              <span class="revenue-amount">565221</span>
              <span class="revenue-change"
                >24% <el-icon color="green"><CaretTop /></el-icon
              ></span>
            </li>
          </ul>
        </div>
      </el-card>

      <!-- 故障报警卡片 -->
      <el-card shadow="hover">
        <template #header>
          <div><h1>故障报警</h1></div>
        </template>
        <div class="fault-alarm"></div>
        <el-timeline style="max-width: 600px; height: 12em; overflow: auto; padding: 0 .5em;">
          <el-timeline-item timestamp="2025/10/6" placement="top" type="danger" :hollow="true">
            <el-card>
              <h4>矿业北路通讯中断</h4>
            </el-card>
          </el-timeline-item>
          <el-timeline-item timestamp="2025/10/3" placement="top" type="danger" :hollow="true">
            <el-card>
              <h4>黄河南路超出服务区域</h4>
            </el-card>
          </el-timeline-item>
          <el-timeline-item timestamp="2025/10/1" placement="top" type="danger" :hollow="true">
            <el-card>
              <h4>6号机组异常断电</h4>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
import {
  CaretBottom,
  CaretTop,
  Warning,
  Refresh,
} from "@element-plus/icons-vue";
import * as echarts from "echarts";
import { ref, onMounted, onUnmounted, reactive, toRaw } from "vue";
import { useResizeChart } from "@/hooks/useResizeChart";
import {
  getLineChartData,
  getPieChartData,
  getRadarChartData,
} from "@/api/dashboard";

const chartRef1 = ref(null);
const chartRef2 = ref(null);
const chartRef3 = ref(null);
const chartOption1 = {
  color: ["#0eb0c9", "#1177b0", "#fccb16"],
  legend: {},
  tooltip: {
    trigger: "item",
    formatter: "{b} : {c} ({d}%)",
  },
  series: [
    {
      name: "营收占比",
      type: "pie",
      radius: ["50%", "80%"],
      center: ["50%", "50%"],
      roseType: "area",
      itemStyle: {
        borderRadius: 4,
      },
      label: {
        show: false,
      },
      labelLine: {
        show: false,
      },
      data: [],
    },
  ],
  graphic: {
    type: "text",
    left: "center",
    top: "center",
    style: {
      text: "营收占比",
      fontSize: 16,
    },
  },
};
const chartOption2 = {
  title: {
    text: "电量统计",
  },
  tooltip: {
    trigger: "axis",
  },
  legend: {},
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: [
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
  },
  yAxis: {
    type: "value",
    axisLabel: {
      formatter: (value) => `${value} kW`,
    },
  },
  series: [
    {
      name: "",
      type: "line",
      data: [],
      lineStyle: {
        width: 4,
      },
      itemStyle: {
        color: "#0eb0c9",
        shadowBlur: 5,
        shadowColor: "rgba(0, 0, 0, 0.2)",
      },
      smooth: true,
    },
    {
      name: "",
      type: "line",
      data: [],
      lineStyle: {
        width: 4,
      },
      itemStyle: {
        color: "#1177b0",
        shadowBlur: 5,
        shadowColor: "rgba(0, 0, 0, 0.2)",
      },
      smooth: true,
    },
    {
      name: "",
      type: "line",
      data: [],
      lineStyle: {
        width: 4,
      },
      itemStyle: {
        color: "#fccb16",
        shadowBlur: 5,
        shadowColor: "rgba(0, 0, 0, 0.2)",
      },
      smooth: true,
    },
  ],
};
const chartOption3 = {
  color: ["#0eb0c9", "#1177b0", "#fccb16"],
  legend: {},
  radar: {
    indicator: [
      { name: "闲置数", max: 65 },
      { name: "使用数", max: 160 },
      { name: "故障数", max: 300 },
      { name: "维修数", max: 380 },
      { name: "更换数", max: 520 },
      { name: "报废数", max: 250 },
    ],
  },
  series: [
    {
      name: "设备总览",
      type: "radar",
      data: [
        {
          value: [],
          name: "设备总览",
        },
      ],
    },
  ],
};

const setPieChartData = async (Option) => {
  const res = await getPieChartData();
  for (let i = 0; i < res.data.list.length; i++) {
    Option.series[0].data[i] = res.data.list[i];
  }
  return Option;
};
const setLineChartData = async (Option) => {
  const res = await getLineChartData();
  for (let i = 0; i < res.data.list.length; i++) {
    Option.series[i].name = res.data.list[i].name;
    Option.series[i].data = res.data.list[i].data;
  }
  return Option;
};
const setRadarChartData = async (Option) => {
  const res = await getRadarChartData();
  Option.series[0].data[0].value = res.data.list[0].value;
  return Option;
};
useResizeChart(chartRef1, () => setPieChartData(chartOption1));
useResizeChart(chartRef2, () => setLineChartData(chartOption2));
useResizeChart(chartRef3, () => setRadarChartData(chartOption3));
</script>

<style scoped>
.el-card {
  margin-bottom: 1em;
}

.chart-row {
  display: flex;
  flex-wrap: wrap;
}
.chart {
  width: 100%;
  height: 30em;
}

.title {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1em;
  margin-bottom: 2em;
}
.title p {
  font-size: 0.9rem;
  color: #909399;
  display: flex;
  align-items: center;
  gap: 0.5em;
}
.title p .el-icon {
  cursor: pointer;
  font-size: 0.9rem;
  transition: color 0.3s;
}
.title p .el-icon:hover {
  color: #0eb0c9;
}

.equipment {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1em;
  flex-wrap: wrap;
}
.equipment .item {
  text-align: center;
}
.equipment .item .icon {
  font-size: 2rem;
  padding: 0.5em 0;
}

.common-functions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5em;
  padding: 1em 0;
}
.common-functions .function-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5em;
  text-align: center;
}
.common-functions .function-item span {
  font-size: 0.9rem;
  color: #363433;
  padding: 0.1em;
}

.bg-color1 {
  background-color: #c6dfc8;
}
.bg-color2 {
  background-color: #f7de98;
}
.bg-color3 {
  background-color: #f19790;
}
.bg-color4 {
  background-color: #74759b;
}
.bg-color5 {
  background-color: #93b5cf;
}
.bg-color6 {
  background-color: #eef7f2;
}

.common-functions .function-item div {
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10%;
  transition: transform 0.3s;
}
.common-functions .function-item div:hover {
  transform: scale(1.05);
}
.device-overview {
  height: 20em;
  width: 100%;
}

.revenue-list .revenue-item {
  display: flex;
  align-items: center;
  padding: 0.5em 0.8em;
  gap: 1em; /* 控制左侧组和右侧数字之间的距离 */
}
.revenue-left {
  display: flex;
  align-items: center;
  gap: 0.5em;
}
.revenue-rank {
  width: 24px;
  height: 24px;
  font-size: 0.7rem;
  background-color: #f19790;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.revenue-city {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.revenue-item::after {
  content: "";
  flex-grow: 1;
}
.revenue-amount {
  text-align: right;
  font-weight: 500;
}
.revenue-change {
  text-align: right;
  font-size: 0.85rem;
}
.revenue-list .revenue-item:nth-child(even) {
  background-color: #f5faf7;
}
.revenue-list .revenue-item:nth-child(even) .revenue-rank {
  background-color: #0eb0c9;
}
</style>
