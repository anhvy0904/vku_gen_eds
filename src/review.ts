import { extra, letters, type Q } from "./course";
export type Original = {
  id: string;
  number: number;
  stem: string;
  choices: Record<string, string>;
  context?: string;
  wordParagraph: number;
};
export const duplicates = [
  [2, 36],
  [3, 13],
  [8, 32],
  [17, 40],
  [20, 35],
  [31, 89],
  [37, 90],
  [39, 68, 104],
  [42, 106],
  [52, 65, 96],
  [53, 66, 97],
  [55, 80],
  [56, 81],
  [57, 82],
  [58, 83],
  [59, 84],
  [60, 85],
  [61, 93],
  [62, 94],
  [63, 95],
  [67, 86, 98],
  [69, 99],
  [71, 100],
  [73, 101],
  [74, 102],
  [75, 103],
  [76, 105],
  [77, 87],
  [114, 120],
];
const links: Record<number, string[]> = {
  17: ["2.04"],
  21: ["2.04"],
  34: ["2.04"],
  40: ["2.04"],
  43: ["3.05"],
  46: ["2.09"],
  48: ["3.13"],
  79: ["3.02"],
  112: ["4.02"],
  126: ["4.02"],
  129: ["5.02"],
  154: ["3.13"],
  159: ["3.10"],
};
export const calculations: Record<number, string[]> = {
  152: [
    "8 giờ, 16 sản phẩm, 80 USD",
    "Tìm tổng và giá trị đơn vị",
    "Giữ cường độ và thời gian, tổng giá trị không đổi",
    "16 × 2 = 32, lấy 80 / 32",
    "80 USD và 2,5 USD mỗi sản phẩm",
  ],
  153: [
    "8 giờ, tổng 80 USD, cường độ gấp 1,5",
    "Tìm tổng giá trị trong ngày",
    "Cùng thời gian và năng suất, tổng tăng theo cường độ",
    "80 × 1,5",
    "120 USD",
  ],
  154: [
    "W = 3.000.000 USD, m′ = 200%, các chi phí tính cho cùng sản phẩm",
    "Tìm v",
    "m = 2v nên W = c + 3v",
    "(3.000.000 − 300.000 − 900.000) / 3",
    "600.000 USD",
  ],
  155: [
    "100 người, 250 USD/người, 12.500 sản phẩm, c = 250.000 USD",
    "Tìm giá trị mỗi sản phẩm",
    "Nếu c chuyển hết, W = c + V + M với M = 3V",
    "(250.000 + 25.000 + 75.000) / 12.500",
    "28 USD/sản phẩm",
  ],
  156: [
    "100 người, 250 USD/người, m′ = 300%",
    "Tìm M trong tháng",
    "M = 3 × V vì 300% là 3 lần",
    "3 × 100 × 250",
    "75.000 USD",
  ],
  157: [
    "k = 900.000 USD, c = 780.000 USD, 400 người",
    "Tìm giá trị mới bình quân mỗi người",
    "V = k − c, M = 2V. Giá trị mới bằng V + M",
    "3 × (900.000 − 780.000) / 400",
    "900 USD/người",
  ],
  158: [
    "v = 10 USD/ngày, mỗi giờ tạo 5 USD, m′ = 300%",
    "Tìm số giờ lao động mỗi người",
    "Giá trị mới một người là v + 3v, chia cho mức tạo giá trị mỗi giờ",
    "(10 + 3 × 10) / 5",
    "8 giờ",
  ],
  159: [
    "Ngày 8 giờ tăng lên 10 giờ, m′ ban đầu 300%",
    "Tìm tỷ suất sau thay đổi",
    "Theo mô hình kéo dài ngày lao động, giữ nguyên năng suất, cường độ và thời gian tất yếu. Lấy giờ thặng dư chia giờ tất yếu",
    "t = 8 / (1 + 3) = 2 giờ. (10 − 2) / 2 × 100%",
    "400%",
  ],
  160: [
    "Nhà xưởng 200.000 USD, máy 100.000 USD",
    "Tìm tư bản cố định",
    "Chỉ cộng tư liệu lao động chuyển giá trị dần, loại nguyên liệu và sức lao động",
    "200.000 + 100.000",
    "300.000 USD",
  ],
};
// số, kỹ năng, trang PDF, khóa ổn định, giải thích đúng rồi đến từng nhiễu theo thứ tự gốc
const audit = `1 2.01 2 B Hai kiểu là tự cấp tự túc và sản xuất hàng hóa.|Bỏ sót một kiểu|Thêm một kiểu ngoài hai nhóm|Nhân đôi số kiểu
2 2.01 3 B Hộ tự sản xuất cho tiêu dùng của mình, thường ở quy mô nhỏ.|Trao đổi là đích của sản xuất hàng hóa|Kỹ thuật tiên tiến ở cột sản xuất hàng hóa|Giá trị cao không phải tiêu chí
3 2.01 3,5 C Mục đích sản xuất hàng hóa là trao đổi trên thị trường.|Chỉ tự dùng là tự cấp|Phủ nhận mục đích trao đổi|Vẫn cần phương tiện để sản xuất
4 2.02 4 B C2 trang 4 nêu phân công lao động xã hội và tư hữu tư liệu sản xuất. Word đoạn 121–122 nêu điều kiện khái quát hơn là sự tách biệt kinh tế giữa các chủ thể.|Công hữu không khớp điều kiện thứ hai trên slide|Máy móc có thể tăng năng suất nhưng không phải điều kiện ra đời|Chế độ cộng sản không phải điều kiện trên slide
5 2.01 5 A Trao đổi, tính tư nhân và xã hội cùng mục đích giá trị là ba dấu hiệu trên slide.|Thiếu mặt tư nhân|Đây là tự cấp|Trái với mục đích giá trị
6 2.03 6 ? Phương án B lỗi chữ và thiếu điều kiện sản phẩm lao động thỏa mãn nhu cầu qua trao đổi.
7 2.03 7 B Theo tiêu chí hình thái, có hữu hình và vô hình.|Bỏ qua dịch vụ|Slide chỉ chia hai loại|Đếm ví dụ thay cho nhóm
8 2.04 8,10 B Hãy tự hỏi “Vật này giúp mình làm gì?”. Công dụng của áo mưa là giúp người mặc tránh ướt.|Đây là tỷ lệ trao đổi giữa các hàng hóa|Lao động kết tinh trong sản phẩm thuộc khái niệm giá trị|Thời gian lao động xã hội cần thiết đo lượng giá trị
9 2.04 9 C Bốn ý gồm cơ sở tự nhiên, tính vĩnh viễn, biểu hiện khi dùng và khả năng phát hiện thêm công dụng.|Thiếu hai đặc trưng|Còn ý về tiến bộ khoa học|Slide chỉ liệt kê bốn ý
10 2.04 10,8 C Giá trị là lao động xã hội của người sản xuất kết tinh trong hàng hóa.|Tính hữu ích là giá trị sử dụng|Tỷ lệ trao đổi là hình thức biểu hiện|Công dụng thuộc giá trị sử dụng
11 2.04 11 B Giá trị biểu hiện quan hệ xã hội giữa người sản xuất và mang tính lịch sử.|Thiếu một trong hai ý|Thừa một ý|Bốn ý là của giá trị sử dụng
12 2.04.relation 12,13 B Hai thuộc tính thống nhất trong cùng hàng hóa dù khác mục đích thực hiện.|Tách rời trái với sự thống nhất|Bỏ mất giá trị|Đánh đồng giá trị với biểu hiện trao đổi
13 2.01 3,5 C Làm ra sản phẩm để mua bán là dấu hiệu quyết định.|Phủ định trao đổi|Tích trữ gia đình không phải đích trao đổi|Tự dùng thuộc kiểu tự cấp
14 2.02 4 B Word đoạn 106–107 nêu sự chuyên môn hóa theo ngành và lĩnh vực trong xã hội.|Phạm vi gia đình quá hẹp|Một ngành chưa bao quát xã hội|Gắn kết là hệ quả
15 2.02 4 B Word đoạn 108–111 nêu tính độc lập về kinh tế và lợi ích riêng.|Đây là hệ quả của phân công|Tách biệt gắn với quyền sở hữu|Chủ thể độc lập vẫn phải trao đổi
16 2.06 29 B Word đoạn 128 và chức năng thước đo cho thấy giá cả biểu hiện giá trị bằng tiền.|Công dụng không phải tiền|Chi phí chỉ là một bộ phận|Đó là giá trị sử dụng
17 2.05 15,17 B Lao động trừu tượng tạo ra giá trị.|Lao động cụ thể tạo công dụng|Cá nhân khác mức xã hội|Tự nhiên quyết định công dụng
18 2.09 43 A Điều tiết, khuyến khích cải tiến và phân hóa là ba tác dụng.|Chiều tác động bị đảo|Không chỉ giới hạn ở ngành|Lợi nhuận không tự động tăng
19 2.04.amount 20,22,23 B Năng suất và độ phức tạp làm thay đổi lượng giá trị đơn vị.|Tính hữu ích thuộc công dụng|Cường độ tăng làm tổng tăng, đơn vị giữ nguyên|Phân công là điều kiện ra đời
20 2.04.measure 19,18 B Lượng giá trị đo bằng thời gian lao động xã hội cần thiết.|Giá có thể lệch giá trị|Công dụng không đo lao động|Công cụ là phương tiện
21 2.05 15,17 C Lao động trừu tượng tạo giá trị hàng hóa.|Giá trị sử dụng do lao động cụ thể tạo ra|Đây là biểu hiện qua tỷ lệ trao đổi|Công dụng do lao động cụ thể
22 2.04 11 B C2 trang 11 và Word đoạn 135 gọi giá trị hàng hóa là phạm trù lịch sử vì nó gắn với sản xuất hàng hóa.|Giá trị không phải thuộc tính tự nhiên của vật|Tính xã hội nói về quan hệ giữa những người sản xuất, chưa chỉ ra phạm vi lịch sử|Kinh tế là cách gọi rộng hơn tiêu chí đang xét
23 2.04.amount 22 B Năng suất tăng gấp đôi thì giá trị đơn vị giảm một nửa khi giữ các yếu tố khác.|Tỷ lệ thuận là với sản lượng|Có quan hệ nghịch|Cầu ảnh hưởng giá cả
24 2.05 14,16 B Lao động cụ thể mang hình thức một nghề có ích.|Đã bỏ qua nghề|Đây là lao động trừu tượng|Thời gian không định nghĩa hình thức
25 2.04.measure 41,45,46 B Word đoạn 139 xác định hao phí riêng của cơ sở tạo giá trị cá biệt.|Đây là mức xã hội|Nhu cầu tác động tới cầu|Công dụng thuộc thuộc tính khác
26 2.04.amount 23 A Word đoạn 140–141 quy lao động phức tạp về bội số lao động giản đơn.|Cường độ là mức khẩn trương|Không phải thuộc tính tự nhiên|Không cần đào tạo là giản đơn
27 2.04.amount 20 ? Slide không chứng minh khẳng định tuyệt đối ở Word đoạn 142. Các phương án về phạm vi ảnh hưởng chồng lấn.
28 2.09 43,40,47,54 B Theo Word đoạn 143–144, đề hỏi quy luật kinh tế cơ bản. C2 trang 40 và 43 gắn quy luật giá trị với việc điều tiết sản xuất và lưu thông.|Cung cầu ảnh hưởng giá cả nhưng không phải quy luật cơ bản được hỏi|Cạnh tranh cũng chi phối thị trường nhưng không phải quy luật cơ bản trong ngữ cảnh này|Giá cả là biểu hiện bằng tiền của giá trị
29 2.06 25,26,27,28 B Hình thái ngẫu nhiên xuất hiện khi trao đổi còn sơ khai.|Chung đứng thứ ba|Tiền đứng cuối|Đầy đủ là bước thứ hai
30 2.06 25,26,27,28 C Sau giản đơn và mở rộng là hình thái chung.|Đây là bước một|Đây là bước hai|Đây là bước bốn
31 2.06 24 A Tiền là hàng hóa đặc biệt làm vật ngang giá chung.|Thanh toán là một chức năng|Bỏ mất vai trò đặc biệt|Vai trò ngang giá có tính xã hội
32 2.04 8,9 B Công dụng hữu ích giúp thỏa mãn nhu cầu.|Do thuộc tính tự nhiên của vật|Hai thuộc tính không xếp cao thấp|Công dụng biểu hiện trong tiêu dùng
33 2.05 16 B Trừu tượng hóa nghề để xét hao phí sức lực chung.|Đây là lao động cụ thể|Phân công là chuyên môn hóa|Vẫn hao phí sức lực
34 2.05 15,17 A Lao động có ích theo nghề tạo giá trị sử dụng.|Tỷ lệ trao đổi không phải công dụng|Giá trị do lao động trừu tượng|Số lượng không phải thuộc tính cần xác định
35 2.04.measure 18,19 B Thời gian xã hội cần thiết đo lượng lao động kết tinh.|Tính hữu ích là thuộc tính khác|Hình thức nghề tạo công dụng|Phân công là điều kiện trao đổi
36 2.01 3 C Sản phẩm tự cấp phục vụ người sản xuất và gia đình.|Thị trường là nơi trao đổi|Nhà nước là chủ thể khác|Bán cho người khác là trao đổi
37 2.09 50 C Trong mô hình trên slide, khi cầu vượt cung thì giá vượt giá trị.|Dư cung làm giá thấp|Cân bằng cho giá bằng giá trị|Bỏ qua tác động của cung cầu
38 2.09 42 B Giá có thể cao, thấp hoặc bằng giá trị, lấy giá trị làm trục.|Giá trị khác tỷ lệ trao đổi|Có lúc giá cả cao hơn|Giá trị là cơ sở
39 3.13 53,54 B Word đoạn 205 và C2 trang 50 cho giá bán vượt giá trị, trừ cùng chi phí thì p lớn hơn m.|Đây là khi giá thấp|Bán ngang giá mới bằng|Giá bán ảnh hưởng lợi nhuận
40 2.05 15,17 C Giá trị do lao động trừu tượng tạo ra.|Công dụng là thuộc tính khác|Hình thức nghề tạo công dụng|Cung cầu tác động giá cả
41 3.01 3,4,7 A Tư bản xuất phát từ tiền và kết thúc với T′ lớn hơn T.|Đây là lưu thông giản đơn|Thiếu phần tăng thêm|Xuất phát từ hàng
42 3.01 3,4 ? Đề ghép vận động tư bản với lưu thông giản đơn. H – T – H và T – H – T′ có mục đích khác nhau.
43 3.02 13,18,23 B Sử dụng sức lao động làm thuê tạo giá trị mới dôi ra.|Tiền lương là giá cả sức lao động|Tư liệu chỉ chuyển giá trị|Địa tô là hình thức phân chia
44 3.04 11 A Phương án này mô tả trường hợp ở Word đoạn 185–186. Mất hết tư liệu sản xuất thỏa điều kiện không có đủ tư liệu ở C3 trang 11. Không nhất thiết phải mất hết trong mọi trường hợp.|Có đủ tư liệu thì không thỏa điều kiện thứ hai|Quy mô tư bản không thay cho hai điều kiện của người lao động|Tư liệu tiêu dùng không phải tư liệu sản xuất
45 3.05 12,13 B Sức lao động có giá trị tái sản xuất và công dụng tạo giá trị mới.|Đều nói về trao đổi|Thiếu công dụng|Chi phí không thay cho công dụng
46 2.04.measure 19 B Mức trung bình xã hội là chuẩn đo thời gian cần thiết.|Không phải mọi điều kiện|Hiện đại nhất khác trung bình|Cá nhân có thể lệch chuẩn
47 3.05 13 A Giá trị sử dụng đặc biệt của sức lao động là khả năng tạo ra lượng giá trị lớn hơn giá trị của bản thân nó.|Vẫn có thể trao đổi|Không mô tả công dụng|Đây là thời điểm sử dụng, chưa nói lên khả năng tạo giá trị mới
48 3.02 18,49,50 C W − (c + v) = m là phần giá trị mới dôi ra do lao động tạo ra.|Trao đổi là hình thức biểu hiện|Lợi nhuận còn tùy giá bán|Chi phí chỉ gồm c và v
49 3.02 19 B Đây là phần ngày lao động sau khi đã bù giá trị sức lao động.|Đây là tất yếu|Cá biệt không phân chia ngày lao động|Chi phí gồm cả tư liệu
50 3.07 21 B Tư liệu sản xuất chuyển giá trị vào sản phẩm.|Sức lao động thuộc v|Tiêu dùng riêng không phải tư liệu|m là phần mới dôi ra
51 3.07 22,21,23 C v là phần ứng mua sức lao động.|Tư liệu thuộc c|Đó là m|Lợi nhuận là kết quả
52 3.07 28,29 C Máy và nhà xưởng chuyển dần giá trị qua hao mòn.|Nguyên liệu chuyển hết một lần|Sức lao động thuộc lưu động|Tiêu dùng cá nhân không thuộc vốn sản xuất
53 3.07 29,28 B Nguyên liệu và sức lao động thuộc phần lưu động.|Máy và nhà xưởng là cố định|Lợi nhuận không phải vốn ứng mua đầu vào|Tiêu dùng không phải loại vốn này
54 3.09 30 B Dấu phẩy trên m biểu thị tỷ suất giá trị thặng dư.|T′ là tiền thu về|v là tư bản khả biến|c là tư bản bất biến
55 3.10 33 A Kéo dài ngày lao động khi giữ phần tất yếu tạo thặng dư tuyệt đối.|Tương đối rút ngắn phần tất yếu|Siêu ngạch nhờ lợi thế cá biệt|Đây không phải tên phương pháp trên slide
56 3.10 37 B Rút ngắn phần tất yếu là cơ chế tương đối.|Tuyệt đối kéo dài ngày|Siêu ngạch nhờ năng suất riêng|Cá biệt không phải tên phương pháp
57 3.10 41,42 B Lợi thế công nghệ hạ giá trị cá biệt so với thị trường.|Không cần giảm công dụng|Kéo dài ngày là tuyệt đối|Tăng chi phí không tạo lợi thế này
58 3.09 30,56 B m′ đo trình độ bóc lột qua tỷ số m/v.|Không đo tăng trưởng|Không đo cạnh tranh|Tỷ số khác hiệu số
59 3.09 31 A Word đoạn 69 dùng M đo quy mô bằng tiền.|m′ chỉ mức độ|Chi phí không gồm m|Cá biệt không phải tổng thặng dư
60 3.11 46,58 B Word đoạn 89 dùng c/v. Đây là tỷ lệ vốn bất biến trên vốn khả biến khi cấu tạo giá trị do cấu tạo kỹ thuật quyết định và phản ánh sự thay đổi của nó. C3 chỉ nêu tên khái niệm.|Tổng c và v không phải tỷ lệ|Đây là công thức chung của tư bản|Đây là lưu thông hàng hóa giản đơn
61 3.11 46 A Tích tụ tăng vốn cá biệt bằng tư bản hóa thặng dư.|Hợp nhất là tập trung|Đây là phân loại chu chuyển|Quy mô phải tăng
62 3.11 46 A Tập trung hợp nhất các tư bản có sẵn. Giáo trình mục 4.4.2.2 bổ sung định nghĩa cho C3 trang 46, nơi slide chỉ giải thích trực tiếp tích tụ.|Đầu tư tài sản cố định không nhất thiết có hợp nhất vốn|Tư bản hóa giá trị thặng dư là tích lũy|Tăng năng suất chưa cho thấy hợp nhất vốn
63 3.11 44 A Tích lũy là biến một phần thặng dư thành tư bản bổ sung.|Không chỉ tiết kiệm vốn lưu động|Tăng sức lao động không chỉ ra nguồn|Đầu tư nói chung quá rộng
64 3.11 46,44 B Tích tụ bổ sung tư bản mới từ giá trị thặng dư nên cả vốn cá biệt và tổng vốn xã hội tăng. Xem C3 trang 44, 46 và giáo trình mục 4.4.2.2.|Đây là hệ quả của tập trung tư bản|Tư bản hóa giá trị thặng dư làm tăng tổng vốn|Không có quan hệ tất yếu với tăng lãi suất
65 3.07 28 B Tư liệu lao động chuyển giá trị từng phần qua nhiều kỳ.|Tốc độ nhanh không phải tiêu chí|Đây là giá trị đầu ra|m là giá trị dôi ra
66 3.07 29 ? Chuyển “nhanh” không đồng nghĩa chuyển toàn bộ một lần. Thiếu phương án chính xác.
67 3.13 50 A Chi phí được ký hiệu là k. Trong các biểu thức đã cho, chỉ có v + c bằng k.|m không phải chi phí|Biểu thức này bằng 2v|m′ là tỷ suất
68 3.13 53,54 B C2 trang 50 và Word đoạn 205 cho giá cao hơn giá trị, p vượt m với cùng chi phí.|Bằng m khi ngang giá|Không có điều kiện p bằng chi phí|Đảo chiều tác động
69 3.14 61 B Nhà sản xuất chia lại một phần thặng dư do lao động làm thuê tạo ra.|Công dụng không tạo khoản chia|Giá trị toàn bộ gồm cả chi phí|Giá bán không giải thích nguồn
70 2.09 42 ? Đề đảo chiều vận động giữa giá cả và giá trị, xem thêm Word đoạn 208–209.
71 3.16 64 A Địa chủ nhận phần còn lại sau khi trừ lợi nhuận bình quân.|Vốn lưu động là đầu vào|Thu nhập bán hàng quá rộng|Tỷ lệ trao đổi khác tiền thuê đất
72 3.16 66 B Chênh lệch có loại I, II và còn có tuyệt đối.|Đặc biệt không phải nhóm trong slide|Chung không phải nhóm trên slide|Cách chia này bỏ qua chênh lệch
73 3.16 66 A Loại I xuất phát từ điều kiện tự nhiên thuận lợi.|Đầu tư thuộc loại II|Chưa xác định nguồn lợi thế|Vốn cố định không phải tiêu chí
74 3.16 66 B Thâm canh cải tạo tạo ra chênh lệch II.|Đất tốt sẵn là loại I|Quốc tịch không phân loại|Lao động giản đơn không phải tiêu chí
75 3.16 66 A Địa tô tuyệt đối có cả khi đất không màu mỡ hay chưa thâm canh.|Giá thị trường chưa đủ xác định|Vốn lưu động không phải căn cứ|Người nhận không phân biệt các loại
76 3.13 54,23 B C3 trang 54 và Word đoạn 220–221 mô tả giá trị thặng dư dưới hình thái lợi nhuận. Nó có vẻ do toàn bộ tư bản ứng trước sinh ra. Nguồn thực sự là lao động thặng dư của người làm thuê.|Chưa nêu hình thái chuyển hóa đang xét|Tư liệu sản xuất chỉ chuyển giá trị đã có|Giá trị thặng dư là phần dôi ra ngoài chi phí
77 3.16 66 ? Word đoạn 219 nói độc quyền kinh doanh, A trộn sở hữu và kinh doanh. Slide gắn tư hữu với tuyệt đối.
78 3.15 62,63 ? Word đoạn 222 có nhận định về giá nhưng slide không xác định giá cả và giá trị nào được so sánh.
79 3.07 22,23 C Sức lao động mà nhà tư bản mua bằng v tạo ra giá trị thặng dư trong sản xuất.|Máy chỉ chuyển giá trị|Lưu động còn gồm nguyên liệu|Bất biến không tạo m
80 3.10 33 B Kéo dài ngày lao động khi thời gian tất yếu không đổi.|Năng suất xã hội liên quan tương đối|Tăng vốn v chưa nói về độ dài ngày|Rút ngắn phần tất yếu là tương đối
81 3.10 37,33 C Rút ngắn thời gian lao động tất yếu là biện pháp tạo giá trị thặng dư tương đối. Theo C3 trang 37, ngày lao động có thể giữ nguyên hoặc ngắn hơn.|Kéo dài ngày lao động là biện pháp tuyệt đối|Tăng thời gian thặng dư là kết quả chung của hai phương pháp, không giúp phân biệt|Tăng chi phí không làm ngắn thời gian tất yếu
82 3.10 41 B Công nghệ mới tạo lợi thế giá trị cá biệt thấp.|Không phải tăng tỷ lệ trao đổi|Tăng thời gian tất yếu làm giảm phần dư|Thêm giờ không hạ giá trị cá biệt
83 3.09 30,56 A m′ biểu hiện mức độ bóc lột lao động làm thuê.|Công dụng không phải tỷ lệ|Giá cả biểu hiện bằng tiền|Không đo lợi nhuận riêng của v
84 3.09 31 A M phản ánh quy mô bằng tiền theo Word đoạn 69.|c là đầu vào|Công dụng không đo bằng M|V là cơ sở tính
85 3.11 46,58 ? B mới mô tả cấu tạo giá trị. Định nghĩa cấu tạo hữu cơ cần thêm quan hệ với cấu tạo kỹ thuật theo giáo trình mục 4.4.2.1. Khác câu 60 chỉ hỏi ký hiệu.
86 3.13 50 ? A và B đều cho cùng biểu thức chi phí c + v.
87 3.16 66 ? Độc quyền tư hữu gắn với địa tô tuyệt đối. Thiếu phương án độc quyền kinh doanh.
88 2.09 42 ? Thiếu lựa chọn ghi đúng “giá trị hàng hóa”, cụm “giá trị lao động” dễ làm sai khái niệm.
89 2.06 24 A Tiền có vai trò vật ngang giá chung.|Thanh toán là chức năng|Lưu thông là chức năng|Ổn định không phải định nghĩa
90 2.09 50 A Theo mô hình cung cầu, thiếu cung làm giá cao hơn giá trị.|Dư cung cho chiều ngược lại|Giá tăng không đủ để kết luận giá trị tăng|Không suy ra giá trị giảm
91 2.06 29 C Công cụ sản xuất không thuộc năm chức năng tiền tệ.|Lưu thông làm trung gian|Thanh toán dùng trả nợ|Cất trữ bảo lưu của cải
92 2.06 29 A Phạm vi trao đổi giữa các nước làm xuất hiện tiền tệ thế giới.|Cất trữ trong nước thiếu yếu tố quốc tế|Nội địa khác trao đổi quốc tế|Duy trì giá trị chưa nói phạm vi
93 3.11 46 B Tích tụ làm lớn vốn cá biệt nhờ tư bản hóa thặng dư.|Đầu tư công nghệ chưa chỉ ra nguồn|Hợp nhất là tập trung|Chia nhỏ ngược với tích tụ
94 3.11 46 A Các tư bản nhỏ có sẵn hợp thành một tư bản cá biệt lớn hơn. Đây là tập trung theo giáo trình mục 4.4.2.2, khác với tích tụ trên C3 trang 46.|Hợp nhất tự nó không làm tăng tổng tư bản xã hội|Mở rộng một xí nghiệp không nhất thiết có hợp nhất vốn|Chia đều vốn không phải hợp nhất
95 3.11 44 A Tư bản hóa thặng dư là nguồn tích lũy.|Đổi cơ cấu vốn khác tăng vốn|Phân chia lại không chỉ ra nguồn|Giảm quy mô trái hướng
96 3.07 28 A Tài sản cố định chuyển dần giá trị theo hao mòn.|Chuyển hết là lưu động|Trả nợ không phải tiêu chí|Nguyên liệu thuộc lưu động
97 3.07 29 ? Phương án A mô tả nhanh nhưng chưa xác định chuyển hết một lần.
98 3.13 50,52 ? A và D có thể cùng được hiểu là chi phí tư liệu sản xuất và sức lao động.
99 3.14 61 A Thương nhân giúp tiêu thụ hàng và nhận một phần giá trị thặng dư do công nhân tạo ra trong sản xuất.|Giá trị trao đổi không nêu nguồn|Tăng công dụng không giải thích khoản chia|Không phải toàn bộ phần chênh của sản xuất
100 3.16 64 A Địa tô là khoản trả chủ đất sau khi trừ lợi nhuận bình quân.|Chênh lệch giá không định nghĩa mọi loại|Lợi nhuận công nghiệp khác địa tô|Chi phí đầu tư không phải khoản trả chủ đất
101 3.16 66 A Lợi thế tự nhiên tạo chênh lệch I.|Đầu tư gợi loại II|Khai thác tối đa chưa nói lợi thế|Phân bổ lao động không chỉ ra đặc tính đất
102 3.16 66 A Cải tạo nhờ thâm canh tạo chênh lệch II.|Khác lĩnh vực|Máy móc chung chưa chứng minh cải tạo đất|Sở hữu gắn với tuyệt đối
103 3.16 66 B Khoản địa tô này không phụ thuộc ưu thế tự nhiên hay thâm canh.|Tự nhiên gợi loại I|Không chỉ ở công nghệ cao|Thuê máy khác thuê đất
104 3.13 53,54 A Theo C2 trang 50 và Word đoạn 205, thiếu cung làm giá vượt giá trị, trừ cùng k cho p lớn hơn m.|Dư cung cho chiều ngược|Công dụng không quyết định chênh lệch|Thay đổi chi phí không đủ xác định giá bán so với giá trị
105 3.13 54,23 A Cụm “con đẻ” ở C3 trang 54 chỉ cách nhìn giá trị thặng dư dưới hình thái lợi nhuận, như do toàn bộ tư bản ứng trước sinh ra. Lao động thặng dư mới là nguồn tạo ra nó.|Chi phí của kỳ sản xuất có thể nhỏ hơn tổng vốn ứng trước|Thời gian lao động xã hội cần thiết đo lượng giá trị hàng hóa|Chi phí lao động trực tiếp không bao quát toàn bộ tư bản ứng trước
106 3.01 3,4 ? Cùng lỗi với 42 nhưng đảo vị trí lựa chọn. Cần tách tư bản và lưu thông giản đơn.
111 4.01 2 B Tập trung sản xuất và tiêu thụ cho phép các nhà tư bản lớn thu lợi nhuận độc quyền.|Sai quy mô chi phối|Hiệp hội vừa và nhỏ thiếu điều kiện chi phối|Hợp tác xã không mặc nhiên độc quyền
112 4.01 13,12,11,14 B C4 trang 13 xác định Trust thống nhất quản lý cả sản xuất và tiêu thụ. Tóm tắt Word đoạn 237–238 ghi nhầm Syndicate, trái với phân biệt ở C4 trang 12.|Cartel chỉ thỏa thuận một số điều kiện|Syndicate chỉ thống nhất mua bán, các xí nghiệp vẫn tự sản xuất|Consortium liên kết dọc nhiều ngành phụ thuộc tài chính
113 4.01 14,11,12,13 D Trong bốn hình thức đã cho, Consortium có trình độ và quy mô lớn nhất.|Cartel chỉ thỏa thuận|Syndicate chung mua bán|Trust có thể là thành viên của Consortium
114 4.02 15 C Tư bản ngân hàng độc quyền hợp nhất với tư bản công nghiệp độc quyền.|Hộ gia đình không phải công nghiệp độc quyền|Thiếu công nghiệp|Chính phủ không thay cho ngân hàng
115 4.02 19,20 C Word đoạn 241 nêu đầu tư trực tiếp thông qua xây hoặc mua xí nghiệp.|Cho vay là quan hệ tín dụng|Mua trái phiếu là đầu tư gián tiếp|Chuyển công nghệ chưa thể hiện đầu tư trực tiếp
116 4.01 11,12,13,14 B Từ hiệp nghị tới chung mua bán, chung quản trị rồi liên kết dọc.|Trust đứng sau Cartel|Cartel đến trước Syndicate|Consortium có quy mô cao nhất trong bốn dạng
117 4.02 19,20 ? C trùng hai ký hiệu minh họa ở trang 20. Trang 19 chia thành trực tiếp và gián tiếp, còn ODA là hỗ trợ phát triển chính thức. Không có phương án nêu đúng cả hai hình thức mà không đồng nhất ODA với đầu tư gián tiếp.
118 4.02 33 C FDI chỉ đầu tư trực tiếp nước ngoài.|Đảo nghĩa trực tiếp|Không giới hạn trong công nghệ|Không giới hạn ở thương mại
119 4.02 20,19 B OECD dùng ODA cho Official Development Assistance, tức hỗ trợ phát triển chính thức. C4 trang 20 nêu ký hiệu trong sơ đồ. Không thể đồng nhất ODA với mọi đầu tư gián tiếp.|Đầu tư trực tiếp nước ngoài là FDI|Hỗ trợ doanh nghiệp chỉ là một mục đích có thể có|Đầu tư công không phải tên đầy đủ của ODA
120 4.02 15 B Theo trang 15, phía ngân hàng cũng thuộc khối độc quyền khi hợp nhất với công nghiệp độc quyền.|Thiếu công nghiệp độc quyền|Không phải quan hệ chính phủ và tư nhân|Thương mại không thay cho ngân hàng
121 4.02 18 C Word đoạn 247 nêu giai đoạn tự do cạnh tranh đi trước giai đoạn độc quyền.|Sai hình thái|Cổ điển không phải tiêu chí phân kỳ ở đây|Phong kiến không phải giai đoạn của tư bản
122 4.02 16,17 C Tài phiệt có thể chi phối cả kinh tế lẫn chính trị.|Nhóm này là chủ vốn|Doanh nghiệp nhỏ không giữ cổ phần chi phối|Không đồng nhất tài phiệt với chính phủ
123 4.02 18 C Sơ đồ C4 trang 18 gắn xuất khẩu tư bản với giai đoạn tư bản độc quyền. Đây là lúc hoạt động này trở nên phổ biến, không phải thời kỳ duy nhất có xuất khẩu tư bản.|Phong kiến không thuộc hai giai đoạn của sơ đồ|Sơ đồ nhấn mạnh xuất khẩu hàng hóa thời tự do cạnh tranh|Đề hỏi đặc trưng của một giai đoạn tư bản chủ nghĩa
124 4.01 2 B Liên minh lớn có khả năng định giá độc quyền.|Quy mô nhỏ chưa thể hiện sức chi phối|Thiếu mục tiêu chi phối thị trường|Không giới hạn ở ngân hàng
125 4.03 4,7,25,28 C Word đoạn 254–256 nêu sự kết hợp sức mạnh tư nhân và can thiệp nhà nước.|Thiếu vai trò nhà nước|Thiếu tổ chức độc quyền|Không phải chỉ có phi chính phủ
126 4.01 11,12,13,14 B Cartel dựa trên hiệp nghị về giá, sản lượng hoặc thị trường.|Mâu thuẫn với việc ký hiệp nghị|Không phải quản lý hoàn toàn của nhà nước|Thiếu thỏa thuận cốt lõi
127 4.02 30,29 B C4 trang 30 ghi “Concent” và Word đoạn 265 ghi “Concem”. Mô tả đều khớp Concern, tổ chức độc quyền đa ngành có nhiều xí nghiệp ở nhiều nước.|Một ngành trái với đặc điểm đa ngành|Sản xuất một loại sản phẩm là phạm vi quá hẹp|Đây không phải liên minh tạm thời của vài công ty nhỏ
128 5.02 3 C Cơ chế thị trường kết hợp mục tiêu xã hội và điều tiết của Nhà nước dưới sự lãnh đạo của Đảng.|Sai định hướng được mô tả|Bỏ yếu tố điều tiết|Tên chung chưa xác định định hướng
129 5.04 8 C Mục tiêu gồm phát triển lực lượng sản xuất và nâng cao đời sống nhân dân.|Tăng nhanh chưa bao quát đời sống|Khép kín không phải mục tiêu|Cạnh tranh không giới hạn không phải mục tiêu
130 5.04 9,10 C Nhiều hình thức sở hữu đi cùng nhiều thành phần kinh tế.|Không chỉ một thành phần|Nhà nước chủ đạo không đồng nghĩa duy nhất|Tư nhân không phải thành phần duy nhất
131 5.04 10 B Vai trò chủ đạo thuộc kinh tế nhà nước.|Tư nhân là một động lực quan trọng|Hộ gia đình không mang vai trò nêu trên|Hợp tác xã không được gán vai trò này
132 5.04 10 B Kinh tế tư nhân được gọi là một động lực quan trọng.|Nhà nước giữ vai trò chủ đạo|Slide không gán cụm này cho hợp tác xã|Tập thể không phải thành phần được gọi tên ở đây
133 5.04 13,12 C Lao động, hiệu quả kinh tế và phúc lợi phản ánh định hướng xã hội.|Tự do không thể hiện tiêu chí|Chỉ lợi nhuận bỏ qua phúc lợi|Thỏa thuận giữa doanh nghiệp quá hẹp
134 5.04 14 C Tăng trưởng cần đi đôi với công bằng và phát triển văn hóa xã hội.|Mở thị trường không bao quát công bằng|Xuất khẩu chỉ là một hoạt động|Thu nhập doanh nghiệp chưa phản ánh mục tiêu xã hội
135 5.06 16 B Thể chế gồm quy tắc, pháp luật, bộ máy và cơ chế vận hành trong xã hội.|Chỉ nêu quy tắc phi chính thức|Quyết định riêng lẻ không thành hệ thống|Chính sách công ty quá hẹp
136 5.06 16 C Thể chế kinh tế điều chỉnh hành vi chủ thể và quan hệ kinh tế bằng cả hệ thống quy tắc và bộ máy.|Không chỉ doanh nghiệp nhỏ|Không giới hạn ở tư nhân|Thỏa thuận riêng không đủ
137 5.05 25,26,27 B Word đoạn 294–295 nêu lợi ích vật chất từ hoạt động kinh tế như thu nhập.|Tinh thần khác vật chất|Văn hóa không xác định hoạt động kinh tế|Giáo dục không phải định nghĩa
138 5.05 28 C Lợi ích kinh tế là động lực trực tiếp theo slide.|Xã hội là phạm vi thụ hưởng|Cá nhân là loại chủ thể|Tinh thần không phải loại được nêu
139 5.05 28 C Lợi ích kinh tế cung cấp cơ sở để phát triển các lợi ích khác.|Văn hóa là lĩnh vực khác|Giáo dục là lĩnh vực khác|Chính trị không phải cơ sở được nêu
140 5.02 3,4 C Vừa vận hành theo quy luật thị trường vừa có định hướng riêng của Việt Nam.|Không thuần kế hoạch|Không chỉ thị trường tự do|Không giới hạn nông nghiệp
141 2.08 37 B Kinh tế thị trường là trình độ phát triển cao của kinh tế hàng hóa.|Tự cấp không dựa vào trao đổi|Có nhiều loại chủ thể|Không chỉ có dịch vụ
142 5.03 5,6 ? Từ “luôn” ở Word đoạn 301 không được chứng minh trong slide về tính tất yếu ở Việt Nam.
143 5.03 5,6 B Word đoạn 303–304 nêu phát triển trao đổi giúp vượt tự cấp, xem thêm C2 trang 3 và 37.|Đảo chiều chuyển đổi|Không phải hệ quả tất yếu|Thị trường cần nhiều chủ thể
144 5.04 11,17 B Word đoạn 305–306 cho thấy nhà nước vận dụng luật pháp, chiến lược và kế hoạch.|Ưu đãi chỉ là một biện pháp hẹp|Quản lý không đồng nghĩa điều hành mọi doanh nghiệp|Chủ thể quản lý là nhà nước Việt Nam
145 5.07 18 B Thể chế chưa đồng bộ, chưa đủ và còn hạn chế hiệu quả.|Trái với ba hạn chế|Không thể bỏ vai trò quản lý|Quyết định cá nhân không thay thế thể chế
146 6.08 46,51 B C6 trang 46 và 51 nêu nhiều chủ thể và vai trò hỗ trợ doanh nghiệp. Word đoạn 309 và Nghị quyết 11-NQ/TW năm 2017 xác định doanh nghiệp và đội ngũ doanh nhân Việt Nam là lực lượng nòng cốt.|Không giới hạn ở công ty nước ngoài|Tổ chức phi chính phủ không phải lực lượng được văn bản nêu|Nhà nước là một chủ thể quan trọng nhưng không phải duy nhất
147 6.08 46,51 ? Word đoạn 311 ghi “trí thức”, nhưng Nghị quyết 11-NQ/TW năm 2017 nêu doanh nghiệp và đội ngũ doanh nhân ở cả hai vai trò nòng cốt và đi đầu. Không có phương án ghi đúng cặp này.
148 6.07 48 C C6 trang 48 dùng đúng APEC. Tên chính thức là Asia-Pacific Economic Cooperation, thường gọi là Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương. Word đoạn 316 thừa chữ T.|Đây là ASEAN|Đây là AFTA|Đây là EU
149 6.08 41 D Word đoạn 378–379 và tài liệu VOER xác định kinh tế là phương diện nổi trội của toàn cầu hóa. C6 trang 41 bàn về toàn cầu hóa kinh tế, không trực tiếp xếp hạng các phương diện.|Chính trị là một phương diện khác|Văn hóa có giao lưu toàn cầu nhưng không phải phương diện nổi trội được nêu|Xã hội chỉ là một trong các phương diện
150 6.07 48 B Word đoạn 380 xác định ASEAN là hiệp hội các quốc gia Đông Nam Á.|Sai khu vực châu Âu|Thái Bình Dương quá rộng|Sai khu vực Trung Đông
151 6.07 48,49 ? AFTA là khu vực thương mại tự do ASEAN (B). Đề gọi đó là tổ chức, khác với cách dùng trong hiệp định CEPT.
152 2.04.amount 22 ? Cùng 8 giờ và cường độ, 16 × 2 = 32 sản phẩm. Tổng 80 USD, mỗi sản phẩm 2,5 USD. Không phương án nào khớp.
153 2.04.amount 22,21 A Cùng thời gian, tổng giá trị tăng theo mức hao phí lao động.|100 ứng với hệ số 1,25|80 là khi chỉ tăng năng suất|90 ứng với hệ số 1,125
154 3.09 30,49 B Với các chi phí cùng tính cho sản phẩm đã nêu, phải trừ cả hao mòn lẫn nguyên liệu trước khi chia ba.|Thay lại chỉ được 2.700.000|Thay lại thành 3.300.000|Thay lại thành 3.600.000
155 3.09 30,31,49 ? V = 25.000 USD, M = 75.000 USD. Nếu chuyển hết c, giá trị đơn vị là 350.000 / 12.500 = 28 USD. Thiếu phương án.
156 3.09 30,31,49 ? V = 100 × 250 = 25.000 USD. M = 3 × V = 75.000 USD mỗi tháng. Không có lựa chọn đúng.
157 3.09 30,31,49,50 D Chia cả V và M cho 400 để tìm giá trị mới bình quân.|Tổng sẽ là 800.000|Tổng sẽ là 600.000|Tổng sẽ là 400.000
158 3.09 30,49 A Mỗi người tạo giá trị mới bằng bốn lần giá trị sức lao động.|10 giờ tạo 50 USD|12 giờ tạo 60 USD|6 giờ chỉ tạo 30 USD
159 3.09 34,38,19,33 A Theo mô hình tuyệt đối, thời gian tất yếu vẫn là 2 giờ, thặng dư tăng lên 8 giờ.|350% tương ứng 7 giờ thặng dư|250% tương ứng 5 giờ thặng dư|Thời gian thặng dư đã tăng
160 3.07 28,29 A Nhà xưởng và máy móc đều chuyển giá trị dần.|Đã cộng thêm vốn ngoài hai khoản cố định|Bỏ sót máy móc|Đây là toàn bộ vốn`;
export const reviews = audit
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [head, ...wrong] = line.split("|");
    const [num, skill, p, answer, ...ex] = head.split(" ");
    const number = +num,
      reason = ex.join(" "),
      pages = p.split(",").map(Number);
    const why = Object.fromEntries(
      [...letters].map((l) => [l, l === answer ? reason : wrong.shift()!]),
    );
    return {
      number,
      skill,
      pages,
      answer,
      reason,
      why,
      related: links[number],
      status: answer === "?" ? "needs_review" : "checked",
      group: "w" + (duplicates.find((g) => g.includes(number))?.[0] ?? number),
    };
  });
