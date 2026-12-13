# Thay đổi

Ghi theo phiên bản, mới nhất ở trên. Nội dung mục của từng phiên bản được dùng làm ghi chú
hiển thị trong trang **Cài đặt → Phiên bản & cập nhật**.

## [0.7.0] - 2026-12-13

### Mới
- **Chữ ký cửa hàng**: ký mẫu một lần trong **Cài đặt → Cửa hàng**. App tự đóng chữ ký này vào hợp đồng và biên bản, cả xe ký gửi và lượt Mioto.
- **Tự tạo hợp đồng, biên bản có chữ ký hai bên**: bấm Giao xe → có hợp đồng và biên bản giao xe; bấm Quyết toán → có biên bản nhận xe. Mở bản mềm gửi khách, không cần in. Nút in vẫn giữ để in khi cần.
- Màn xem lại trước khi giao/nhận báo nếu cửa hàng chưa có chữ ký mẫu.

### Thay đổi
- **Thu tiền thuê lúc giao xe mặc định 0%** thay cho 100%.

### Lưu ý
- Mẫu Word bạn đã tự thay sẽ không tự có chữ ký. Thêm biến `{ky.giao_a}`, `{ky.giao_b}`, `{ky.nhan_a}`, `{ky.nhan_b}` vào chỗ ký (xem nhóm "Chữ ký (ảnh)" trong danh sách biến).

## [0.6.1] - 2026-11-21

### Sửa lỗi
- **Cọc thu lúc giao xe không được trừ vào số còn phải trả** dù lượt không giữ cọc phạt nguội. Giờ cọc thu lúc giao chỉ là cọc phạt nguội tới mức "Giữ lại chờ phạt nguội" của lượt, phần vượt được trừ.

## [0.6.0] - 2026-11-21

### Mới
- **Xem lại trước khi xác nhận giao/nhận xe**: giờ, ODO, quãng đường, nhiên liệu hoặc pin, ảnh, chữ ký và số tiền thu ngay.
- **Pin xe điện nhập chính xác từng %** bằng thanh kéo hoặc gõ số.
- **Quyết toán khi khách chưa trả đủ**: ghi phần còn nợ kèm ngày hẹn trả. Việc cần làm nhắc đến khi thu đủ, quá hẹn thì báo đỏ. Biên bản nhận xe có dòng "Bên B còn nợ".
- **Doanh thu theo quý** trong Thu chi (quản trị): tách thuê trực tiếp và Mioto, xuất Excel để kê khai.
- **Nhắc tra phí ETC** (VETC/ePass) của biển số trong thời gian thuê, ở bước nhận xe.

### Thay đổi
- **Cọc khách gửi trước khi nhận xe được trừ vào số còn phải trả**, vì đó là cọc giữ xe. Cọc thu lúc giao xe là cọc phạt nguội, không trừ.

### Sửa lỗi
- Biên bản nhận xe in sau khi quyết toán có thể ra sai số tiền. Giờ biên bản in đúng số đã chốt lúc quyết toán.

### Lưu ý
- Tiền khách Mioto trả thẳng cho cửa hàng được tách riêng và mặc định không cộng vào doanh thu tự kê khai. Hãy đối chiếu với chứng từ Mioto gửi.

## [0.5.3] - 2026-11-04

### Thay đổi
- **Xe ký gửi chỉ nhận khách trực tiếp**, vì Mioto không cho phép xe ký gửi. App chặn khi đặt xe, sửa lượt và khi chuyển xe còn lượt Mioto đang mở sang ký gửi. Xe nhà vẫn đặt qua Mioto như cũ.
- Phần chủ xe chỉ còn **tiền thuê × %**, không còn phí sàn trong đối soát và file Excel.

## [0.5.2] - 2026-11-04

### Mới
- **Đối soát chủ xe ký gửi** trong Thu chi: phần chủ xe từng lượt, đã trả, còn phải trả, tổng còn nợ; nút **Ghi đã trả chủ xe** điền sẵn số tiền và tháng; có trong file Excel.
- Phần chủ xe tính trên tiền thuê, vượt km, quá giờ, giảm giá. Không tính đền bù, phí giao xe, phí hủy, bù xăng và các khoản thu hộ.
- **Lãi đã trừ phần chủ xe** ngay tháng giao xe, kể cả ở Tổng quan. Khi ghi đã trả, lãi không bị trừ thêm lần nữa.

### Lưu ý
- % chia chốt lúc giao xe: đổi % về sau không làm đổi số của lượt đã giao. Lượt giao trước khi xe chuyển sang ký gửi thì không chia.
- Lượt thuê dài nhiều tháng tính hết vào tháng giao xe. Khách chưa trả vẫn tính phần chủ xe, app có cảnh báo để bạn quyết định lúc trả.

