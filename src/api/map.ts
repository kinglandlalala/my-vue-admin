import { post } from "@/utils/http";

const mapApi = {
  MapList: "/mapList",
} as const;

function getMapList() {
    return post(mapApi.MapList);
}

export { getMapList };