export const issues = reviews.filter((r) => r.status === "needs_review");
export const contextNotes: Record<number, string> = {
  4: "Xét cách nêu hai điều kiện trong C2 trang 4.",
  22: "Chọn theo cách phân loại về thời gian tồn tại ở C2 trang 11.",
  28: "Xét quy luật kinh tế cơ bản của sản xuất hàng hóa theo Word đoạn 143–144.",
  44: "Chọn trường hợp thỏa đồng thời hai điều kiện ở C3 trang 11.",
  76: "Xét cách biểu hiện của giá trị thặng dư dưới hình thái lợi nhuận.",
  81: "Chọn biện pháp trực tiếp đặc trưng cho phương pháp này.",
  105: "Xét cách biểu hiện dưới hình thái lợi nhuận ở C3 trang 54.",
  112: "Áp dụng cách phân loại tại C4 trang 11–14 khi tóm tắt Word ghi khác.",
  123: "Xét giai đoạn xuất khẩu tư bản trở nên phổ biến trong sơ đồ C4 trang 18.",
  7: "Phân loại theo hình thái biểu hiện trong slide chương 2.",
  20: "Trong câu này, xét thước đo lượng giá trị bằng thời gian lao động.",
  39: "Xét theo mô hình cung cầu của tài liệu, cùng một lượng hàng hóa và chi phí sản xuất.",
  47: "Xét đặc tính tạo giá trị mới khi sử dụng hàng hóa sức lao động.",
  48: "Dùng chi phí sản xuất tư bản chủ nghĩa k, không dùng tổng hao phí lao động xã hội.",
  68: "Giữ chi phí sản xuất không đổi và so lợi nhuận với giá trị thặng dư của cùng lượng hàng.",
  104: "Áp dụng mô hình cung cầu trên slide, giữ nguyên giá trị hàng hóa và chi phí sản xuất.",
  132: "Chọn theo cách diễn đạt trong slide chương 5 trang 10 của bộ tài liệu này.",
  153: "Chỉ thay đổi cường độ so với ban đầu. Giữ nguyên thời gian làm việc và năng suất.",
  154: "Các chi phí nêu trong đề được tính cho cùng một sản phẩm.",
  157: "Tính bình quân cho một người trong cùng kỳ sản xuất.",
  159: "Giữ năng suất và cường độ lao động không đổi khi kéo dài ngày làm việc.",
};
export const crossRefs: Record<number, [number, number[]]> = {
  39: [2, [50]],
  68: [2, [50]],
  104: [2, [50]],
  143: [2, [3, 37]],
};
const textbook: [string, string] = [
  "Giáo trình Kinh tế chính trị Mác – Lênin · mục 4.4.2",
  "https://iuv.edu.vn/cms/plugin_upload/preview/news/1468/1111/gt-kinh-te-chinh-tri-m-l-bo-gddt.pdf#page=62",
];
const integration: [string, string] = [
  "Nghị quyết 11-NQ/TW năm 2017 · trang 6",
  "https://dangbo.vnua.edu.vn/wp-content/uploads/2023/06/11-NQBCHTW-T6_2017.pdf#page=6",
];
export const references: Record<number, [string, string]> = {
  60: textbook,
  62: textbook,
  64: textbook,
  85: textbook,
  94: textbook,
  127: [
    "Giáo trình · thuật ngữ Concern",
    "https://iuv.edu.vn/cms/plugin_upload/preview/news/1468/1111/gt-kinh-te-chinh-tri-m-l-bo-gddt.pdf#page=97",
  ],
  146: integration,
  147: integration,
  149: [
    "VOER · Toàn cầu hóa kinh tế và hội nhập kinh tế quốc tế",
    "https://voer.edu.vn/m/khai-niem-ve-toan-cau-hoa-kinh-te-va-hoi-nhap-kinh-te-quoc-te/8bf603e9",
  ],
  119: [
    "OECD · Official development assistance",
    "https://www.oecd.org/en/topics/official-development-assistance-oda.html",
  ],
  148: ["APEC · Asia-Pacific Economic Cooperation", "https://www.apec.org/"],
  151: [
    "ASEAN · Hiệp định CEPT cho AFTA",
    "https://asean.org/wp-content/uploads/2021/02/AFTA.pdf",
  ],
};
export const wordBank = (data: Original[]) =>
  data.flatMap<Q>((q) => {
    const r = reviews.find((r) => r.number === q.number)!;
    return r.status === "checked"
      ? [
          {
            ...q,
            ...r,
            status: "checked",
            steps: calculations[q.number],
            origin: "Câu gốc Word",
            ref: "Word ¶" + q.wordParagraph,
          },
        ]
      : [];
  });
