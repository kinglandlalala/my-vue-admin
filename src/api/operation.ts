import { post, get } from "@/utils/http";

const Api = {
  BatchDelete: "/batchDelete",
  CityList: "/cityList",
} as const;

function batchDelete(order: string[]) {
    return post(Api.BatchDelete, order)
}

function getCityList() {
  return get(Api.CityList);
}
export { batchDelete, getCityList }