## [0.5.1] - 2026-11-04

### Sửa lỗi quan trọng
- **Lưu trữ hoặc bỏ lưu trữ phụ kiện trong danh mục làm mất giá trị đền bù** và đánh dấu nổi bật của phụ kiện đó. Nếu từng làm vậy, vào **Cài đặt → Phụ kiện** (cả mục đã lưu trữ) kiểm tra và nhập lại giá trị.

### Mới
- **Trang Xe chia nhóm Xe nhà và Xe ký gửi**; quản trị thấy badge **Top doanh thu** và **Top lượt thuê** của tháng.
- **Hoạt ảnh và số chạy** ở Tổng quan, Thu chi, biểu đồ, hộp thoại. Tự tắt nếu máy bật giảm chuyển động.
- **Xe ký gửi**: bắt buộc có tên chủ xe và % chia; Việc cần làm ghi rõ cần nhắc chủ xe nào, có nút gọi. Chủ xe tự trả bảo dưỡng, sửa chữa, phụ tùng, giấy tờ nên các khoản này không ghi được vào sổ cửa hàng.
- **Phạt nguội**: báo đúng khi chủ xe đang giữ xe, và không tự gắn cho khách nếu cùng lúc có ghi chủ xe dùng.

### Cải thiện
- Nút trên điện thoại to hơn, dễ bấm một tay. Chữ phụ, số tiền và nút chính ở giao diện tối rõ hơn.
- Huy hiệu trạng thái ở chi tiết lượt thuê không còn bị cắt; nhãn năm trên biểu đồ không còn chồng nhau.

### Lưu ý
- Nhân viên không còn thấy thông tin chủ xe, không ghi được trả chủ xe, mua xe, trả góp.
- Ghi tạm ngưng trùng lượt khách đã đặt phải có quản trị xác nhận. Xe còn lượt chưa xong hoặc đang giữ cọc thì chưa lưu trữ được.
- App chưa tự tính tiền chia cho chủ xe: bản này vẫn cần tự tính, rồi ghi khoản **Trả chủ xe ký gửi**.

## [0.5.0] - 2026-11-02

### Mới
- **Cho thuê qua Mioto**: lúc đặt xe chọn *Khách trực tiếp* hoặc *Đặt qua Mioto*. Lượt Mioto in đúng **hợp đồng và biên bản bàn giao của Mioto**, điền sẵn chủ xe, khách, xe; mã chuyến Mioto làm số hợp đồng; giá theo app, ghi tiền khách trả trước qua app (40% / 100%).
- **Phí sàn Mioto** (mặc định 15%, chỉ quản lý thấy, không in): tự trừ vào Thu chi; thẻ **Mioto chưa chuyển tiền** để đánh dấu đã nhận một hay nhiều chuyến.
- **Thu chi → Theo kênh đặt xe**: so sánh Mioto với khách trực tiếp (thực nhận/ngày xe), khách biết tới qua đâu, bao nhiêu lượt là khách quay lại.
- **Sửa giá thuê/ngày khi đặt xe và khi gia hạn** (khách trả giá) — chỉ áp cho lượt đó.
- **Danh bạ khách** khi đặt xe: bấm ▾ cạnh ô tìm khách, lướt A–Z hoặc theo lần thuê gần đây.
- **Xe điện**: thuê bao nhiêu ngày được sạc miễn phí bấy nhiêu lượt, quá thì phụ thu 40.000đ/lượt; thêm **tiền điện** 800đ/1% pin thiếu khi trả hoặc 400đ/km (mỗi xe chọn sẵn, đổi được lúc nhận xe).
- Ô mới cho hợp đồng Mioto: giấy đăng ký xe (Sửa xe), nơi cấp GPLX (Khách), thường trú/tạm trú người đại diện (Cài đặt → Cửa hàng).

### Lưu ý
- Xe điện đang có: vào **Sửa xe** kiểm tra phụ thu mỗi lượt sạc (bản cũ mặc định 30.000đ). Lượt đặt trước bản này vẫn tính sạc theo cách cũ.

## [0.4.5] - 2026-10-31

### Mới
- **Cập nhật được từ Family Organizer**: trên máy chủ nhà, Family Organizer (Quản lý Server → Ứng dụng trong nhà) xem được phiên bản Car Rental, báo khi có bản mới, và bấm cập nhật hoặc khởi động lại ngay tại đó. App vẫn tự sao lưu dữ liệu trước khi cập nhật và tự quay về bản cũ nếu bản mới lỗi, y như khi cập nhật trong Car Rental.

## [0.4.4] - 2026-10-17