const correctionPages: Record<number, number[]> = {
  66: [29, 28],
  97: [29, 28],
  98: [52, 50],
  106: [4, 3],
  147: [51, 46],
};
const revised: Q[] = [];
function adapt(
  n: number,
  stem: string,
  opts: string[],
  answer: string,
  reasons: string[],
  context?: string,
) {
  const { reason: originalReason, ...r } = reviews.find((r) => r.number === n)!;
  const map = (a: string[]) =>
    Object.fromEntries(a.map((v, i) => [letters[i], v]));
  revised.push({
    ...r,
    pages: correctionPages[n] ?? r.pages,
    status: "checked",
    id: "r" + n,
    stem,
    choices: map(opts),
    answer,
    why: map(reasons),
    origin: "Bản hiệu chỉnh",
    ref: "Từ câu " + n,
    context,
    steps: calculations[n],
  });
}
adapt(
  8,
  "Điều gì thể hiện giá trị sử dụng của một hàng hóa?",
  [
    "Tỷ lệ đổi lấy hàng hóa khác",
    "Công dụng của sản phẩm để thỏa mãn nhu cầu",
    "Lao động xã hội kết tinh trong sản phẩm",
    "Thời gian lao động xã hội cần thiết",
  ],
  "B",
  [
    "Đây là giá trị trao đổi.",
    "Hãy hỏi “Vật này giúp mình làm gì?”. Áo mưa giúp người mặc tránh ướt.",
    "Lao động kết tinh trong sản phẩm thuộc khái niệm giá trị.",
    "Thời gian này dùng để đo lượng giá trị.",
  ],
);
adapt(
  10,
  "Khi phân tích một chiếc áo, yếu tố nào là giá trị của hàng hóa?",
  [
    "Khả năng giữ ấm",
    "Số vở đổi được một áo",
    "Lao động xã hội kết tinh trong áo",
    "Màu áo hợp thị hiếu",
  ],
  "C",
  [
    "Giữ ấm là công dụng.",
    "Đây là giá trị trao đổi.",
    "Giá trị kết tinh lao động trừu tượng của người sản xuất.",
    "Thị hiếu ảnh hưởng tới cầu.",
  ],
);
adapt(
  112,
  "Khi một ban quản trị điều hành cả sản xuất lẫn tiêu thụ, tổ chức thuộc loại nào theo slide?",
  ["Cartel", "Trust", "Syndicate", "Consortium"],
  "B",
  [
    "Chỉ có thỏa thuận.",
    "Trust thống nhất cả hai khâu theo trang 13.",
    "Các xí nghiệp vẫn tự sản xuất. Word đoạn 238 ghi khác slide.",
    "Dấu hiệu là liên kết dọc nhiều ngành.",
  ],
);
adapt(
  152,
  "8 giờ làm được 16 sản phẩm trị giá tổng cộng 80 USD. Năng suất xã hội gấp đôi, giữ nguyên thời gian và cường độ. Tổng và giá trị đơn vị là bao nhiêu?",
  ["160 và 5 USD", "80 và 2,5 USD", "80 và 10 USD", "160 và 10 USD"],
  "B",
  [
    "Nhầm với tăng cường độ.",
    "Chia tổng cũ cho sản lượng mới.",
    "Đã chia cho nửa sản lượng.",
    "Không tăng tổng hay giá trị đơn vị.",
  ],
);
adapt(
  153,
  "Giữ thời gian và năng suất, tăng cường độ lên 1,5 lần. Tổng giá trị sản phẩm làm ra trong 8 giờ sau thay đổi là bao nhiêu?",
  ["120 USD", "100 USD", "80 USD", "90 USD"],
  "A",
  [
    "Hao phí tăng cùng cường độ.",
    "Chỉ tăng 25%.",
    "Đã giữ tổng như khi tăng năng suất.",
    "Chỉ tăng 12,5%.",
  ],
  "Trong 8 giờ, 16 sản phẩm có tổng giá trị 80 USD.",
);
adapt(
  155,
  "100 người, mỗi người có sức lao động trị giá 250 USD/tháng. Tháng này m′ = 300%, toàn bộ c = 250.000 USD chuyển vào 12.500 sản phẩm. Mỗi sản phẩm trị giá bao nhiêu?",
  ["20 USD", "22 USD", "28 USD", "8 USD"],
  "C",
  ["Chỉ tính c.", "Thiếu M.", "Chia cả c, V và M cho sản lượng.", "Thiếu c."],
);
adapt(
  156,
  "Xưởng thu bao nhiêu giá trị thặng dư trong tháng?",
  ["25.000 USD", "75.000 USD", "100.000 USD", "750.000 USD"],
  "B",
  [
    "Đây chỉ là V.",
    "300% tương ứng hệ số 3.",
    "Đây là V + M.",
    "Đã nhân hệ số 30.",
  ],
  "Xưởng thuê 100 người, mỗi người có giá trị sức lao động 250 USD/tháng. Tỷ suất m′ = 300%.",
);
adapt(
  51,
  "Xưởng may ứng tiền mua yếu tố nào để hình thành tư bản khả biến?",
  ["Vải vóc", "Máy khâu", "Sức lao động", "Nhiên liệu"],
  "C",
  [
    "Vải là nguyên liệu thuộc c.",
    "Máy móc thuộc c và chuyển giá trị dần.",
    "Phần v ứng để mua sức lao động.",
    "Nhiên liệu thuộc c.",
  ],
);
adapt(
  52,
  "Xét cách chuyển giá trị, khoản nào của xưởng in thuộc tư bản cố định?",
  ["Giấy", "Mực", "Máy in dùng nhiều năm", "Sức lao động"],
  "C",
  [
    "Giấy được dùng hết mỗi kỳ.",
    "Mực chuyển hết giá trị vào sản phẩm.",
    "Máy chuyển dần giá trị qua hao mòn.",
    "Sức lao động thuộc phần lưu động.",
  ],
);
adapt(
  53,
  "Cặp nào đều thuộc tư bản lưu động trong xưởng dệt?",
  [
    "Sợi và máy dệt",
    "Bông nguyên liệu và sức lao động",
    "Máy dệt và xưởng",
    "Nhà xưởng và nhiên liệu",
  ],
  "B",
  [
    "Máy thuộc cố định.",
    "Cả hai đều thuộc phần lưu động dù chỉ bông thuộc c.",
    "Cả hai đều thuộc cố định.",
    "Nhà xưởng là cố định.",
  ],
);
adapt(
  126,
  "Các hãng tự sản xuất, tự mua bán và chỉ ký thỏa thuận về giá, sản lượng. Đó là dạng liên kết nào?",
  ["Syndicate", "Cartel", "Trust", "Consortium"],
  "B",
  [
    "Ban quản trị chung điều phối việc mua bán.",
    "Cartel phối hợp bằng thỏa thuận.",
    "Ban quản trị điều hành cả sản xuất.",
    "Đây là liên kết dọc ở nhiều ngành.",
  ],
);
adapt(
  131,
  "Theo tài liệu, vai trò của kinh tế nhà nước trong mô hình nhiều thành phần là gì?",
  [
    "Thành phần duy nhất",
    "Giữ vai trò chủ đạo",
    "Độc quyền mọi lĩnh vực",
    "Thay thế kinh tế tư nhân",
  ],
  "B",
  [
    "Có nhiều thành phần.",
    "Trang 10 dùng cụm chủ đạo.",
    "Chủ đạo không đồng nghĩa độc quyền.",
    "Kinh tế tư nhân vẫn là một động lực quan trọng.",
  ],
);
adapt(
  132,
  "Thành phần nào đi với cụm “một động lực quan trọng” trên slide về cơ cấu kinh tế?",
  [
    "Kinh tế nhà nước",
    "Kinh tế tư nhân",
    "Kinh tế tập thể",
    "Kinh tế có vốn nước ngoài",
  ],
  "B",
  [
    "Kinh tế nhà nước giữ vai trò chủ đạo.",
    "Trang 10 gắn vai trò động lực này với kinh tế tư nhân.",
    "Slide không dùng cụm đó cho kinh tế tập thể.",
    "Không phải thành phần được nêu trong cụm từ trên.",
  ],
);
adapt(
  154,
  "Một sản phẩm trị giá 3.000.000 USD. Riêng sản phẩm này nhận 300.000 USD hao mòn và 900.000 USD nguyên liệu. Với m′ = 200%, v bằng bao nhiêu?",
  ["500.000 USD", "600.000 USD", "700.000 USD", "800.000 USD"],
  "B",
  [
    "W chỉ đạt 2.700.000 USD.",
    "Phần 1.800.000 USD gồm cả v và 2v.",
    "W vượt 300.000 USD.",
    "W vượt 600.000 USD.",
  ],
);
adapt(
  157,
  "Xưởng dùng 780.000 USD trong tổng 900.000 USD mua tư liệu sản xuất. Khi m′ = 200%, mỗi người trong 400 thợ tạo bao nhiêu giá trị mới bình quân?",
  ["300 USD", "600 USD", "750 USD", "900 USD"],
  "D",
  [
    "Chỉ tính v.",
    "Chỉ tính m.",
    "Nhân lại được 300.000 USD.",
    "Cộng phần bù sức lao động và thặng dư trước khi chia.",
  ],
);
adapt(
  158,
  "Mỗi giờ một người tạo 5 USD giá trị mới, giá trị sức lao động là 10 USD/ngày và m′ = 300%. Một ca kéo dài bao lâu?",
  ["8 giờ", "2 giờ", "6 giờ", "10 giờ"],
  "A",
  [
    "Giá trị mới mỗi ngày là 40 USD.",
    "Đây là thời gian tất yếu.",
    "Đây là thời gian thặng dư.",
    "10 giờ tạo 50 USD.",
  ],
);
adapt(
  159,
  "Ca 8 giờ với m′ = 300% được kéo dài lên 10 giờ. Giữ nguyên thời gian tất yếu, năng suất và cường độ. Tỷ suất mới là bao nhiêu?",
  ["400%", "350%", "300%", "500%"],
  "A",
  [
    "Thời gian thặng dư mới gấp bốn lần thời gian tất yếu.",
    "Tương ứng 7 giờ thặng dư.",
    "Đó là tỷ suất cũ.",
    "Đã dùng cả ngày làm tử số.",
  ],
);
adapt(
  160,
  "Trong 500.000 USD vốn sản xuất có 200.000 USD nhà xưởng, 100.000 USD máy móc. Còn lại là nguyên liệu và sức lao động. Tư bản cố định bằng bao nhiêu?",
  ["300.000 USD", "400.000 USD", "200.000 USD", "500.000 USD"],
  "A",
  [
    "Cộng hai khoản tài sản chuyển dần giá trị.",
    "Thừa 100.000 USD vốn lưu động.",
    "Thiếu máy móc.",
    "Đây là toàn bộ tư bản.",
  ],
);
adapt(
  6,
  "Theo định nghĩa kinh tế chính trị, sản phẩm nào là hàng hóa?",
  [
    "Mọi vật có ích sẵn có trong tự nhiên",
    "Mọi sản phẩm được làm ra để người sản xuất tự dùng",
    "Sản phẩm của lao động thỏa mãn nhu cầu của con người thông qua trao đổi, mua bán",
    "Mọi vật hữu hình có thể cất giữ",
  ],
  "C",
  [
    "Có ích chưa đủ, ví dụ không khí tự nhiên.",
    "Sản phẩm tự dùng không đi qua trao đổi.",
    "C2 trang 6 nêu ba yếu tố gồm sản phẩm của lao động, có khả năng đáp ứng nhu cầu và đến với người dùng qua trao đổi.",
    "Hàng hóa có thể tồn tại dưới dạng dịch vụ.",
  ],
);
adapt(
  27,
  "Trong cùng một ngành, khi so sánh hai xưởng làm cùng loại sản phẩm, chỉ tiêu nào đo trực tiếp năng suất lao động?",
  [
    "Số sản phẩm đạt chuẩn trên một giờ công",
    "Tổng số giờ làm thêm trong tháng",
    "Giá bán bình quân mỗi sản phẩm",
    "Doanh thu của xưởng trong tháng",
  ],
  "A",
  [
    "C2 trang 20 đo năng suất bằng sản lượng trong một đơn vị thời gian hoặc thời gian lao động cho một đơn vị sản phẩm.",
    "Làm thêm kéo dài thời gian, chưa cho biết sản lượng mỗi giờ.",
    "Giá bán thay đổi theo thị trường.",
    "Doanh thu còn phụ thuộc giá bán và quy mô xưởng.",
  ],
);
adapt(
  42,
  "Trong lưu thông hàng hóa giản đơn, người thợ bán giày lấy tiền rồi mua gạo để ăn. Công thức nào mô tả hai giao dịch này?",
  ["T – H – T′", "H – T – H", "T – H – T", "H – H"],
  "B",
  [
    "Vòng này bắt đầu bằng tiền và kết thúc bằng số tiền lớn hơn.",
    "C3 trang 3 mô tả bán để mua. Giày đổi lấy tiền rồi tiền đổi lấy gạo.",
    "Thợ bắt đầu bằng hàng và kết thúc bằng hàng.",
    "Đổi trực tiếp bỏ qua khâu sử dụng tiền.",
  ],
);
adapt(
  66,
  "Xét cách chuyển giá trị vào sản phẩm, tư bản lưu động có đặc điểm nào?",
  [
    "Chuyển từng phần theo hao mòn qua nhiều chu kỳ",
    "Chỉ chuyển giá trị khi bán được sản phẩm",
    "Giữ nguyên toàn bộ giá trị trong tư liệu lao động sau mỗi chu kỳ",
    "Chuyển toàn bộ giá trị một lần khi kết thúc từng quá trình sản xuất",
  ],
  "D",
  [
    "Đây là đặc điểm của tư bản cố định.",
    "Bán hàng thuộc lưu thông, đề hỏi quá trình sản xuất.",
    "Phần lưu động phải được bù lại sau mỗi chu kỳ.",
    "C3 trang 29 xác định cả mức chuyển và số lần chuyển. Chỉ nói chuyển nhanh là chưa đủ.",
  ],
);
adapt(
  70,
  "Theo quy luật giá trị, khi cung và cầu thay đổi, đại lượng nào dao động quanh giá trị hàng hóa?",
  [
    "Giá cả thị trường của hàng hóa",
    "Giá trị sử dụng của hàng hóa",
    "Thời gian lao động cá biệt",
    "Số lượng sản phẩm tiêu thụ",
  ],
  "A",
  [
    "C2 trang 42 cho thấy giá cả có thể cao hơn, thấp hơn hoặc bằng giá trị tùy quan hệ cung cầu.",
    "Giá trị sử dụng biểu hiện công dụng của vật.",
    "Đây là thời gian sản xuất của một chủ thể cụ thể.",
    "Số lượng tiêu thụ không phải đại lượng tiền tệ được so với giá trị.",
  ],
);
adapt(
  77,
  "Hai thửa ruộng được đầu tư như nhau. Một thửa có đất màu mỡ hơn từ tự nhiên. Khoản địa tô tăng thêm do lợi thế này thuộc loại nào?",
  [
    "Địa tô tuyệt đối",
    "Địa tô chênh lệch II",
    "Địa tô chênh lệch I",
    "Lợi tức cho vay",
  ],
  "C",
  [
    "Địa tô tuyệt đối phát sinh cả trên đất không có lợi thế tự nhiên.",
    "Loại II gắn với đầu tư thâm canh.",
    "C3 trang 66 gắn địa tô chênh lệch I với ưu thế tự nhiên sẵn có của đất.",
    "Lợi tức là thu nhập từ việc cho vay tư bản.",
  ],
);
adapt(
  78,
  "Chủ một khoản tiền nhường quyền sử dụng khoản tiền ấy cho người khác trong một thời hạn để nhận lợi tức. Đây là loại tư bản nào?",
  [
    "Tư bản cố định",
    "Tư bản cho vay",
    "Tư bản khả biến",
    "Tư bản thương nghiệp",
  ],
  "B",
  [
    "Tư bản cố định được nhận biết qua cách chuyển giá trị của tư liệu lao động.",
    "Theo C3 trang 62–63, người cho vay giữ quyền sở hữu và tạm chuyển quyền sử dụng để nhận lợi tức.",
    "Tư bản khả biến được ứng ra để mua sức lao động.",
    "Tư bản thương nghiệp chuyên thực hiện việc mua bán hàng hóa.",
  ],
);
adapt(
  85,
  "Trong phân tích tích lũy tư bản, khi nào cấu tạo giá trị c/v được gọi là cấu tạo hữu cơ của tư bản?",
  [
    "Khi c bằng v",
    "Khi tỷ lệ này do cấu tạo kỹ thuật quyết định và phản ánh sự thay đổi của cấu tạo kỹ thuật",
    "Khi tỷ lệ này bằng tỷ suất giá trị thặng dư",
    "Khi toàn bộ tư bản bất biến là tư bản cố định",
  ],
  "B",
  [
    "Cấu tạo hữu cơ có thể có nhiều trị số khác nhau.",
    "C3 trang 46 nêu xu hướng tăng cấu tạo hữu cơ. Giáo trình mục 4.4.2.1 làm rõ mối liên hệ giữa tỷ lệ c/v và cấu tạo kỹ thuật.",
    "Tỷ suất giá trị thặng dư được tính từ m và v.",
    "Tư bản bất biến còn có thể bao gồm nguyên liệu. Cách chu chuyển không định nghĩa cấu tạo hữu cơ.",
  ],
);
adapt(
  86,
  "Gọi c là giá trị tư liệu sản xuất đã tiêu dùng, v là tư bản khả biến và m là giá trị thặng dư. Chi phí sản xuất tư bản chủ nghĩa k được tính thế nào?",
  ["k = c + m", "k = c + v + m", "k = v + m", "k = c + v"],
  "D",
  [
    "Biểu thức này bỏ sót v và cộng cả giá trị thặng dư.",
    "Đây là toàn bộ giá trị hàng hóa W.",
    "Đây là giá trị mới do lao động sống tạo ra.",
    "Theo C3 trang 50, chi phí k bù lại c và v. Phần m nằm ngoài chi phí.",
  ],
);
adapt(
  87,
  "Một chủ đất cho thuê thửa ruộng đã được cải tạo bằng đầu tư thâm canh. Phần địa tô tăng thêm do chính khoản đầu tư đó thuộc loại nào?",
  [
    "Địa tô chênh lệch II",
    "Địa tô chênh lệch I",
    "Địa tô tuyệt đối",
    "Lợi nhuận bình quân",
  ],
  "A",
  [
    "C3 trang 66 gắn phần chênh lệch do đầu tư thâm canh làm đất tốt hơn với địa tô chênh lệch II.",
    "Loại I gắn với điều kiện tự nhiên thuận lợi sẵn có.",
    "Địa tô tuyệt đối gắn với độc quyền tư hữu ruộng đất, kể cả khi chưa cải tạo đất.",
    "Lợi nhuận bình quân thuộc về nhà tư bản kinh doanh, đề hỏi khoản địa tô tăng thêm của chủ đất.",
  ],
);
adapt(
  88,
  "Theo quy luật giá trị, giá cả thị trường của hàng hóa dao động quanh đại lượng nào?",
  [
    "Giá trị sử dụng của hàng hóa",
    "Chi phí cá biệt của người bán",
    "Giá trị của hàng hóa",
    "Mức giá niêm yết đầu kỳ",
  ],
  "C",
  [
    "Công dụng không phải trục vận động của giá cả.",
    "Mỗi người sản xuất có thể có một mức chi phí khác nhau.",
    "C2 trang 42 xác định giá trị hàng hóa là cơ sở để giá cả thị trường dao động quanh nó.",
    "Giá niêm yết là quyết định tại một thời điểm của người bán.",
  ],
);
adapt(
  97,
  "Một xưởng may dùng hết vải trong một đợt sản xuất, còn máy may được dùng qua nhiều đợt. Vì sao phần vốn mua vải là tư bản lưu động?",
  [
    "Vì vải được mua rẻ hơn máy may",
    "Vì vải có thể lưu kho trước khi đưa vào sản xuất",
    "Vì giá trị của vải chuyển dần theo hao mòn của máy",
    "Vì toàn bộ giá trị vải đã dùng chuyển vào lô sản phẩm trong đợt đó",
  ],
  "D",
  [
    "Giá mua không quyết định cách chu chuyển.",
    "Thời gian lưu kho không quyết định cách chuyển giá trị.",
    "Máy may chuyển giá trị theo hao mòn, vải được tiêu dùng hết trong một đợt.",
    "C3 trang 28–29 phân biệt hai bộ phận theo cách chuyển giá trị. Vải thuộc phần lưu động dù là tư bản bất biến.",
  ],
);
adapt(
  98,
  "Theo khái niệm chi phí sản xuất tư bản chủ nghĩa, hai khoản nào được bù đắp trong k?",
  [
    "Giá cả tư liệu sản xuất đã tiêu dùng và giá cả sức lao động đã sử dụng",
    "Giá cả toàn bộ máy móc còn lại trong kho và lợi nhuận dự kiến",
    "Giá cả sức lao động và giá trị thặng dư",
    "Giá trị nguyên liệu đã dùng và giá trị thặng dư",
  ],
  "A",
  [
    "C3 trang 52 xác định hai khoản được bù đắp. Với máy móc dùng nhiều kỳ, chỉ tính phần giá trị đã chuyển trong kỳ.",
    "Tài sản chưa dùng và lợi nhuận dự kiến không phải hai khoản cấu thành k.",
    "Thiếu phần tư liệu sản xuất đã tiêu dùng và lại tính cả m.",
    "Thiếu chi phí sức lao động, còn m nằm ngoài k.",
  ],
);
adapt(
  106,
  "Nhà tư bản ứng một số tiền để mua hàng rồi bán hàng, thu về số tiền lớn hơn ban đầu. Công thức chung của tư bản là gì?",
  ["H – T – H", "T – H – T", "T – H – T′, với T′ lớn hơn T", "H – H"],
  "C",
  [
    "Lưu thông giản đơn bắt đầu và kết thúc bằng hàng.",
    "Số tiền cuối bằng số tiền đầu, chưa có phần tăng thêm.",
    "C3 trang 4 biểu diễn tiền ứng trước vận động qua hàng hóa và trở về với lượng lớn hơn.",
    "Đổi hàng trực tiếp không thể hiện sự tăng lên của tiền ứng trước.",
  ],
);
adapt(
  117,
  "Theo cách phân loại trong sơ đồ xuất khẩu tư bản ở chương 4, hai hình thức xuất khẩu tư bản là gì?",
  [
    "Xuất khẩu hàng hóa và nhập khẩu hàng hóa",
    "Xuất khẩu tư bản trực tiếp và xuất khẩu tư bản gián tiếp",
    "Xuất khẩu hàng tiêu dùng và xuất khẩu máy móc",
    "Xuất khẩu tư bản vì mục tiêu kinh tế và vì mục tiêu chính trị",
  ],
  "B",
  [
    "Đây là hai chiều của thương mại hàng hóa.",
    "C4 trang 19 chia thành trực tiếp và gián tiếp. Không thể dùng ODA thay cho toàn bộ hình thức gián tiếp.",
    "Đây là cách chia theo loại hàng hóa.",
    "Kinh tế và chính trị là các mục tiêu trong sơ đồ trang 20.",
  ],
);
adapt(
  142,
  "Theo chương 5, vì sao phát triển kinh tế thị trường định hướng xã hội chủ nghĩa là một lựa chọn phù hợp với Việt Nam?",
  [
    "Vì mô hình này loại bỏ mọi rủi ro khủng hoảng",
    "Vì mô hình này cho phép tách nền kinh tế khỏi thị trường thế giới",
    "Vì mô hình này thay thế các quy luật thị trường bằng mệnh lệnh hành chính",
    "Vì mô hình này phù hợp với xu hướng phát triển khách quan và có ưu thế thúc đẩy phát triển ở Việt Nam",
  ],
  "D",
  [
    "Lựa chọn mô hình không bảo đảm loại bỏ mọi rủi ro.",
    "C5 trang 5 đặt lựa chọn của Việt Nam trong bối cảnh thế giới.",
    "Nền kinh tế vẫn vận hành theo quy luật thị trường.",
    "C5 trang 5–6 nêu sự phù hợp với xu hướng khách quan và ưu thế thúc đẩy phát triển. Đề không khẳng định một mô hình luôn hiệu quả trong mọi hoàn cảnh.",
  ],
);
adapt(
  147,
  "Trong quá trình hội nhập kinh tế quốc tế của Việt Nam, lực lượng nào được Nghị quyết 11-NQ/TW năm 2017 xác định cần phát huy vai trò nòng cốt, đi đầu?",
  [
    "Các cơ quan hành chính và đơn vị sự nghiệp",
    "Doanh nghiệp và đội ngũ doanh nhân Việt Nam",
    "Các công ty đa quốc gia và các tổ chức quốc tế",
    "Các hiệp hội người tiêu dùng và cơ quan ngoại giao",
  ],
  "B",
  [
    "C6 trang 46 nêu Nhà nước là một chủ thể quan trọng nhưng không phải chủ thể duy nhất.",
    "C6 trang 51 nêu việc hỗ trợ doanh nghiệp. Nghị quyết 11-NQ/TW trang 6 xác định rõ cả doanh nghiệp và đội ngũ doanh nhân Việt Nam.",
    "Đây là các chủ thể có thể tham gia hợp tác, không phải cặp chủ thể nêu trong nghị quyết.",
    "Hai nhóm này không phải lực lượng được nêu ở nội dung đang xét.",
  ],
);
adapt(
  151,
  "Trong các cam kết thương mại khu vực, AFTA là tên viết tắt của khu vực nào?",
  [
    "Khu vực thương mại tự do châu Á – Thái Bình Dương",
    "Khu vực thương mại tự do ASEAN",
    "Khu vực thương mại tự do Bắc Mỹ",
    "Khu vực thương mại tự do châu Âu",
  ],
  "B",
  [
    "Phạm vi châu Á – Thái Bình Dương rộng hơn ASEAN.",
    "Hiệp định CEPT dùng AFTA cho ASEAN Free Trade Area. C6 trang 48–49 nêu bối cảnh cam kết ASEAN và các hiệp định thương mại tự do.",
    "Khu vực Bắc Mỹ không thuộc ASEAN.",
    "Đây là một khu vực địa lý khác.",
  ],
);

export const corrections = [...revised].sort((a, b) => a.number! - b.number!);
export const issueCorrections = corrections.filter((q) =>
  issues.some((r) => r.number === q.number),
);

// reviews follows the verified order of the Word document, including its numbering gap.
export function fullWordSet(originals: Q[]): Q[] {
  const byNumber = new Map(
    [...originals, ...issueCorrections].map((q) => [q.number, q]),
  );
  if (
    byNumber.size !== reviews.length ||
    !reviews.every((r) => byNumber.has(r.number))
  )
    return [];
  return reviews.map((r) => byNumber.get(r.number)!);
}

const equivalent: Record<string, number> = {
  "s5.04-0": 131,
  "s5.04-1": 132,
  "s4.01-2": 112,
  "s4.01-0": 126,
};
export const base = [
  ...revised,
  ...extra.map((q) =>
    equivalent[q.id] ? { ...q, group: "w" + equivalent[q.id] } : q,
  ),
];
