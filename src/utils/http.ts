import service from "./axios";

interface ResponseData {
  code: number;
  data: any;
  message: string;
}

// GET
function get(url: string, params?: any): Promise<ResponseData> {
  return service.get(url, { params });
}

// POST
function post(url: string, data?: any): Promise<ResponseData> {
  return service.post(url, data);
}

export { post, get };
