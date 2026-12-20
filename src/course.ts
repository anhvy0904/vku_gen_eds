export const course = {
  id: "ktct",
  name: "Kinh tế chính trị Mác – Lênin",
  version: "11/2024.2",
  hash: "a37cea0466fb46125a2ae4fe8ab4943a9dc507b0f3ff0a57e9a9bd566543a574",
};
export const chapters = [
  [
    2,
    "Hàng hóa, thị trường và các chủ thể tham gia",
    "C2. Hang hoa, thi truong va vai tro cua cac chu the tham gia thi truong.pdf",
    61,
    "432697c20fd31da885548c58a153c48d7e9400b0a1ccd1664c851ea713bdee25",
  ],
  [
    3,
    "Giá trị thặng dư trong nền kinh tế thị trường",
    "C3. Gia tri thang du trong nen KTTT.pdf",
    67,
    "572661a13c4f370ac3c3cc2a9636cbfb8febc6e5edc908fe83913ecc4a6a23d9",
  ],
  [
    4,
    "Cạnh tranh và độc quyền",
    "C4. Canh tranh va doc quyen trong nen KTTT.pdf",
    41,
    "e3e5579600dac2d75a4d3d2285f7ae8da4a938c7440ec37ae19374078c1d6f93",
  ],
  [
    5,
    "Kinh tế thị trường định hướng XHCN và lợi ích kinh tế",
    "C5. KTTT dinh huong XHCN va cac QH loi ich KT o VN.pdf",
    38,
    "da5e173ae71147e8290ff6c16f75aee41bdce75873d8e6d247879069918fccf0",
  ],
  [
    6,
    "Công nghiệp hóa, hiện đại hóa và hội nhập quốc tế",
    "C6. CNH-HDH va hoi nhap KTQT cua VN.pdf",
    53,
    "2a05bfc007014220aa121e4ce9e467887039383d92e9751f345defe8d887eef8",
  ],
] as const;
export const gaps: Record<string, string> = {
  "2.02":
    "Word đoạn 108–122 dùng điều kiện tách biệt kinh tế rộng hơn cách diễn đạt tư hữu ở slide 4.",
  "3.03":
    "Trang 11–13 cho biết điều kiện và cách sử dụng. Chưa có định nghĩa đầy đủ về thể lực và trí lực trên các trang này.",
  "3.11": "Thiếu diễn giải đầy đủ về tích lũy nguyên thủy và tập trung tư bản.",
  "3.12":
    "Xem thêm C2 trang 55. Thiếu cơ chế hình thành giá trị thị trường và lợi nhuận bình quân.",
  "5.01":
    "Chưa có bảng tên mô hình theo từng kỳ Đại hội từ 1954. Cần bổ sung nguồn trước khi chấm.",
  "6.07":
    "Trang 48–49 nói về cam kết, thiếu chuỗi năm gia nhập ASEAN, AFTA, ASEM, APEC và WTO. Mốc 2014 nói về lộ trình thuế quan.",
};
// Mỗi dòng là một cặp hoặc nhóm khái niệm kèm tình huống độc lập và tiêu chí phân biệt.
const rows = `2.01|2,3,5|Sản xuất hàng hóa và tự cấp tự túc|Cùng trồng rau, vì sao chỉ một vườn tạo ra hàng hóa?|Hãy xét mục đích ngay từ khi sản xuất.|Sản xuất hàng hóa~Một hộ trồng rau để giao cho cửa hàng theo đơn đặt trước.~Sản phẩm được làm ra để trao đổi hoặc bán.|Tự cấp tự túc~Một gia đình trồng rau chỉ để nấu bữa tối tại nhà.~Người làm ra sản phẩm tự dùng trong gia đình.
2.02|4,5|Điều kiện ra đời của sản xuất hàng hóa|Vì sao thợ dệt và người trồng bông cần trao đổi?|Một điều kiện tạo nhu cầu trao đổi, điều kiện kia khiến các bên phải thỏa thuận.|Phân công lao động xã hội~Mỗi vùng chuyên làm một loại sản phẩm và cần sản phẩm của vùng khác.~Chuyên môn hóa tạo ra sự phụ thuộc lẫn nhau.|Tư hữu tư liệu sản xuất~Hai xưởng có chủ riêng, mỗi chủ sở hữu máy và nguyên liệu của mình.~Quyền sở hữu riêng làm các chủ thể tách biệt về kinh tế.
2.03|6,7|Khái niệm hàng hóa|Một chuyến xe có phải hàng hóa không?|Sản phẩm lao động thỏa mãn nhu cầu qua trao đổi có thể mang nhiều hình thức.|Hàng hóa hữu hình~Khách mua một chiếc xe đạp ở cửa hàng.~Xe là vật có thể cầm nắm và chuyển giao.|Hàng hóa vô hình~Khách trả phí cho dịch vụ chở mình tới trường.~Khách sử dụng dịch vụ vận tải.
2.04|8,9,10,11,12,13|Hai thuộc tính của hàng hóa|Vật này giúp mình làm gì?|Công dụng của áo mưa là giúp người mặc tránh ướt. Hàng hóa có hai thuộc tính là giá trị sử dụng và giá trị. Giá trị trao đổi là hình thức biểu hiện của giá trị.|Giá trị sử dụng~Bình giữ nhiệt giúp nước ấm lâu khi đi học.~Đây là công dụng thỏa mãn nhu cầu của người dùng.|Giá trị~Ta xét phần lao động xã hội của người sản xuất kết tinh trong một chiếc bình.~Đây là hao phí lao động trừu tượng kết tinh trong hàng hóa.|Giá trị trao đổi~Một chiếc bình đổi được ba quyển vở. Ta xét tỷ lệ một đổi ba.~Đây là quan hệ về lượng giữa hai giá trị sử dụng.
2.04.exchange|10,11,18,19|Giá trị và giá trị trao đổi|Lao động kết tinh có phải là tỷ lệ trao đổi không?|Giá trị là nội dung bên trong, tỷ lệ trao đổi biểu hiện nó ra bên ngoài.|Giá trị~Khi xem xét chiếc bàn, ta chú ý lượng lao động xã hội của người thợ kết tinh trong đó.~Giá trị phản ánh quan hệ xã hội của những người sản xuất hàng hóa.|Giá trị trao đổi~Người thợ dùng một bàn đổi bốn ghế. Đại lượng đang xét là tỷ lệ 1 bàn lấy 4 ghế.~Tỷ lệ về lượng này biểu hiện giá trị trong trao đổi.
2.04.relation|12,13|Quan hệ giữa hai thuộc tính|Bán áo và mặc áo thực hiện thuộc tính nào?|Hai thuộc tính cùng tồn tại trong hàng hóa nhưng được thực hiện ở các khâu khác nhau.|Thực hiện giá trị~Xưởng bán được chiếc áo, nhận tiền từ khách.~Người sản xuất hướng tới giá trị khi bán hàng.|Thực hiện giá trị sử dụng~Khách mặc chiếc áo để giữ ấm khi trời lạnh.~Người mua hưởng công dụng khi tiêu dùng.
2.04.measure|18,19,41,45,46|Đo lượng giá trị|Dùng thời gian của từng xưởng hay mức trung bình xã hội?|So sánh cơ sở riêng lẻ với điều kiện sản xuất trung bình của xã hội.|Thời gian lao động cá biệt~Xưởng A mất đúng ba giờ để làm một chiếc bàn. Xét số giờ riêng của A.~Con số này chỉ cho biết hao phí của một cơ sở.|Thời gian lao động xã hội cần thiết~Ở điều kiện trung bình của xã hội, một chiếc bàn cần hai giờ lao động.~Đây là chuẩn xã hội để đo lượng giá trị hàng hóa.
2.04.amount|20,21,22,23|Năng suất và cường độ|Sản lượng tăng có làm tổng giá trị tăng theo?|Giữ thời gian và mức độ phức tạp không đổi, xem hao phí lao động có tăng không.|Tăng năng suất~Cùng sức lực và thời gian, máy mới giúp cả ngành may gấp đôi số áo.~Giá trị mỗi áo giảm một nửa, tổng giá trị giữ nguyên.|Tăng cường độ~Không đổi kỹ thuật, thợ làm khẩn trương hơn và hao phí nhiều sức hơn trong một giờ.~Sản lượng và tổng giá trị tăng tương ứng, giá trị đơn vị giữ nguyên.
2.05|14,15,16,17|Hai mặt của lao động|Một lần may áo có mấy mặt lao động?|Cùng một hoạt động có thể xét theo nghề hoặc theo hao phí sức lực chung.|Lao động cụ thể~Ta xét cách thợ cắt vải, may tay áo và đính nút.~Hình thức nghề nghiệp hữu ích tạo ra giá trị sử dụng.|Lao động trừu tượng~Bỏ qua nghề may, ta xét hao phí sức lực và trí óc nói chung.~Sự hao phí lao động nói chung tạo ra giá trị hàng hóa.
2.06|24,25,26,27,28,29|Bản chất và chức năng của tiền|Niêm yết giá khác trả nợ ở đâu?|Tiền là vật ngang giá chung. Xác định việc tiền đang làm trong giao dịch.|Thước đo giá trị~Hiệu sách niêm yết một cuốn sách giá 60.000 đồng.~Giá thể hiện giá trị bằng tiền.|Phương tiện lưu thông~Khách đưa tiền mặt và nhận sách ngay tại quầy.~Tiền làm trung gian cho trao đổi trực tiếp.|Phương tiện thanh toán~Hôm nay khách trả khoản nợ mua sách tháng trước.~Việc chi trả diễn ra sau khi nhận hàng.
2.07|30,31,32,33|Dịch vụ và các quyền được trao đổi|Người mua thực sự nhận được gì?|Phân biệt lợi ích khi sử dụng, quyền được chuyển giao và giấy tờ có giá.|Dịch vụ~Sinh viên trả phí để được cắt tóc.~Dịch vụ gắn với nhà cung cấp và không thể lưu kho.|Quyền sử dụng đất~Hai bên chuyển nhượng quyền khai thác một thửa đất theo hợp đồng.~Đối tượng trao đổi là quyền sử dụng đất.|Thương hiệu~Một hãng mua lại tên tuổi đã được khách hàng biết đến của hãng khác.~Danh tiếng hình thành qua hoạt động sản xuất, kinh doanh có thể được định giá.|Chứng khoán~Nhà đầu tư mua cổ phiếu để nhận cổ tức.~Đây là giấy tờ có giá có thể mang lại thu nhập.
2.08|37,38,39|Đặc trưng của kinh tế thị trường|Thị trường khuyến khích sáng tạo nhưng có tự giải quyết ô nhiễm không?|Kinh tế hàng hóa phát triển cao vận hành theo cơ chế thị trường.|Ưu thế~Các hãng liên tục cải tiến mẫu xe để đáp ứng nhu cầu mới.~Động lực sáng tạo giúp khai thác tốt tiềm năng.|Khuyết tật~Các xưởng chạy theo doanh thu khiến nguồn nước chung bị ô nhiễm.~Thị trường khó tự khắc phục suy thoái môi trường và phân hóa xã hội.
2.09|40,41,42,43,47,50,54,56|Các quy luật thị trường|Điều gì khiến giá cả dao động quanh giá trị?|Xác định trọng tâm là hao phí, lượng mua bán hay ganh đua.|Quy luật giá trị~Xưởng phải đưa hao phí cá biệt về mức lao động xã hội cần thiết để đứng vững.~Sản xuất và trao đổi dựa trên hao phí xã hội cần thiết.|Quy luật cung cầu~Nhu cầu có khả năng thanh toán vượt số áo chào bán, đẩy giá lên trên giá trị.~Tương quan lượng cung và cầu tác động tới giá.|Quy luật cạnh tranh~Hai quán cùng tung chương trình khuyến mãi để giành khách của nhau.~Các chủ thể ganh đua để giành lợi thế.
3.01|3,4,6,7,9|Công thức chung của tư bản|Vòng lưu thông bắt đầu và kết thúc bằng gì?|H là hàng, T là tiền, T′ lớn hơn T.|H – T – H~Bán lúa lấy tiền mua vải để dùng.~Bán để mua, mục đích là giá trị sử dụng khác.|T – H – T′~Ứng tiền mua hàng rồi bán để thu về nhiều tiền hơn.~Mua để bán, mục đích là phần giá trị tăng thêm.
3.02|17,18,19,20|Giá trị thặng dư|Giá trị mới được chia như thế nào?|Tách phần bù giá trị sức lao động khỏi phần dôi ra.|Thời gian tất yếu~Trong phần đầu ca, người thợ tạo ra lượng giá trị vừa bằng giá trị sức lao động của mình.~Phần này tạo lượng giá trị tương đương v.|Thời gian thặng dư~Sau khi bù giá trị sức lao động, người thợ tiếp tục tạo giá trị cho chủ xưởng.~Giá trị mới dôi ra bị nhà tư bản chiếm hữu là m.
3.03|11,12,13,14|Sức lao động|Thuê một người thợ khác mua máy ở điểm nào?|Phân biệt khả năng làm việc của con người và phương tiện dùng để làm việc.|Sức lao động~Xưởng thuê khả năng làm việc của một thợ may trong một ca.~Khi sử dụng khả năng của người lao động, giá trị mới có thể được tạo ra.|Tư liệu sản xuất~Xưởng mua máy may để phục vụ ca làm việc.~Máy là phương tiện vật chất được dùng trong sản xuất.
3.04|11|Khi sức lao động trở thành hàng hóa|Vì sao người lao động có thể và cần bán sức lao động?|Cần đồng thời hai điều kiện, xét cả quyền tự quyết và tư liệu sản xuất.|Tự do về thân thể~Người thợ có quyền tự quyết định ký hợp đồng với xưởng nào.~Người lao động có thể tự định đoạt sức lao động của mình.|Thiếu tư liệu sản xuất cần thiết~Người thợ không có đủ vật liệu và máy để tự làm hàng bán.~Hoàn cảnh vật chất khiến họ phải bán sức lao động.
3.05|12,13|Hai thuộc tính của hàng hóa sức lao động|Chi phí đào tạo thuộc mặt nào?|Xét chi phí tái tạo trước, rồi xét tác dụng khi sử dụng.|Giá trị sức lao động~Ta tính tư liệu sinh hoạt, chi phí đào tạo và nuôi con của người lao động.~Các khoản cần thiết cho tái sản xuất sức lao động cấu thành giá trị.|Giá trị sử dụng của sức lao động~Chủ xưởng quan tâm khả năng tạo ra giá trị mới vượt giá trị sức lao động.~Đặc tính này bộc lộ trong quá trình sử dụng.
3.06|7,9,10,18,20|Bản chất của tư bản|Khi nào tiền vận động như tư bản?|Xem mục đích vận động và nguồn của phần tăng thêm.|Tiền làm trung gian~Người trồng lúa bán thóc để mua đồ dùng gia đình.~Mục đích cuối là một công dụng.|Tiền vận động như tư bản~Chủ xưởng ứng tiền mua tư liệu và sức lao động để thu giá trị thặng dư.~Giá trị ứng ra nhằm mang lại giá trị thặng dư do lao động làm thuê tạo ra.
3.07|21,22,23,28,29|Phân loại tư bản|Vải may áo có vừa bất biến vừa lưu động không?|Xét vai trò tạo giá trị thặng dư trước, rồi xét cách chuyển giá trị.|Bất biến và cố định~Máy dệt dùng nhiều năm, mỗi lô vải chỉ chịu một phần hao mòn.~Máy thuộc tư liệu sản xuất và chuyển giá trị dần.|Bất biến và lưu động~Toàn bộ bông nguyên liệu được dùng hết trong một mẻ sợi.~Nguyên liệu là tư liệu sản xuất chuyển hết giá trị một lần.|Khả biến và lưu động~Khoản ứng mua sức lao động cho một chu kỳ sản xuất.~Sức lao động tạo ra giá trị mới, khoản ứng này thuộc phần lưu động.
3.08|25,26,27|Tuần hoàn và chu chuyển|Ta đang xét hình thái hay sự lặp lại?|Tuần hoàn nhấn mạnh mặt chất, chu chuyển nhấn mạnh mặt lượng.|Tuần hoàn~Theo dõi tư bản từ tiền qua sản xuất, hàng hóa rồi trở về hình thái tiền với phần tăng thêm.~Trọng tâm là ba giai đoạn và chức năng kế tiếp.|Chu chuyển~Xưởng tính số lần một vòng vận động của vốn lặp lại trong năm.~Trọng tâm là sự lặp lại định kỳ theo thời gian.
3.09|30,31,38,49,56|Tỷ suất và khối lượng giá trị thặng dư|Đề hỏi một tỷ lệ hay một số tiền?|Khi nhân với V, đổi 300% thành 3. Trang 30 in đảo tỷ số thời gian, xem ví dụ trang 38.|Tỷ suất m′~Cần so sánh giá trị thặng dư với phần tư bản khả biến bằng phần trăm.~m′ = m/v × 100% biểu thị trình độ bóc lột.|Khối lượng M~Cần tính tổng số tiền thặng dư thu được từ cả xưởng trong tháng.~M = (m′ dưới dạng hệ số) × V, với V là tổng tư bản khả biến. M phản ánh quy mô.
3.10|33,34,37,38,39,41,42|Phương pháp sản xuất giá trị thặng dư|Ngày lao động dài hơn hay phần tất yếu ngắn lại?|Xác định biến thay đổi và phạm vi tăng năng suất.|Tuyệt đối~Ca làm tăng từ 8 lên 10 giờ, thời gian tất yếu vẫn là 4 giờ.~Kéo dài ngày lao động khi thời gian tất yếu giữ nguyên.|Tương đối~Ca vẫn 8 giờ, năng suất xã hội tăng giúp phần tất yếu giảm từ 4 xuống 2 giờ.~Rút ngắn thời gian tất yếu làm tăng phần thặng dư.|Siêu ngạch~Riêng một xưởng đổi công nghệ làm giá trị cá biệt thấp hơn giá trị thị trường.~Lợi thế do năng suất cá biệt vượt mức chung.
3.11|44,45,46|Tích lũy và quy mô tư bản|Phần thặng dư được dùng vào việc gì?|Tư bản hóa giá trị thặng dư là tích lũy. Tích tụ làm tăng quy mô tư bản cá biệt bằng cách này.|Tái sản xuất giản đơn~Xưởng lặp lại sản xuất với quy mô như kỳ trước.~Quy mô không đổi qua các kỳ.|Tái sản xuất mở rộng~Xưởng dùng một phần thặng dư để mua thêm máy và tăng quy mô sản xuất kỳ tới.~Phần thặng dư chuyển thành tư bản bổ sung.
3.12|59,60|Cạnh tranh trong ngành và giữa các ngành|Các chủ thể cùng làm một loại hàng hay thuộc nhiều ngành?|C2 trang 55 phân loại theo ngành. C3 trang 59 xét lợi nhuận bình quân giữa các ngành.|Trong nội bộ ngành~Hai nhà máy dệt cùng giành đơn hàng vải.~Cả hai cùng sản xuất trong ngành dệt.|Giữa các ngành~Vốn tìm nơi sinh lời giữa ngành dệt và ngành thép.~Vốn so sánh khả năng sinh lợi ở các lĩnh vực khác nhau.
3.13|49,50,53,54,55,56|Lợi nhuận và giá trị thặng dư|Khi bán ngang giá, vì sao p bằng m?|Lợi nhuận là hình thái chuyển hóa của giá trị thặng dư. Chú ý mẫu số khi so sánh hai tỷ suất.|Tỷ suất lợi nhuận~So sánh lợi nhuận với toàn bộ vốn ứng trước.~p′ = p/k × 100% đo mức sinh lợi của toàn bộ vốn.|Tỷ suất giá trị thặng dư~So sánh phần thặng dư với riêng tư bản khả biến.~m′ = m/v × 100% chỉ dùng v ở mẫu số.
3.14|53,61|Lợi nhuận thương nghiệp|Khoản chênh lệch mua bán bắt nguồn từ đâu?|Phân biệt biểu hiện ở khâu bán với nguồn gốc trong sản xuất.|Biểu hiện~Thương nhân so sánh giá bán với giá mua hàng hóa.~Chênh lệch giá bán và mua biểu hiện lợi nhuận thương nghiệp theo slide.|Nguồn gốc~Nhà sản xuất nhường một phần giá trị thặng dư để thương nhân giúp tiêu thụ hàng.~Phần được chia lại xuất phát từ giá trị thặng dư trong sản xuất.
3.15|62,63|Tư bản cho vay|Quyền nào chuyển sang người vay?|Quyền sử dụng tách khỏi quyền sở hữu. Khoản lời của người cho vay là lợi tức z.|Quyền sử dụng~Trong thời hạn vay, xưởng được dùng số tiền vay để kinh doanh.~Người vay nhận quyền dùng vốn có thời hạn.|Quyền sở hữu~Người cho vay vẫn là chủ của tư bản tiền tệ đã cho vay.~Chủ vốn nhường việc sử dụng để nhận lợi tức.
3.16|64,65,66|Địa tô tư bản chủ nghĩa|Lợi thế của mảnh ruộng có từ đâu?|Sau khi trừ lợi nhuận bình quân, nhà tư bản kinh doanh nông nghiệp trả địa tô cho địa chủ.|Chênh lệch I~Khoản địa tô tăng do đất vốn màu mỡ tự nhiên.~Lợi thế sẵn có đến từ điều kiện tự nhiên.|Chênh lệch II~Khoản chênh lệch phát sinh do đầu tư thâm canh cải tạo đất.~Lợi thế được tạo thêm bằng đầu tư.|Tuyệt đối~Chủ đất hưởng khoản địa tô dù đất xấu và chưa được cải tạo.~Khoản này gắn với độc quyền tư hữu ruộng đất.

4.01|2,3,11,12,13,14|Độc quyền và tổ chức độc quyền|Ai quyết định sản xuất và ai quyết định mua bán?|Doanh nghiệp lớn liên minh để chi phối thị trường. Xét mức độ quản lý chung.|Cartel~Các hãng ký thỏa thuận về giá và thị trường nhưng vẫn tự tổ chức mua bán.~Các bên phối hợp bằng hiệp nghị.|Syndicate~Xí nghiệp tự tổ chức sản xuất nhưng ban chung lo toàn bộ mua bán.~Chỉ khâu lưu thông mất độc lập.|Trust~Cả sản xuất lẫn tiêu thụ do một ban quản trị chung điều hành.~Hai khâu đều được thống nhất quản lý.|Consortium~Nhiều Trust và Syndicate thuộc các ngành liên quan cùng phụ thuộc một nhóm tài chính.~Liên kết dọc trên quy mô rộng hơn.
4.02|15,16,17,18,19,20,22,24,33|Đặc trưng kinh tế của độc quyền|Vốn được hợp nhất hay đưa ra nước ngoài?|Ngoài tập trung sản xuất còn có tài phiệt, xuất khẩu tư bản, phân chia thị trường và lãnh thổ ảnh hưởng.|Tư bản tài chính~Tư bản ngân hàng độc quyền hợp nhất với tư bản công nghiệp độc quyền.~Sự kết hợp này tạo cơ sở cho quyền lực của tài phiệt.|Xuất khẩu tư bản~Tập đoàn đưa vốn sang nước khác để đầu tư sinh lợi.~Đối tượng đưa ra nước ngoài là vốn.|Phân chia thị trường~Các tập đoàn ký hiệp định chia khu vực tiêu thụ trên thế giới.~Các liên minh thỏa thuận về phạm vi kinh doanh.
4.03|2,4,5,6,7|Độc quyền nhà nước|Chủ thể nào nắm vị thế độc quyền?|Xác định ai duy trì sức mạnh ở lĩnh vực then chốt.|Độc quyền nhà nước~Nhà nước duy trì các tổ chức ở ngành then chốt để nắm vị thế độc quyền.~Quyền lực nhà nước gắn với sức mạnh kinh tế của tổ chức độc quyền.|Độc quyền tư nhân~Một nhóm hãng tư nhân liên minh áp giá độc quyền mà không có nhà nước tham gia.~Quyền chi phối thuộc các doanh nghiệp tư nhân.
4.04|25,26,27,28|Đặc trưng của độc quyền nhà nước|Sự kết hợp biểu hiện qua người, tài sản hay chính sách?|Phân loại theo yếu tố trực tiếp được đề cập.|Kết hợp nhân sự~Một lãnh đạo ngân hàng chuyển sang giữ vị trí trong chính phủ rồi quay lại ngân hàng.~Nhân sự luân chuyển giữa hai phía.|Sở hữu nhà nước~Nhà nước hình thành và sở hữu cơ sở sản xuất mới.~Trọng tâm là quyền sở hữu tài sản.|Điều tiết kinh tế~Nhà nước thay đổi thuế và tín dụng để tác động tới đầu tư.~Thuế, ngân sách và tín dụng là các công cụ điều tiết.
4.05|8,9,10|Tác động của độc quyền|Nguồn lực tập trung được dùng vào đâu?|Độc quyền vẫn có cạnh tranh và có thể tác động theo hai chiều.|Tác động tích cực~Một tổ chức lớn đầu tư phòng nghiên cứu giúp tăng năng suất toàn ngành.~Nguồn lực lớn có thể thúc đẩy kỹ thuật.|Tác động tiêu cực~Doanh nghiệp chi phối thị trường trì hoãn công nghệ mới để bảo vệ lợi thế.~Độc quyền có thể kìm hãm tiến bộ và gây thiệt hại cho người mua.
5.01||Các mô hình kinh tế qua các kỳ Đại hội|Từ 1954, tên mô hình thay đổi qua những kỳ nào?|Hãy lập bảng gồm kỳ Đại hội, tên mô hình và văn kiện gốc. Để trống mốc chưa có căn cứ.
5.02|3,4|Kinh tế thị trường định hướng XHCN|Quy luật vận hành và mục tiêu xã hội khác nhau thế nào?|Ở Việt Nam cơ chế thị trường đi cùng điều tiết của Nhà nước dưới sự lãnh đạo của Đảng.|Cơ chế thị trường~Giá và cung cầu tự điều chỉnh cách phân bổ nguồn lực.~Đây là phương thức vận hành theo quy luật thị trường.|Định hướng xã hội~Mục tiêu là dân giàu, nước mạnh, dân chủ, công bằng, văn minh.~Đây là đích phát triển mà nền kinh tế hướng tới.
5.03|5,6,7|Vì sao phát triển mô hình này?|Vì sao lựa chọn này phù hợp với Việt Nam?|Phân biệt xu hướng khách quan, ưu thế phát triển và nguyện vọng xã hội.|Bối cảnh khách quan~Lập luận nhấn mạnh sự phù hợp với xu thế phát triển chung của thế giới.~Căn cứ là bối cảnh phát triển.|Nguyện vọng của người dân~Lập luận xuất phát từ mong muốn sống trong xã hội dân chủ và công bằng.~Căn cứ là mong muốn của nhân dân.|Ưu thế phát triển~Lập luận tập trung vào khả năng thúc đẩy phát triển kinh tế Việt Nam.~Căn cứ là tác dụng của mô hình.
5.04|8,9,10,11,12,13,14|Vai trò các thành phần kinh tế|Chủ đạo khác một động lực quan trọng ở đâu?|Nhiều thành phần cùng tồn tại. Tăng trưởng gắn với công bằng xã hội, phân phối theo lao động, hiệu quả và phúc lợi.|Kinh tế nhà nước~Theo trang 10, thành phần nào giữ vai trò chủ đạo?~Cụm chủ đạo gắn với kinh tế nhà nước.|Kinh tế tư nhân~Trong mô hình đa thành phần, slide gọi thành phần nào là một động lực quan trọng?~Cụm một động lực quan trọng gắn với kinh tế tư nhân.
5.05|25,26,27,28|Lợi ích kinh tế|Điều gì trực tiếp thúc đẩy các chủ thể?|Lợi ích kinh tế phản ánh mục đích, động cơ và tạo cơ sở cho các lợi ích khác.|Người lao động~Chủ thể nào quan tâm trực tiếp đến tiền công nhận được sau một ca?~Thu nhập là lợi ích trực tiếp từ việc làm thuê.|Chủ doanh nghiệp~Chủ thể nào quan tâm trước hết tới lợi nhuận của doanh nghiệp mình sở hữu?~Lợi nhuận thể hiện lợi ích của chủ doanh nghiệp.
5.06|15,16,17|Thể chế và thể chế kinh tế|Hệ thống quy tắc điều chỉnh phạm vi nào?|Xét cả quy tắc, bộ máy quản lý và cách vận hành.|Thể chế nói chung~Khái niệm nào bao quát cách điều chỉnh hoạt động của con người trong cả chế độ xã hội?~Phạm vi gồm nhiều lĩnh vực xã hội.|Thể chế kinh tế~Khái niệm chuyên biệt nào chỉ hệ thống điều chỉnh hành vi sản xuất, kinh doanh và quan hệ kinh tế?~Trọng tâm là hành vi của các chủ thể kinh tế.
5.07|18|Hoàn thiện thể chế thị trường|Vì sao có quy định rồi vẫn cần hoàn thiện?|Phân biệt sự ăn khớp, độ bao phủ và hiệu quả khi áp dụng.|Chưa đồng bộ~Hai quy định cho cùng một giao dịch lại yêu cầu các bước trái nhau.~Các bộ phận thiếu nhất quán.|Chưa đầy đủ~Một loại thị trường còn thiếu hẳn quy tắc điều chỉnh.~Hệ thống còn khoảng trống.|Kém hiệu quả~Các quy định đã thống nhất và bao phủ nhưng thực thi không đạt mục tiêu.~Vấn đề nằm ở kết quả vận hành.
6.01|32,36|Công nghiệp hóa và hiện đại hóa|Điều gì thay đổi khi đưa công nghệ vào sản xuất?|Mục tiêu là tăng năng suất xã hội. Xem phạm vi chuyển đổi được mô tả.|Công nghiệp hóa theo nghĩa cơ bản~Khái niệm ở trang 32 nhấn mạnh việc chuyển từ thủ công sang máy móc trong sản xuất.~Trọng tâm là phương thức lao động bằng máy.|Công nghiệp hóa gắn với hiện đại hóa~Khái niệm ở trang 36 bao quát cả dịch vụ, quản lý và phương pháp tiên tiến.~Phạm vi chuyển đổi toàn diện hơn, có tiến bộ khoa học và công nghệ.
6.02|5,10,15,20|Bốn cuộc cách mạng công nghiệp|Công nghệ nào đánh dấu từng lần chuyển đổi?|Theo dõi lần lượt cơ giới hóa, điện khí hóa, tự động hóa bằng CNTT rồi kết nối thông minh.|Lần thứ nhất~Một nhà máy chuyển từ lao động thủ công sang máy móc chạy bằng sức nước và hơi nước. Đây là cuộc cách mạng công nghiệp lần thứ mấy?~Sức nước và hơi nước gắn với cơ giới hóa.|Lần thứ hai~Động cơ điện và dây chuyền chuyên môn hóa là dấu hiệu của cuộc cách mạng nào?~Điện năng là dấu hiệu tiêu biểu của lần hai.|Lần thứ ba~Nhà máy dùng công nghệ thông tin để tự động hóa sản xuất, chuyển sang công nghệ số. Đó là lần thứ mấy?~Lần ba gắn với điện tử và công nghệ thông tin.|Lần thứ tư~Nhà máy kết nối thiết bị qua IoT, phân tích dữ liệu lớn bằng AI. Đây là dấu hiệu của lần thứ mấy?~Kết nối vạn vật, AI và in 3D là các dấu hiệu của lần bốn.
6.03|33,34,35|Các mô hình công nghiệp hóa|Mô hình nào đi từ công nghiệp nhẹ?|Xem điểm xuất phát và cách tận dụng công nghệ.|Anh cổ điển~Bắt đầu bằng ngành dệt cần ít vốn và thu lợi nhanh.~Công nghiệp nhẹ đi trước.|Liên Xô cũ~Ưu tiên phát triển công nghiệp nặng ngay từ đầu.~Ngành nặng là trọng tâm ban đầu.|Nhật Bản và NICs~Rút ngắn quá trình bằng công nghệ đi trước, thúc đẩy xuất khẩu và thay thế nhập khẩu.~Kết hợp lợi thế trong nước với nguồn lực bên ngoài.
6.04|36,37|Tính tất yếu của công nghiệp hóa|Lý do nào phổ biến, lý do nào gắn với Việt Nam?|Xem lập luận nói về mọi quốc gia hay điều kiện quá độ cụ thể.|Quy luật phát triển chung~Cả nước đi trước và đi sau đều phải phát triển lực lượng sản xuất.~Lập luận có phạm vi phổ biến.|Yêu cầu của Việt Nam~Nước ta cần xây dựng cơ sở vật chất và kỹ thuật cho chủ nghĩa xã hội từ trình độ phát triển thấp.~Lập luận xuất phát từ điều kiện quá độ ở Việt Nam.
6.05|38,39|Nội dung công nghiệp hóa ở Việt Nam|Tạo tiền đề khác thực hiện chuyển đổi ở đâu?|Phân biệt chuẩn bị điều kiện với thay đổi thực tế trong sản xuất và cơ cấu kinh tế.|Tạo lập điều kiện~Địa phương chuẩn bị nguồn lực trong và ngoài nước cho dự án hiện đại hóa.~Đây là giai đoạn chuẩn bị tiền đề.|Thực hiện chuyển đổi~Xưởng đưa dây chuyền hiện đại vào hoạt động và tổ chức lại sản xuất.~Ứng dụng công nghệ và chuyển dịch cơ cấu là nhiệm vụ trực tiếp.
6.06|40,42|Hội nhập kinh tế quốc tế|Các nền kinh tế gắn kết trên cơ sở nào?|Chia sẻ lợi ích đi cùng việc tuân thủ chuẩn mực quốc tế chung.|Chia sẻ lợi ích~Hai quốc gia cùng mở cơ hội tiếp cận thị trường để đôi bên cùng hưởng lợi.~Trọng tâm là lợi ích chung của các bên.|Tuân thủ chuẩn mực~Các bên áp dụng đúng bộ quy tắc chung đã cam kết khi giao thương.~Trọng tâm là việc thực hiện chuẩn mực quốc tế.
6.07|48,49|Các mốc và cam kết hội nhập|Cam kết nào khác với thời điểm gia nhập?|Tách việc tham gia liên kết khỏi hoàn thành một lộ trình cụ thể.|ASEAN~Trang 48 nhắc tới xây dựng cộng đồng khu vực Đông Nam Á nào?~Việt Nam thực hiện cam kết xây dựng Cộng đồng ASEAN.|WTO~Trang 49 gắn lộ trình cắt giảm thuế quan từ năm 2014 với tên nào?~Đây là lộ trình theo WTO, không cho biết năm gia nhập.
6.08|41,42|Vì sao cần hội nhập?|Đâu là xu thế, đâu là cách phát triển?|Toàn cầu hóa tạo bối cảnh, hội nhập là phương thức phát triển phổ biến.|Xu thế khách quan~Các nền kinh tế liên kết ngày càng chặt trong bối cảnh toàn cầu hóa.~Lập luận nêu bối cảnh khách quan.|Phương thức phát triển~Một nước đang phát triển chọn tham gia liên kết kinh tế để phát triển đất nước.~Lập luận nhấn mạnh con đường phát triển được nhiều nước sử dụng.
6.09|43,44,45|Tác động của hội nhập với Việt Nam|Doanh nghiệp mở rộng đầu ra nhưng có thể gặp rủi ro nào?|Xét tiếp cận nguồn lực mới và mức độ dễ tổn thương khi thị trường thay đổi.|Cơ hội~Doanh nghiệp tiếp cận công nghệ mới và mở rộng thị trường xuất khẩu.~Hội nhập tạo điều kiện tiếp nhận vốn, kỹ thuật và nâng chất lượng nhân lực.|Thách thức~Ngành hàng phụ thuộc thị trường ngoài nước nên gặp khó khi nhu cầu bên ngoài giảm.~Cạnh tranh, phụ thuộc và phân phối lợi ích thiếu công bằng có thể gây bất lợi.`;
export const skills = rows
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [id, p, title, guide, tip, ...items] = line.split("|");
    return {
      id,
      topic: id.slice(0, 4),
      chapter: +id[0],
      title,
      guide,
      tip,
      pages: p ? p.split(",").map(Number) : [],
      items: items.map((x) => {
        const [label, example, reason] = x.split("~");
        return { label, example, reason };
      }),
    };
  });
