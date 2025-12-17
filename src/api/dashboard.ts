import { get } from "@/utils/http";

const Api = {
  LineChart: "/echarts-line",
  PieChart: "/echarts-pie",
  RadarChart: "/echarts-radar",
} as const;

function getLineChartData() {
  return get(Api.LineChart);
}

function getPieChartData() {
  return get(Api.PieChart);
}

function getRadarChartData() {
  return get(Api.RadarChart);
}


export { getLineChartData, getPieChartData, getRadarChartData };
