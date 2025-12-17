import { get } from "@/utils/http";

const Api = {
  TypeList: "/document",
} as const;

function typeListApi() {
  return get(Api.TypeList);
}

export { typeListApi };