export const topics = skills.filter((s) => s.id === s.topic);
export const skill = (id: string) => skills.find((s) => s.id === id)!;
export type Q = {
  status: "checked";
  id: string;
  skill: string;
  stem: string;
  choices: Record<string, string>;
  answer: string;
  why: Record<string, string>;
  pages: number[];
  group: string;
  origin: string;
  number?: number;
  context?: string;
  steps?: string[];
  ref?: string;
  related?: string[];
};
export const letters = "ABCD";
const primaryPages: Record<string, number> = {
  "s2.04-0": 8,
  "s2.04-1": 10,
  "s2.04-2": 10,
  "s2.04.amount-0": 22,
  "s2.04.amount-1": 22,
  "s2.07-1": 31,
  "s2.07-2": 32,
  "s2.07-3": 33,
  "s2.09-1": 50,
  "s2.09-2": 54,
  "s3.07-0": 28,
  "s3.07-1": 29,
  "s3.07-2": 22,
  "s3.09-1": 31,
  "s3.10-1": 37,
  "s3.10-2": 41,
  "s4.01-0": 11,
  "s4.01-1": 12,
  "s4.01-2": 13,
  "s4.01-3": 14,
  "s5.04-0": 10,
  "s5.04-1": 10,
  "s5.05-0": 27,
  "s5.05-1": 27,
  "s6.02-1": 10,
  "s6.02-2": 15,
  "s6.02-3": 20,
  "s6.07-1": 49,
  "s6.09-1": 44,
};
export const extra: Q[] = skills.flatMap((s) =>
  s.items.map((item, i) => {
    const id = "s" + s.id + "-" + i;
    return {
      status: "checked" as const,
      id,
      skill: s.id,
      stem:
        item.example +
        (item.example.endsWith("?") ? "" : " Hãy chọn khái niệm phù hợp."),
      group: id,
      answer: letters[i],
      origin: "Câu luyện bổ sung",
      pages: primaryPages[id]
        ? [primaryPages[id], ...s.pages.filter((n) => n !== primaryPages[id])]
        : s.pages,
      choices: Object.fromEntries(s.items.map((x, j) => [letters[j], x.label])),
      why: Object.fromEntries(s.items.map((x, j) => [letters[j], x.reason])),
    };
  }),
);