### Mới
- **Thuê tháng: thu tiền từng tháng** — panel Thu/chi hiện đã trả đến tháng mấy, tháng tiếp theo (báo quá hạn), lịch từng tháng; nút **Thu tháng** chọn 1 / 2 / 3 / 6 tháng hoặc tất cả, tự điền số tiền và ghi chú.

## [0.4.3] - 2026-10-17

### Mới
- **Ảnh giao/nhận xe đóng dấu tọa độ GPS** (kèm sai số) dưới dòng giờ và biển số. Lần đầu iPhone hỏi quyền vị trí — chọn Cho phép.
- **Sửa ODO lúc giao** khi lỡ nhập nhầm: trong **Gia hạn / sửa thông tin** của lượt đang thuê.
- Nút **0% / 50% / 70% / 100%** điền nhanh tiền thuê thu khi giao xe.

### Sửa lỗi
- Sao lưu lên Telegram: ảnh/văn bản đọc lỗi hoặc gửi hỏng giữa chừng không còn bị bỏ sót, đêm sau tự gửi tiếp. Trang Sao lưu báo nếu có file chưa gửi được.

## [0.4.2] - 2026-10-17

### Sửa lỗi
- iPhone: thanh nút dưới màn hình không còn bị nổi lên giữa màn hình sau khi gửi ảnh qua Zalo/Messenger hoặc gõ chữ (trước đây phải tắt app mở lại).
- Đổi tùy chọn ảnh gửi khách nhiều lần không còn báo "Không tạo được ảnh".

## [0.4.1] - 2026-10-14

### Mới
- **Xe trống & báo giá** — chọn ngày giờ là thấy xe nào trống kèm giá, gửi báo giá qua Zalo, bấm để đặt luôn (nút **+** hoặc trên Lịch xe).
- **Gửi khách xác nhận đặt xe** ngay sau khi tạo lượt thuê, kèm mã QR tiền cọc.
- **Phụ lục gia hạn** — gia hạn khi khách đang giữ xe: in phụ lục, gửi khách phiếu gia hạn.
- **Lịch bảo dưỡng theo hạng mục** (thay dầu, lọc gió, má phanh, lốp…) ở trang xe: nhắc khi đến hạn, ghi đã làm kèm chi phí.
- **Phạt nguội** — nút Kiểm tra ngay khi hoàn cọc, tự tra vào ngày đến hạn hoàn cọc; gửi khách thông báo phạt và ghi khách trả lại tiền; hồ sơ ghi nhầm thì hủy (không xóa).
- **Lưu nháp** biên bản giao/nhận xe và đơn đặt xe — iPhone tải lại trang không mất dữ liệu.

### Cải tiến
- Việc cần làm nhắc thêm: chờ quyết toán, khách còn nợ, chưa hoàn tiền cho khách.
- Telegram nhắc trước giờ giao xe; tin nhắn không còn mất khi lỗi mạng (tự gửi lại).
- Phạt lớn hơn cọc đang giữ: trừ hết cọc, phần vượt ghi thành khách còn nợ.
- Ghi chú phiên bản ở trang Cập nhật hiển thị gọn, bấm "Xem chi tiết" để xem đầy đủ.

## [0.4.0] - 2026-10-13

### Mới
- **Đọc GPLX từ ảnh** — tải ảnh vào ô **Mặt trước GPLX** trong hồ sơ khách (thẻ PET, cả mẫu cũ của Bộ GTVT lẫn mẫu mới của Cục CSGT), app tự đọc và điền **số GPLX, hạng, ngày cấp, ngày hết hạn** (hoặc "Không thời hạn"). Họ tên chỉ điền khi ô còn trống; khác tên khách đang nhập thì app cảnh báo — GPLX phải đúng của người thuê. Ảnh nghiêng, xoay ngang hay lộn ngược vẫn đọc được.
- **Ngày cấp GPLX** — trường mới trong hồ sơ khách, hiện ở trang khách và dùng được trong mẫu hợp đồng bằng `{khach.gplx_ngay_cap}`.
- **Tự lấy ảnh chân dung từ CCCD** — chọn ảnh mặt trước CCCD gắn chip (ở nút quét QR hoặc ô **Mặt trước CCCD**), app cắt ảnh chân dung trên thẻ, xoay thẳng và điền vào **Ảnh chân dung** nếu khách chưa có ảnh.
- **QR hỏng vẫn lấy được thông tin khách** — ảnh mặt trước căn cước mà không đọc được QR thì app đọc chữ trên thẻ: **số CCCD, họ tên, ngày sinh, giới tính, nơi thường trú**. Chỉ điền ô còn trống; khác thông tin đang nhập thì cảnh báo, không điền đè. Ngày cấp in ở mặt sau thẻ nên vẫn nhập tay.
- **Tải ảnh CCCD là điền luôn thông tin** — ô **Mặt trước CCCD** (CCCD gắn chip) và **Mặt sau CCCD** (thẻ Căn cước từ 7/2024, QR in ở mặt sau) tự đọc QR và điền như khi quét. Ảnh là thẻ của người khác thì app cảnh báo, không điền đè.

