// src/utils/formatImageUrl.js
const BASE_URL = "http://localhost:3000"; // ⚡ đổi thành URL backend của bạn

export function formatImageUrl(path) {
  if (!path) return "/placeholder.svg"; // nếu không có ảnh thì hiện ảnh mặc định
  if (path.startsWith("http")) return path; // nếu backend trả full url thì dùng luôn
  return `${BASE_URL}${path}`; // nếu chỉ là path tương đối thì nối BASE_URL
}
