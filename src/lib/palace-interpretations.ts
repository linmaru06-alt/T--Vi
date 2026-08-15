export type PalaceInterpretation = {
  summary: string;
  strengths: string[];
  cautions: string[];
  reflection: string;
};

const interpretations: Record<string, PalaceInterpretation> = {
  "palace-1": { summary: "Cung Mệnh thường được dùng để tham khảo khí chất, cách phản ứng và xu hướng phát triển bản thân.", strengths: ["Khả năng tự nhận thức", "Cách thể hiện bản thân", "Động lực phát triển"], cautions: ["Không nên dùng một cung để kết luận toàn bộ con người", "Cần xem cùng các cung liên hệ"], reflection: "Điểm mạnh nào của bạn đang được sử dụng đúng chỗ?" },
  "palace-2": { summary: "Cung Phụ Mẫu gợi mở cách nhìn về nền tảng gia đình, sự nâng đỡ và cách giao tiếp giữa các thế hệ.", strengths: ["Nguồn lực từ gia đình", "Kinh nghiệm được truyền lại", "Khả năng thấu hiểu thế hệ"], cautions: ["Tránh quy trách nhiệm tuyệt đối cho gia đình", "Hoàn cảnh thực tế luôn quan trọng hơn biểu tượng"], reflection: "Bạn muốn cải thiện điều gì trong cách kết nối với gia đình?" },
  "palace-3": { summary: "Cung Phúc Đức thường được tham khảo khi suy ngẫm về đời sống tinh thần, giá trị bền vững và cảm giác an tâm.", strengths: ["Nội lực tinh thần", "Giá trị sống", "Khả năng phục hồi"], cautions: ["Không đồng nhất phúc đức với may rủi", "Nên tập trung vào hành động có thể chủ động"], reflection: "Điều gì giúp bạn cảm thấy bình an và có ý nghĩa?" },
  "palace-4": { summary: "Cung Điền Trạch gợi mở mối quan hệ với không gian sống, tài sản và nhu cầu xây dựng nền tảng ổn định.", strengths: ["Khả năng vun đắp", "Ý thức về sự ổn định", "Tổ chức không gian sống"], cautions: ["Không dùng luận giải để quyết định mua bán tài sản", "Cần cân nhắc điều kiện tài chính thực tế"], reflection: "Không gian sống hiện tại hỗ trợ bạn như thế nào?" },
  "palace-5": { summary: "Cung Quan Lộc thường được dùng để suy ngẫm về nghề nghiệp, trách nhiệm và cách tạo giá trị trong công việc.", strengths: ["Định hướng nghề nghiệp", "Tinh thần trách nhiệm", "Khả năng tạo ảnh hưởng"], cautions: ["Không xem đây là chỉ dẫn nghề nghiệp duy nhất", "Kỹ năng và cơ hội thực tế vẫn quyết định"], reflection: "Công việc nào khiến bạn vừa có động lực vừa thấy hữu ích?" },
  "palace-6": { summary: "Cung Nô Bộc gợi mở cách xây dựng quan hệ bạn bè, đồng nghiệp và mạng lưới hỗ trợ.", strengths: ["Khả năng hợp tác", "Xây dựng cộng đồng", "Trao đổi nguồn lực"], cautions: ["Không dán nhãn người khác theo lá số", "Niềm tin cần dựa trên hành vi thực tế"], reflection: "Mối quan hệ nào đang giúp hai bên cùng tiến bộ?" },
  "palace-7": { summary: "Cung Thiên Di thường được tham khảo về cách thích nghi khi bước ra môi trường mới và tương tác với xã hội.", strengths: ["Khả năng thích nghi", "Mở rộng trải nghiệm", "Giao tiếp bên ngoài"], cautions: ["Không dùng để dự báo chắc chắn chuyến đi", "Cần chuẩn bị theo điều kiện thực tế"], reflection: "Môi trường nào giúp bạn thể hiện phiên bản tốt nhất?" },
  "palace-8": { summary: "Cung Tật Ách mang tính biểu tượng về thói quen, sức bền và cách chăm sóc trạng thái thân–tâm.", strengths: ["Nhận biết giới hạn", "Xây dựng thói quen lành mạnh", "Khả năng hồi phục"], cautions: ["Không dùng để chẩn đoán bệnh", "Mọi lo ngại sức khỏe cần trao đổi với chuyên gia y tế"], reflection: "Thói quen nhỏ nào có thể giúp bạn khỏe và cân bằng hơn?" },
  "palace-9": { summary: "Cung Tài Bạch gợi mở thái độ với tiền bạc, nguồn lực và cách tạo ra giá trị vật chất.", strengths: ["Quản lý nguồn lực", "Nhận biết giá trị", "Khả năng lập kế hoạch"], cautions: ["Không phải khuyến nghị đầu tư", "Quyết định tài chính cần dữ liệu và tư vấn phù hợp"], reflection: "Bạn đang ưu tiên an toàn, tăng trưởng hay sự linh hoạt tài chính?" },
  "palace-10": { summary: "Cung Tử Tức thường được tham khảo về sự nuôi dưỡng, sáng tạo và những điều muốn trao truyền.", strengths: ["Khả năng chăm sóc", "Tinh thần sáng tạo", "Kiên nhẫn đồng hành"], cautions: ["Không dùng để khẳng định chuyện con cái", "Tôn trọng lựa chọn và hoàn cảnh cá nhân"], reflection: "Bạn muốn nuôi dưỡng điều gì để nó phát triển lâu dài?" },
  "palace-11": { summary: "Cung Phu Thê gợi mở nhu cầu trong quan hệ gắn bó, cách hợp tác và bài học về đồng hành.", strengths: ["Khả năng cam kết", "Học cách chia sẻ", "Xây dựng quan hệ bình đẳng"], cautions: ["Không dự đoán chắc chắn hôn nhân", "Không đánh giá tương hợp chỉ từ một cung"], reflection: "Một mối quan hệ lành mạnh cần điều gì từ cả hai phía?" },
  "palace-12": { summary: "Cung Huynh Đệ thường được tham khảo về quan hệ ngang hàng, anh chị em và cách chia sẻ trách nhiệm.", strengths: ["Tinh thần tương trợ", "Học hỏi qua khác biệt", "Chia sẻ trách nhiệm"], cautions: ["Tránh áp đặt kỳ vọng lên người thân", "Mỗi quan hệ cần được nhìn trong hoàn cảnh riêng"], reflection: "Bạn có thể chủ động tạo kết nối tích cực nào trong gia đình?" },
};

export function getPalaceInterpretation(id: string) {
  return interpretations[id] ?? interpretations["palace-1"];
}