### Cải tiến
- **Quét QR căn cước nhạy hơn nhiều** — đọc được QR mờ, loang mực, ảnh đã gửi qua Zalo (trước đây nhiều ảnh báo "Không tìm thấy QR căn cước"). Quét bằng camera cũng bắt mã nhanh hơn.
- Hộp quét QR ghi rõ chỗ in QR: CCCD gắn chip ở **mặt trước**, thẻ Căn cước (từ 7/2024) ở **mặt sau**. Nút chọn ảnh đổi thành **Chụp / chọn ảnh thẻ**.

### Lưu ý
- Thông tin đọc từ chữ trên ảnh (GPLX, hoặc CCCD khi QR hỏng) có thể sai vài chữ — app luôn nhắc **kiểm tra lại** trước khi lưu. Thông tin đọc từ QR thì chính xác.
- Việc đọc ảnh chạy ngay trên điện thoại, ảnh không gửi đi đâu. Lần đầu đọc chữ, app tải thêm khoảng 5,5 MB dữ liệu nhận dạng chữ (sau đó dùng lại, không cần tải nữa); mỗi lần đọc mất vài giây.

## [0.3.0] - 2026-10-10

### Mới
- **Trang Thu chi** (menu **Thu chi**, chỉ quản trị) — tiền vào, tiền ra và lãi của từng xe và cả cửa hàng, xem theo tháng hoặc theo năm:
  - 4 con số chính: **Tổng thu** (tiền thuê khách đã trả + thu khác), **Chi vận hành**, **Lãi vận hành**, **Dòng tiền ròng** (sau mua xe, trả góp). Kèm **khách còn nợ**, **sắp thu** và **cọc đang giữ**.
  - **Biểu đồ 12 tháng** thu – chi – lãi: chạm vào một tháng để xem số, bấm để mở tháng đó. Nút **Xem bảng** để xem dạng bảng số.
  - **Theo xe**: lãi/lỗ, số lượt thuê, % thời gian có khách của từng xe. Bật **Chia chi phí chung** để chia đều tiền bến bãi, lương… cho các xe khi so xe nào lời, xe nào lỗ. Bấm vào một xe để xem riêng xe đó, kèm các lượt thuê và khoản khách còn nợ.
  - **Theo hạng mục**: tiền đi đâu nhiều nhất (lương, bến bãi, sửa chữa…). Bấm vào hạng mục để lọc sổ.
  - **Sổ thu chi**: mọi khoản tiền thuê và chi phí theo từng ngày, lọc thu/chi và hạng mục.
  - **Xuất Excel**: tổng hợp theo xe, sổ thu chi, theo hạng mục, theo tháng — gửi kế toán hoặc lưu trữ.
- **Ghi chi phí** — nút **+ → Ghi chi phí** (nhân viên cũng dùng được, ví dụ đổ xăng, rửa xe), nút **Ghi khoản** trên trang Thu chi, hoặc **⋯ → Ghi chi phí cho xe** trong trang xe:
  - Hơn 20 hạng mục: xăng/sạc, rửa xe, bến bãi, phí cầu đường, đi lại giao xe, bảo dưỡng, sửa chữa, lốp – ắc quy, phụ kiện, đăng kiểm, bảo hiểm, phạt nguội, lương, mặt bằng, quảng cáo, thuế, trả chủ xe ký gửi, trả góp, mua xe… và khoản thu khác (bảo hiểm bồi thường, bán xe, thanh lý).
  - Gắn với một xe, hoặc để **Chung** cho chi phí của cả cửa hàng.
  - Chụp **ảnh hóa đơn**, ghi nơi chi, ODO lúc bảo dưỡng / sửa chữa.
  - Ghi chi phí **đăng kiểm, bảo hiểm, phí đường bộ, bảo dưỡng** thì cập nhật luôn hạn mới cho xe (nút nhanh +12 tháng, +1 năm, +10.000 km…) — app thôi nhắc hạn cũ.
  - Ghi nhầm: bấm vào khoản đó → **Hủy phiếu**. Phiếu hủy vẫn lưu để đối chiếu, không tính vào tổng.
