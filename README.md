# VKU Study

Ứng dụng tự học đại cương bằng tiếng Việt. Môn đầu tiên là Kinh tế chính trị Mác – Lênin. Pháp luật đại cương đang chờ dữ liệu. Dự án độc lập của sinh viên, chưa có đáp án do giảng viên phê duyệt.

## Dùng ngay

Chọn kế hoạch ở **Hôm nay** hoặc bắt đầu với mặc định học từ đầu. Chọn **Theo chương** để tìm theo từ khóa, số câu Word hoặc mở công thức. Khi luyện, chọn đáp án để chấm ngay. Khi thi, bạn có thể đổi đáp án tới khi nộp hoặc hết giờ. Đề thi do bạn cấu hình, không đại diện cho cấu trúc thi của trường.

- Web có 115 câu tình huống bổ sung và 36 bản hiệu chỉnh, gồm các bài tính. Câu và phương án dùng ID ổn định độc lập với thứ tự hiển thị. Đề loại các biến thể cùng nhóm.
- Tại **Luyện tập → Câu hiệu chỉnh**, chọn **Luyện 21 câu đã sửa** để làm riêng các bản thay cho 21 đề gốc còn nghi vấn. Nút **Luyện cả 36 câu hiệu chỉnh** mở toàn bộ phần này. Trong **Theo chương → Cần xác nhận**, bạn có thể xem lý do và làm từng câu đã sửa. Các phiên này giữ nguyên danh sách câu hỏi khi trả lời sai.
- Trên [VKU Study](https://vku-gen-eds.vercel.app/), mở **Theo chương** rồi bấm số trang, chẳng hạn [C2 trang 2](https://vku-gen-eds.vercel.app/?slide=2-2). Slide mở trong cửa sổ nổi giữa màn hình. Có thể phóng to, chuyển trang bằng phím mũi tên hoặc nhập số trang. Bấm **Quay lại** để tiếp tục học.
- Chọn **Luyện đủ 156 câu** ở **Hôm nay** hoặc **Luyện tập**. Bộ này giữ 135 câu gốc và thay đúng 21 câu có vấn đề bằng bản hiệu chỉnh cùng số. Mặc định giữ nguyên thứ tự trong Word. Từng vị trí xuất hiện một lần, kể cả các câu gần nghĩa. Không tự chèn câu ôn vào lượt này. Website tự tải bộ câu hỏi đã kiểm tra và lưu vào IndexedDB để dùng lại. Nếu kết nối gián đoạn, bấm **Thử tải lại**.
- Bấm **Đảo đề** trên trang **Hôm nay** hoặc dùng hai ô **Đảo thứ tự câu hỏi** và **Đảo thứ tự đáp án** trong **Luyện tập**. Bật một hoặc cả hai, hoặc bỏ chọn cả hai để luyện theo Word. Mỗi hồ sơ lưu lựa chọn riêng. Tạm nghỉ và tải lại trang giữ nguyên thứ tự đang làm. Chọn **Luyện lại 156 câu** ở màn hình kết quả để tạo lượt mới.
- Đề cương tháng 11/2024 có 46 mục. 156 câu Word gồm 135 câu có lời giải tham khảo đủ điều kiện và 21 câu cần xác nhận. Xem [báo cáo chi tiết](COVERAGE.md) và **Theo chương → Cần xác nhận**. Đáp án được xác định trước khi chạy. Không có dịch vụ AI chấm bài.
- Thử tìm số 8, chọn C, xem trang 8 và 10 của chương 2 rồi quay lại. Câu trả lời và trạng thái trợ giúp giữ nguyên. Kết quả đoán đúng, dùng gợi ý hoặc tự báo chưa chắc được hẹn lại. Chỉ ghi nhận đã nắm sau hai biến thể độc lập vào hai ngày khác nhau kể từ lỗi gần nhất.
- Chọn biểu tượng hồ sơ ở góc phải để chuyển người học, xuất, nhập và xóa tiến độ. Hồ sơ là phân vùng cục bộ, không phải tài khoản bảo mật. Không xóa dữ liệu trang web trước khi sao lưu. Khi chuyển trình duyệt hoặc tên miền, chờ tải xong bộ câu gốc trước khi nhập tiến độ. Báo lỗi lưu cục bộ và có thể xuất ở Sổ ôn.
- Dữ liệu người học nằm trong localStorage theo hồ sơ và môn. Tệp PDF và JSON dùng chung giữa hồ sơ trong cùng trình duyệt và tên miền. Bản sao lưu không chứa PDF hoặc đề gốc. Xóa dữ liệu trang trong trình duyệt sẽ xóa cả học liệu và tiến độ.

## Chạy trên máy

Dùng Node.js 24 và npm. Chạy các lệnh tại thư mục dự án.

```sh
npm ci
npm run dev
npm run build
npm test
npm run report
npx playwright install chromium
npm run e2e
```

Mở địa chỉ localhost mà Vite in ra. Khi triển khai tĩnh, dùng HTTPS để đọc tệp và tạo ID phiên. Bản build nằm ở `dist`. Script predev và bản dựng chép bộ giải mã PDF.js và giấy phép đi kèm từ thư viện đã cài. Không dùng CDN.

Hai bài kiểm thử tích hợp tệp sẽ bỏ qua nếu thiếu biến môi trường `STUDY_FILES`. Có thể chỉ định Chromium bằng `CHROMIUM`. Ví dụ trên PowerShell với các tệp gốc nằm trong Downloads.

```powershell
$env:STUDY_FILES = "$HOME/Downloads"
python scripts/verify_sources.py $env:STUDY_FILES
npm run e2e
```

Trình kiểm tra Python 3 dùng thư viện chuẩn để đối chiếu 46 gạch đầu dòng, số thứ tự, 156 câu, 624 lựa chọn và dấu vân tay tệp. Không đưa tài liệu gốc hoặc thư mục thử nghiệm lên máy chủ. Kiểm thử giao diện cục bộ chạy trên cổng 4173.

## Cập nhật nội dung và thêm môn

1. Dùng `src/course.ts` làm mẫu cho cấu hình môn, mã duy nhất, phiên bản, chương, dấu vân tay PDF, các kỹ năng và các trang liên quan. Mỗi dòng kỹ năng gồm ID, trang, tên, câu dẫn, mẹo và nhóm khái niệm. Mỗi nhóm có nhãn, tình huống và lý do phân biệt. Giữ nguyên ID và thứ tự đối với nội dung đã phát hành. Khi sửa nghĩa câu hoặc phương án, cấp ID mới và liên kết nhóm tương đương.
2. Tạo mô-đun như `src/review.ts` với dữ liệu chấm riêng và liên kết tới các câu nguyên bản qua số gốc. Mỗi bản ghi có mã, trang, kỹ năng, đáp án và lý do từng lựa chọn. Chỉ đưa câu đã đối chiếu vào bộ chấm. Ghi cảnh báo và bản hiệu chỉnh riêng. Thêm mục trùng vào danh sách nhóm. Bổ sung kiểm thử và tạo lại báo cáo.
3. Đăng ký môn mới trong hộp chọn môn của `src/main.tsx`, truyền bộ dữ liệu môn được chọn vào giao diện và bộ gợi ý, thay các khối riêng của môn như công thức, bảng độc quyền và danh sách cặp dễ nhầm. Thay các giả định chương 2–6 trong bộ chọn chương, bài thử và trình đọc PDF khi môn mới có cấu trúc khác. Chuyển khóa lưu trữ theo mã môn và phiên bản. Hiện chỉ có một môn hoạt động.
4. Quy tắc chấm, lập lịch 1, 3, 7 ngày và chống nộp trùng nằm ở `src/engine.ts`. Trình đọc tệp nằm ở `src/reader.tsx`. Chạy lại kiểm thử logic, giao diện và build trước khi phát hành.

## Phạm vi kiểm thử

Bộ kiểm thử bao gồm tính toàn vẹn bộ câu, loại câu lỗi và câu trùng, đảo phương án, hẹn ôn và mở lại kỹ năng, câu xen kẽ, hết giờ và nộp một lần. Playwright chạy trên Chromium tại 360 và 1366 px, kiểm tra khôi phục, đổi hồ sơ, câu 8 và 10, dữ kiện câu 153, hỗ trợ trước khi chọn, đánh dấu, ghi chú, nhập và xuất, năm tệp PDF và ẩn lời giải lúc thi. Chưa kiểm thử trên Safari hoặc thiết bị di động thật.

## Câu hỏi và slide trên Vercel

Vercel chạy `npm run build:study`. Bản này kèm `questions.json` rút gọn gồm 135 câu, 260 ảnh WebP của chương 2–6 và danh sách mã kiểm tra. Người truy cập có thể lưu câu hỏi và ảnh. Tệp Word, PDF và JSON nguồn không có trong bản triển khai.

Khi đóng gói, chương trình ưu tiên thư mục `study-seed/` hoặc `private/materials/ktct-v2/`. Với mỗi tệp còn thiếu, chương trình tải lại tệp đó từ bản đang chạy tại vku-gen-eds.vercel.app. Nếu trang web ngừng hoạt động, tạo lại bộ học liệu tại máy bằng lệnh prepare_materials.py bên dưới trước khi triển khai. Bản dựng sẽ dừng nếu mã SHA-256 của bộ câu hỏi, danh sách trang hoặc bất kỳ ảnh nào không khớp.

```powershell
npm run build:study
$env:SLIDES_TEST = "1"
$env:PACKAGED_TEST = "1"
npm run e2e -- tests/slides.spec.ts tests/packaged.spec.ts
Remove-Item Env:SLIDES_TEST, Env:PACKAGED_TEST
```

## Bản cục bộ kèm câu hỏi

Khi đảo câu hỏi, **Danh sách câu** dùng vị trí trong lượt luyện và mỗi câu vẫn hiện số trong tài liệu. Khi giữ thứ tự gốc, danh sách dùng số in trong Word, từ 1 đến 106 rồi từ 111 đến 160. Bộ đếm tiến độ vẫn chạy liên tục từ 1 đến 156. Chọn **Tạm nghỉ** rồi **Tiếp tục học** để trở lại đúng vị trí. Bạn vẫn có thể chọn **Luyện riêng 135 câu gốc** ở **Luyện tập**. Thi thử chọn tối đa 109 nhóm câu Word, chọn ngẫu nhiên một biến thể trong mỗi nhóm. Khi trang có sẵn slide, bấm liên kết trang để xem. Ảnh mở trực tiếp từ trang đã chọn. Nếu tải lỗi, chọn **Thử lại**.

Lệnh `npm run build` đóng gói cùng bộ học liệu như Vercel. Khi chạy `npm run dev`, máy chủ dùng các tệp đã chuẩn bị nếu có và lấy tệp còn thiếu từ bản Vercel. Chế độ thử thủ công `npm run dev -- --mode manual` dành riêng cho kiểm thử nạp tệp. Có thể tạo riêng bản chứa đúng 135 câu đủ điều kiện và ảnh của từng trang trong 5 bộ slide. Chỉ phân phối bản có học liệu khi được phép chia sẻ. Người có quyền truy cập bản này có thể lưu lại câu và ảnh. Không có biện pháp chống sao chép phía trình duyệt.

```powershell
python scripts/verify_sources.py "$HOME/Downloads"
python scripts/prepare_materials.py "$HOME/Downloads" --slides
npm run bundle:all
$env:PACKAGED_TEST = "1"
npm run e2e -- tests/packaged.spec.ts
```

Cần Python có pypdfium2 và Pillow hỗ trợ WebP để xuất slide. Nếu phiên bản trình kết xuất khác, hãy kiểm tra lại ảnh và cập nhật dấu vân tay danh sách trang trong src/materials.ts. Với bản chỉ có câu hỏi, bỏ --slides và dùng npm run bundle:questions. Thành phẩm nằm trong private/preview-all hoặc private/preview-questions. Hai thư mục xem thử được loại khỏi Git và Vercel. Mỗi trang có ảnh riêng, chỉ tải lúc cần. Bản đã nhúng không chứa Word, JSON ngân hàng ban đầu hay tệp PDF nguyên bản.
