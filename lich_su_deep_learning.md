# Lịch sử và Góc nhìn Hình học của Deep Learning

## 1. Sự hoài nghi và Mùa đông AI (Trước 1980s)
* **Nội dung:** Khái niệm sơ khởi về mạng nơ-ron nhân tạo (Perceptron). Sự sụp đổ niềm tin khi Marvin Minsky chứng minh Perceptron 1 lớp không giải được bài toán XOR cơ bản.
* **Bản chất:** Các mô hình tuyến tính bất lực trước dữ liệu không thể phân tách phẳng. Tiền tài trợ bị cắt, Deep Learning đi vào "Mùa đông AI".

## 2. UAT – Lời biện hộ bất lực của Toán học (1989 - 1991)
* **Nội dung:** Cybenko và Hornik chứng minh Định lý xấp xỉ vạn năng (UAT). Bằng toán học, họ khẳng định mạng thần kinh có thể mô phỏng mọi hàm số.
* **Sự thật tàn khốc:** Dù lý thuyết đã chứng minh nó vô địch, thực tế không ai huấn luyện nổi mạng nhiều lớp vì thiếu dữ liệu và hiện tượng tiêu biến đạo hàm (Vanishing Gradient). Toán học đúng, nhưng công nghệ thời đó chưa đủ sức thực thi.

## 3. Giả thuyết Đa tạp – Hiểu về hình dáng dữ liệu (Đầu 2000s)
* **Nội dung:** Các nhà nghiên cứu bắt đầu nhận ra bản chất của dữ liệu thực tế. Thay vì bơi trong không gian hàng triệu chiều tĩnh lặng, dữ liệu thực chất bám trên các đa tạp (manifold) có số chiều thấp, bị vò nát và xoắn bện.
* **Chuyển biến tư duy:** Nhiệm vụ của Deep Learning chuyển từ "khớp hàm số" sang "gỡ rối không gian hình học".

## 4. Cú hích AlexNet – Thực nghiệm đè bẹp Lý thuyết (2012)
* **Nội dung:** Alex Krizhevsky kết hợp GPU, tập dữ liệu khổng lồ ImageNet và hàm ReLU (để phá vỡ Vanishing Gradient).
* **Kết quả:** Mô hình đè bẹp các thuật toán truyền thống. Đây là lúc thực nghiệm chính thức bắt kịp và giải phóng sức mạnh mà UAT đã tiên đoán từ 23 năm trước. Sự kiện này kích nổ kỷ nguyên AI hiện đại.

## 5. Ứng dụng hình học: Tại sao layer đầu lại cực lớn? (Hiện tại)
* **Nội dung:** Khớp nối lịch sử với kiến trúc mạng ngày nay. Giải thích hiện tượng mở rộng không gian (Superposition/Feature Expansion).
* **Cơ chế:** Dữ liệu đầu vào (manifold) đang bị xoắn bện cực kỳ phức tạp. Bạn không thể gỡ một cuộn len rối bằng cách nhét nó vào một cái hộp nhỏ hơn. Các layer đầu tiên phải bung không gian ra (ví dụ: từ ảnh RGB 3 kênh thành 64, 128, 512 kênh/chiều) để có đủ "không gian trống" uốn nắn, kéo giãn các nếp gấp. Sau khi đa tạp được vuốt phẳng ở các không gian rộng, các layer cuối mới bắt đầu bóp nhỏ lại (bottleneck) để trích xuất đặc trưng thuần túy nhất.

---

**Trật tự này ráp nối chặt chẽ nguyên nhân - kết quả:** Lý thuyết đi trước, bị kìm hãm $\rightarrow$ Hiểu bản chất dữ liệu $\rightarrow$ Đột phá phần cứng giải phóng lý thuyết $\rightarrow$ Hình thành quy tắc thiết kế kiến trúc mạng hiện tại.