- **Khoản định kỳ** — bến bãi, lương, trả góp, internet, bảo hiểm năm… nhập một lần (hằng tháng, 3 tháng, 6 tháng hoặc hằng năm), app tự ghi vào sổ khi đến ngày. Chọn ngày bắt đầu trong quá khứ thì app ghi bù các kỳ đã qua. Sửa số tiền hoặc tạm ngưng bất cứ lúc nào.
- **Trang xe**: thẻ **Thu chi năm nay** — thu, chi, lãi của riêng xe đó và vài khoản gần nhất.
- **Phạt nguội**: nút **Ghi chi nộp phạt** trong hồ sơ vi phạm, điền sẵn xe, số tiền, nội dung.

### Cải tiến
- **Tổng quan**: thẻ "Đã thu tháng" đổi thành **Lãi tháng** (đã thu − chi trong tháng). Bấm vào thẻ Doanh thu / Lãi để mở trang Thu chi. Số đã thu nay tính cả phần cọc cấn trừ sang tiền thuê và phí hủy giữ lại (trước đây bị sót).

### Cách tính
- Thu chi tính theo **ngày nhận / chi tiền thật**. Cọc đang giữ là tiền của khách, chưa tính là thu. "Doanh thu tháng" ở Tổng quan vẫn là giá trị các lượt nhận xe trong tháng (kể cả phần khách chưa trả), nên có thể khác số thu.
- Mua xe, trả góp, bán xe tính riêng vào **dòng tiền ròng**, không làm sai lãi vận hành của tháng.

## [0.2.10] - 2026-10-10

### Mới
- **Chỉnh phụ kiện, tiện nghi ngay khi đặt xe** — chọn xe xong, form **Đặt xe mới** hiện mục **Phụ kiện & tiện nghi kèm xe**:
  - Bỏ tick món đang thiếu (đem sửa, bị hỏng…) → hợp đồng và biên bản giao xe không ghi món đó.
  - Thêm món riêng cho lượt này (ghế trẻ em, áo mưa…) — gõ tên, app gợi ý theo danh mục và điền sẵn giá trị đền bù.
  - Chỉ áp dụng cho lượt đó, danh sách gốc của xe giữ nguyên. Chưa giao xe thì sửa lại được trong **Sửa lịch, đổi xe**.
  - **Giao xe**: checklist phụ kiện lấy đúng danh sách đã chỉnh, và thêm được món giao kèm ngay lúc giao.
- **Tiền giữ chờ phạt nguội chỉnh được cho từng lượt** — form Đặt xe có ô **Giữ lại chờ phạt nguội** (số tiền + số ngày), mặc định theo **Cài đặt → Giá & quy định** nhưng không vượt tiền cọc của lượt. Quyết toán gợi ý đúng mức đã ghi trong hợp đồng.

### Sửa
- **Hợp đồng — Điều 4 (Đặt cọc):** lượt **không cọc** không còn ghi "Bên A được giữ lại 2.000.000 đồng". Nay ghi "Bên B không phải đặt cọc bằng tiền", nhắc phạt nguội sau khi trả xe vẫn do Bên B chịu, và chính sách hủy chỉ còn hoàn tiền thuê. Lượt có cọc ít hơn mức cài đặt thì giữ tối đa bằng tiền cọc. Mẫu dựng sẵn tự cập nhật; hợp đồng đã in trước đó giữ nguyên — in lại nếu cần.
- Đổi sang xe khác trong form Đặt xe: tiền cọc tự theo xe mới (trước đây giữ mức cọc của xe chọn đầu tiên), trừ khi đã sửa tay.

## [0.2.9] - 2026-10-08

### Mới
- **Gửi khách thông tin sau khi giao xe, nhận xe, quyết toán** — nút **Gửi khách** trên trang lượt thuê soạn sẵn phiếu (ảnh hoặc tin nhắn chữ) để gửi qua Zalo/Messenger:
  - *Giao xe*: giờ nhận, **giờ hẹn trả**, ODO, mức xăng/pin, được đi tới ODO bao nhiêu, phụ kiện kèm theo, vết có sẵn, tiền đã trả / còn phải trả, cọc đã nhận.
  - *Nhận xe*: giờ trả (trễ bao lâu), số km đã đi, **phụ kiện thiếu và hư hỏng mới**, từng khoản phụ phí, phần sẽ trừ vào cọc.
  - *Quyết toán*: các khoản phí, phần trừ vào cọc, đã hoàn cọc, **số cọc giữ chờ phạt nguội đến ngày nào**.
  - Ảnh phiếu kèm được ảnh xe lúc giao/nhận và **mã QR chuyển khoản** đúng số tiền khách còn phải trả.
