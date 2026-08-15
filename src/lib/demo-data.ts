import type { BirthInput, ChartPalace } from "./types";

export const defaultBirthInput: BirthInput = {
  schemaVersion: 1,
  displayName: "Lá số của tôi",
  relation: "self",
  birthDate: "1996-08-18",
  calendarType: "solar",
  birthTime: "08:30",
  timeAccuracy: "exact",
  gender: "female",
  birthPlace: "Hà Nội, Việt Nam",
  timezone: "Asia/Ho_Chi_Minh",
};

const names = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
const branches = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const majors = ["Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh", "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương"];

export const demoPalaces: ChartPalace[] = names.map((name, index) => ({
  id: `palace-${index + 1}`,
  name,
  earthlyBranch: branches[index],
  stars: [
    { id: `major-${index}`, name: majors[index], kind: "major", state: index % 4 === 0 ? "miếu" : index % 3 === 0 ? "vượng" : "bình" },
    { id: `support-${index}`, name: index % 2 ? "Văn Xương" : "Tả Phù", kind: "supporting" },
  ],
}));

export const articles = [
  { tag: "Nhập môn", title: "Bắt đầu đọc lá số Tử Vi từ đâu?", description: "Lộ trình ngắn gọn giúp bạn làm quen với 12 cung và các nhóm sao.", time: "6 phút đọc" },
  { tag: "12 cung", title: "Cung Mệnh nói lên điều gì?", description: "Hiểu đúng vai trò của cung Mệnh và cách đặt nó trong toàn bộ lá số.", time: "8 phút đọc" },
  { tag: "Kiến thức", title: "Chính tinh và phụ tinh: cách phân biệt", description: "Một cách nhìn hệ thống, dễ ghi nhớ dành cho người mới.", time: "5 phút đọc" },
];
