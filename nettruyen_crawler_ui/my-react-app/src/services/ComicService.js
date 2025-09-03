import httpRequest from "../utils/httpRequest";

export const getAll = async () => {
  const data = await httpRequest.get("/comics");
  return data;
};
export const getByslug = async (slug) => {
  const res = await httpRequest.get(`/comics/slug/${slug}`);
  return res.data;
};
export default {
  getAll,
  getByslug,
};