- **Xe điện: chính sách sạc pin** — trong **Sửa xe** có mục **Sạc pin**: số lượt sạc miễn phí cho chuyến đến 2 ngày (mặc định 1), từ ngày thứ 3 mỗi ngày thêm 1 lượt (3 ngày: 2 lượt, 5 ngày: 4 lượt…). Sạc quá số lượt thì tính phí mỗi lượt cắm-rút sạc (mặc định 30.000đ, chỉnh riêng từng xe). Đổi giá chỉ áp cho lượt đặt mới.
  - Hiện trên ảnh và tin nhắn chia sẻ thông tin xe / bảng giá (ô tick "Phí sạc (xe điện)").
  - Hợp đồng dựng sẵn ghi rõ số lượt sạc miễn phí của chuyến (mẫu tự cập nhật). Mẫu Word riêng của bạn: thêm `{#co_sac}{gia.sac}{/co_sac}` nếu muốn in.
  - **Nhận xe**: nhập số lượt sạc trong chuyến, app tự tính phụ phí sạc.
  - Xe điện đang có: mở **Sửa xe**, kiểm tra mục Sạc pin (app điền sẵn 1 lượt / 30.000đ) rồi bấm Lưu.

## [0.2.8] - 2026-10-08

### Cải tiến
- **Lịch xe: bấm vào ô ngày là điền sẵn giờ nhận và giờ trả** — trước đây chỉ chọn sẵn xe, ngày bắt đầu thuê vẫn phải nhập lại. Nay form Đặt xe mở ra với đúng ngày đã bấm, nhận xe lúc 8:30 sáng, thuê 1 ngày. Bấm vào hôm nay thì giờ nhận là sớm nhất có thể (sau 1 tiếng).
- **Tự né lịch của xe**: ngày đó lượt trước trả xe trong ngày thì giờ nhận tự lùi sau giờ trả + thời gian dọn xe; vướng lượt kế tiếp thì giờ trả tự kéo sớm cho kịp. Form ghi rõ lý do ngay dưới ô giờ, ví dụ "Nhận 18:00 11/10: sau khi lượt HD-2026-0004 trả xe lúc 16:00 + 120 phút dọn xe".
- **Máy tính: giữ chuột kéo ngang trên hàng xe để chọn nhiều ngày** — khung xanh hiện số ngày đang chọn, thả chuột là mở form thuê đủ số ngày đó. Bấm Esc để hủy.
- Xe đang quá hạn chưa trả: form Đặt xe nhắc "Xe chưa về … gọi khách trước khi chốt giờ nhận".
- **Giờ nhận xe mặc định chỉnh được** trong **Cài đặt → Giá & quy định** (mặc định 8:30).
- Ô ngày đã qua trên Lịch xe không bấm được nữa (tránh đặt nhầm vào ngày cũ).

## [0.2.7] - 2026-10-07

### Cải tiến
- **Thêm/sửa xe: chọn hãng và dòng xe từ danh sách** — VinFast đứng đầu, sau đó Toyota, Hyundai, Kia, Mitsubishi, Honda, Mazda, Ford… Chọn hãng thì chỉ hiện các dòng xe của hãng đó; xe chưa có trong danh sách thì chọn "Khác (tự nhập)". Chọn dòng xe điện (VinFast VF, BYD…) thì nhiên liệu tự chuyển sang "Điện".

### Sửa
- Ô năm sản xuất không còn hiện dấu chấm như số tiền (2022 thay vì 2.022).
- Hộp thoại "Thêm khách mới" trên máy tính: nút "Lưu & chọn khách này" nổi gọn ở góc dưới, không còn dải nền xám kéo dài.

## [0.2.6] - 2026-10-07

### Cải tiến
- **Nút "Hủy lượt" để ngay ngoài trang lượt thuê** (dưới nút Giao xe trên điện thoại, cạnh nút Giao xe trên máy tính) — không còn phải mở menu ⋯. Bấm nhầm không sao: phải nhập lý do và bấm xác nhận mới hủy.
- Hộp thoại hủy ghi rõ: giờ hẹn nhận xe, lúc hủy (trước giờ nhận xe bao lâu), tiền cọc khách đã đặt, và kết luận to rõ **"Khách MẤT CỌC …"** hay **"Khách được HOÀN ĐỦ …"** kèm câu chính sách hủy.
- **Tin nhắn gửi khách** soạn sẵn (thời điểm hủy, chính sách, tiền giữ lại / hoàn lại, lời xin thông cảm) — bấm "Gửi / chép tin nhắn cho khách" để gửi qua Zalo.

## [0.2.5] - 2026-10-07

