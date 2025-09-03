import httpRequest from "../utils/httpRequest";

export const getById = async (chapterId) => {
  const res = await httpRequest.get(`/chapters/id/${chapterId}`);
  console.log(res);

  return res.data;
};
export default {
  getById,
};
