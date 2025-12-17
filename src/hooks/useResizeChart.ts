import { type Ref, markRaw, onMounted, onUnmounted, ref } from "vue";
import * as echarts from "echarts";

export function useResizeChart(
  chartRef: Ref<HTMLElement | null>,
  setChartData: any
) {
  const chartInstance = ref<echarts.ECharts | null>(null);

  const initChart = async () => {
    if (chartRef.value) {
      chartInstance.value = markRaw(echarts.init(chartRef.value));
      const chartOption = await setChartData();
      chartInstance.value.setOption(chartOption);
    }
  };
  const resizeChart = () => {
    if (chartInstance.value) {
      chartInstance.value.resize();
    }
  };
  onMounted(() => {
    initChart();
    resizeChart();
    window.addEventListener("resize", resizeChart);
  });
  onUnmounted(() => {
    if (chartInstance.value) {
      chartInstance.value.dispose();
    }
    window.removeEventListener("resize", resizeChart);
  });
}