### Mới
- **Khách hủy sát giờ thì mất cọc**: chính sách hủy mới trong **Cài đặt → Giá & quy định** — hủy trong vòng bao nhiêu giờ trước giờ nhận xe (hoặc không đến lấy xe) thì khách mất bao nhiêu % tiền cọc. Mặc định 72 giờ / 100%, chỉnh theo quy định của cửa hàng.
- Bấm **Hủy lượt thuê**: app cho biết còn bao lâu tới giờ nhận xe, tự gợi ý số tiền giữ lại theo chính sách (vẫn chỉnh được: giữ hết, hoàn hết, giữ một phần) và số tiền phải hoàn cho khách; tích "Đã hoàn tiền cho khách ngay" để ghi luôn phiếu hoàn (chuyển khoản/tiền mặt), hoặc hoàn sau bằng nút Hoàn cọc / Hoàn tiền thuê.
- Tiền cọc giữ lại ghi thành khoản **"Phí hủy (mất cọc)"** và được tính vào doanh thu tháng hủy; sổ tiền của lượt đã hủy về 0, không còn treo "Cọc đang giữ".
- Hợp đồng dựng sẵn có thêm điều khoản hủy thuê theo đúng chính sách đã cài (mẫu tự cập nhật). Mẫu Word riêng của bạn: thêm biến `{tien.chinh_sach_huy}` nếu muốn in.
- Trang Đặt xe mới nhắc chính sách hủy ngay chỗ nhận cọc, để báo trước cho khách.

## [0.2.4] - 2026-10-07

### Cải tiến
- **Lịch xe trên điện thoại vuốt ngang được**: vuốt trái/phải để xem các ngày, cột biển số đứng yên, mỗi lần vuốt dừng gọn vào một ngày. Gần hết thì tự nạp thêm 4 tuần, vuốt tiếp không giới hạn. Nút ‹ › nhảy 1 tuần, "Hôm nay" cuộn về hôm nay.
- Ngày trên lịch rõ hơn: mỗi ngày một cột đủ rộng, không còn chữ ngày dính vào nhau. Biển số dài tự xuống dòng, không tràn ra ngoài.

## [0.2.3] - 2026-10-07

### Sửa
- **Điện thoại: các trang không còn bị tràn ra ngoài màn hình** (khung và ô nhập liệu bị cắt mất bên phải). Gặp ở Tổng quan, Đặt xe mới, Xe, hồ sơ khách và Mẫu hợp đồng — do dòng chữ dài (giá tháng, tên khách, danh sách tiện nghi) kéo rộng cả trang. Nay dòng dài tự xuống dòng hoặc rút gọn bằng "…".
- Danh sách hợp đồng & biên bản trong lượt thuê, danh sách mẫu hợp đồng và thẻ xe đang bảo dưỡng: tên không còn bị bóp mỗi chữ một dòng — các nút tự xuống hàng dưới khi chật.
- Đặt xe mới: dòng thông tin xe hiện đủ cả giá ngày và giá tháng.
- Laptop màn nhỏ / iPad xoay ngang: Đặt xe mới, chi tiết lượt thuê, chi tiết xe và Cài đặt chỉ chia nhiều cột khi đủ rộng, không còn ô nhập bị bóp hẹp.

## [0.2.2] - 2026-10-07

### Sửa
- **iPhone: ô chọn ngày giờ bị tràn ra ngoài khung** (giờ nhận/trả xe khi đặt xe, ngày lễ Tết trong Giá & quy định…). Lỗi này còn làm cả trang bị thu nhỏ — thanh tiêu đề hụt một khoảng bên phải — và mỗi lần chạm vào ô nhập là màn hình tự phóng to. Nay các ô nằm gọn trong khung, trang không còn tự phóng to khi nhập liệu (vẫn chụm hai ngón để phóng to được).
- Phụ thu lễ, Tết: hai ô ngày có nhãn **Từ ngày / Đến ngày**, không còn là hai ô trống khó phân biệt trên điện thoại.

## [0.2.1] - 2026-10-06

### Cải tiến
- **Ghi phạt nguội thủ công thông minh hơn**: chọn xe từ danh sách đội xe (vẫn có "Biển khác" để nhập tay). Vừa chọn giờ vi phạm là app tra ngược lịch sử thuê và hiện ngay người đang giữ xe lúc đó — tên, SĐT, CCCD, mã hợp đồng, giờ giao/nhận, lái phụ — và tự gắn hồ sơ vào khách đó khi lưu.
- Vi phạm sát giờ giao/nhận xe có cảnh báo đối chiếu ảnh và biên bản. Xe ở bãi lúc đó thì gợi ý các lượt thuê kề trước/sau (trong 6 giờ) để chọn nếu giờ trên thông báo bị lệch. Lượt đặt chưa ghi giao xe, xe đang bảo dưỡng/sửa chữa cũng được báo rõ.
- Bấm vào thẻ khách để gắn hoặc bỏ gắn; mở lại hồ sơ cũ không tự đổi khách đã gắn.

