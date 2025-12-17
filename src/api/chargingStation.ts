import { post, get } from "@/utils/http.ts";
import type { RowType } from "@/types/station";

interface ListType {
  id?: string;
  name?: string;
  status: number;
  page: number;
  pageSize: number;
}

interface RevenueType {
  name: string;
  page: number;
  pageSize: number;
}

const Api = {
  List: "/stationList",
  Edit: "/station/edit",
  Delete: "/station/delete",
  RevenueChart: "/revenueChart",
  Revenue: "/revenueList",
  CurrentList: "/currentList",
} as const;

function getList(data: ListType) {
  return post(Api.List, data);
}

//新增/编辑充电站
function edit(data: RowType) {
  return post(Api.Edit, data);
}
//删除充电站
function del(data: { id: string }) {
  return post(Api.Delete, data);
}

//营收统计图表
function revenueChart() {
  return get(Api.RevenueChart);
}

//营收统计表格
function revenueList(data: RevenueType) {
  return post(Api.Revenue, data);
}

//当前充电站列表
function currentList() {
  return post(Api.CurrentList);
}

export { getList, edit, del, revenueChart, revenueList, currentList };


