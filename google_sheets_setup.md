# Hướng dẫn thiết lập lưu danh sách RSVP vào Google Sheets

Để website có thể tự động ghi nhận những ai đi, không đi và lời chúc của khách mời vào Google Sheets (file Excel Online của bạn), hãy làm theo 4 bước cực kỳ đơn giản dưới đây (chỉ mất khoảng 2 phút):

---

### Bước 1: Tạo Google Sheet mới
1. Truy cập vào [Google Sheets](https://sheets.google.com) và tạo một bảng tính trống mới.
2. Đổi tên bảng tính thành ví dụ: **Danh sách RSVP tốt nghiệp - Ma Văn Thọ**.
3. Tại dòng đầu tiên (dòng 1), hãy tạo các tiêu đề cột như sau để tiện theo dõi:
   * **Cột A:** Thời gian gửi
   * **Cột B:** Họ và tên
   * **Cột C:** Mối quan hệ
   * **Cột D:** Xác nhận tham dự
   * **Cột E:** Lời chúc

---

### Bước 2: Dán mã Google Apps Script
1. Trên thanh công cụ của Google Sheet, bấm vào **Tiện ích mở rộng** (Extensions) -> chọn **Apps Script**.
2. Xóa toàn bộ đoạn code mặc định đang có trong khung soạn thảo.
3. Sao chép và dán toàn bộ đoạn code dưới đây vào:

```javascript
function doGet(e) {
  return ContentService.createTextOutput("Hệ thống RSVP hoạt động bình thường! Hãy gửi yêu cầu POST từ trang web.")
                       .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheets()[0]; // Lấy trang tính (sheet) đầu tiên
    
    // Đọc tham số gửi lên từ trang web
    var name = e.parameter.name || "Ẩn danh";
    var relationship = e.parameter.relationship || "Bạn bè";
    var status = e.parameter.status || "Chưa xác nhận";
    var wishes = e.parameter.wishes || "";
    var timestamp = new Date();
    
    // Định dạng ngày giờ Việt Nam (GMT+7)
    var formattedTime = Utilities.formatDate(timestamp, "GMT+7", "dd/MM/yyyy HH:mm:ss");
    
    // Thêm một dòng mới vào sheet
    sheet.appendRow([formattedTime, name, relationship, status, wishes]);
    
    // Trả về kết quả thành công dưới dạng JSON
    return ContentService.createTextOutput(JSON.stringify({"result": "success"}))
                         .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({"result": "error", "error": error.toString()}))
                         .setMimeType(ContentService.MimeType.JSON);
  }
}
```
4. Bấm vào biểu tượng **Lưu** (hình đĩa mềm) hoặc nhấn `Ctrl + S`.

---

### Bước 3: Triển khai (Deploy) làm Web App
1. Nhìn lên góc trên bên phải trang Apps Script, bấm vào nút **Triển khai** (Deploy) -> chọn **Triển khai mới** (New deployment).
2. Tại phần cấu hình (icon bánh răng): chọn loại cấu hình là **Ứng dụng web** (Web app).
3. Điền các thông tin sau:
   * **Mô tả (Description):** RSVP tốt nghiệp
   * **Thực thi dưới danh nghĩa (Execute as):** Chọn **Tôi** (Your email - Thường mặc định sẵn).
   * **Ai có quyền truy cập (Who has access):** CHỌN **Bất kỳ ai** (Anyone). *(Lưu ý: Bắt buộc chọn "Bất kỳ ai" thì website mới gửi dữ liệu lên được).*
4. Nhấn nút **Triển khai** (Deploy).
5. Google sẽ yêu cầu bạn cấp quyền truy cập. Hãy bấm **Ủy quyền truy cập** (Authorize access) -> Chọn tài khoản Google của bạn -> Bấm **Nâng nâng cao** (Advanced) -> Chọn **Đi tới dự án không có tên (không an toàn)** / **Go to Untitled project (unsafe)** -> Bấm **Cho phép** (Allow).
6. Sau khi triển khai xong, bạn sẽ nhận được một đường link tại mục **Ứng dụng web (Web app URL)**. Nó có dạng: `https://script.google.com/macros/s/AKfycb.../exec`.
7. Hãy **Sao chép (Copy)** đường dẫn này.

---

### Bước 4: Dán link vào mã nguồn website của bạn
1. Mở file [config.js](file:///e:/graduation-invitation/src/config.js) trong dự án của bạn.
2. Tìm dòng:
   ```javascript
   GOOGLE_SHEET_URL: "YOUR_GOOGLE_SHEET_WEBAPP_URL",
   ```
3. Thay thế `"YOUR_GOOGLE_SHEET_WEBAPP_URL"` bằng đường link bạn vừa sao chép ở Bước 3. Ví dụ:
   ```javascript
   GOOGLE_SHEET_URL: "https://script.google.com/macros/s/AKfycbxxxxxxxxx/exec",
   ```
4. Lưu file lại. Bây giờ, khi khách mời bấm gửi xác nhận trên web, dữ liệu sẽ ngay lập tức được điền vào bảng Google Sheet của bạn!