## [0.2.0] - 2026-10-06

### Mới
- **Thuê theo tháng**: mỗi xe có giá tháng và giới hạn km/tháng. App tự chọn cách tính rẻ hơn cho khách (theo ngày hay theo tháng dương lịch); ngày lẻ tính bằng giá tháng ÷ 30; thuê gần tháng mà tính ngày đắt hơn thì tự áp giá 1 tháng. Nút chọn nhanh 1 / 3 / 6 tháng khi đặt xe, gia hạn nhanh +1 ngày / +1 tuần / +1 tháng. Giá tháng có trong hợp đồng và ảnh/tin nhắn chia sẻ bảng giá.
- **Kiểm tra phạt nguội chỉ cần biển số**: chọn xe → Kiểm tra, mỗi vi phạm tìm được tự hiện người đang giữ xe lúc đó, bấm "Ghi hồ sơ" một lần. Dịch vụ tra cứu tự động lỗi thì chép biển số, mở trang chính thức của Cục CSGT, dán kết quả vào app — app tự đọc giờ vi phạm. Tra theo giờ (khi có thông báo giấy) chuyển thành mục phụ.
- **Tự kiểm tra phạt nguội cả đội xe** mỗi ngày hoặc mỗi tuần: vi phạm mới tự ghi hồ sơ và báo Telegram kèm tên khách.

### Sửa
- Giao diện tối: ô chọn (dropdown) bị nền trắng chữ trắng — nay có nền tối, đủ tương phản; menu, ô tìm nhanh, danh sách chọn khách nổi rõ trên nền; dòng đang chọn dễ thấy; chữ đỏ/xanh/vàng sáng hơn; thông báo đổi màu theo giao diện.
- Ô chọn thiếu mũi tên và bị cắt chữ.

## [0.1.0] - 2026-10-06

Bản đầu tiên.

### Tính năng
- **Khách hàng**: quét QR trên căn cước để điền form, ảnh CCCD/GPLX, báo trùng hồ sơ, danh sách đen, lịch sử thuê.
- **Xe**: bảng giá (ngày, cuối tuần, giờ lẻ, giới hạn km), hạn đăng kiểm/bảo hiểm/phí đường bộ, mốc bảo dưỡng, lịch gara.
- **Phụ kiện trên xe**: danh mục dựng sẵn ~30 món (cảm biến áp suất lốp, camera, sạc dự phòng, nước hoa…), tìm không dấu và theo tên gọi khác, gợi ý theo xe cùng dòng / cả đội / xe điện, chép từ xe khác, áp cho cả đội. Phụ kiện tự vào checklist giao/nhận và hợp đồng; nhận xe thiếu món nào thì tự đề xuất khoản đền bù.
- **Chia sẻ bảng giá cho khách**: ảnh bảng giá từng xe hoặc cả đội (giá, tiện nghi, phụ thu lễ Tết sắp tới, thủ tục, số liên hệ) và tin nhắn chữ để dán Zalo — gửi qua nút chia sẻ của điện thoại.
- **Đặt xe**: báo giá trực tiếp, thấy xe trống, chặn trùng lịch, cảnh báo GPLX/danh sách đen/phạt nguội còn nợ, lái phụ, cọc, tài sản thế chấp.
- **Hợp đồng tự động**: 3 mẫu Word dựng sẵn, xuất Word + PDF, lưu ảnh bản đã ký. Tải mẫu Word của riêng bạn lên được.
- **Giao / nhận xe** trên điện thoại: ODO, xăng, 6 khung ảnh đóng dấu giờ, vết trầy, giấy tờ kèm theo, chữ ký khách; tự tính phí trễ giờ, vượt km.
- **Quyết toán**: cấn trừ cọc, giữ một phần cọc chờ phạt nguội và nhắc hoàn; mã VietQR đúng số tiền.
- **Phạt nguội**: tra ngược biển số + giờ vi phạm ra người giữ xe; ghi hồ sơ vi phạm, trừ vào cọc.
- **Lịch xe** dạng timeline, **Tổng quan** với việc cần làm, doanh thu tháng, tỉ lệ lấp đầy.
- **Thông báo Telegram** và bản tin buổi sáng.
- **Sao lưu** hằng đêm + gửi Telegram có mã hóa; khôi phục trên giao diện.
- **Cập nhật trong app**: cập nhật một chạm, tự cập nhật ban đêm, tự quay về khi bản mới lỗi, quay về bản cũ kèm dữ liệu.
- Quản trị / nhân viên, nhật ký thao tác, giao diện sáng/tối, cài lên màn hình điện thoại.
