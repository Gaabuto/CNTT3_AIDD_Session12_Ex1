# Bài 1: Đỏ đúng lý do hay sai lý do

Họ tên: Nguyễn Trần Bảo Khánh
Lớp: CNTT3

Hà viết năm bản nháp test cho Task 1 của plan "tìm kiếm và lọc" (hàm `foldText(text)` trong `src/utils/text.js`, chưa có code). Các bản nháp nằm ở `todo-api/draft-tests/`. Đề và tiêu chí: `todo-api/docs/specs/search-and-filter.md` (tiêu chí 2 đến 6), Task 1 trong `todo-api/docs/plans/search-and-filter.md`.

**Chạy từng tệp** (đứng trong thư mục `todo-api`, Git Bash hoặc PowerShell):

```
node --test draft-tests/a-lowercase.test.js
node ../check.mjs red draft-tests/a-lowercase.test.js
```

Làm tương tự với `b-letter-d`, `c-real-titles`, `d-spaces`, `e-no-diacritics`.

## Phần A. Ghi kết quả trước khi sửa, rồi sửa

Cột "Trước khi sửa" ghi đúng một trong ba cụm: `Đỏ đúng lý do`, `Đỏ sai lý do`, `Xanh khi chưa có code`.
Cột "Dòng lỗi hoặc dấu hiệu" chép dòng lỗi thật (ví dụ `Cannot find module ...`) hoặc điều bạn thấy (ví dụ `pass 2` khi chưa có code).
Cột cuối trả lời câu của buổi 11: sau khi sửa, code `foldText` sai chỗ nào thì test này đỏ?

| Tệp | Trước khi sửa | Dòng lỗi hoặc dấu hiệu | Đã sửa gì | Code sai chỗ nào thì test này đỏ |
|---|---|---|---|---|
| a-lowercase | Đỏ đúng lý do | `Cannot find module '../src/utils/text'` | giữ nguyên | Quên đổi chữ hoa thành chữ thường, quên bỏ dấu hoặc quên đổi đ thành d; chuỗi rỗng trả `null` (kết quả của `cleanTitle`) thay vì `''` |
| b-letter-d | Đỏ sai lý do | `SyntaxError: missing ) after argument list` | Thêm dấu `)` còn thiếu ở cuối `assert.equal` của test đầu | Chỉ bỏ dấu bằng `normalize('NFD')` mà quên đổi riêng chữ đ: ra `đat phong hop tang 3`, `hop đong` |
| c-real-titles | Đỏ sai lý do | `Cannot find module '../data/task.json'` | Sửa đường dẫn thành `../data/tasks.json` | Trên tên việc thật: quên đổi chữ hoa, quên bỏ dấu (việc #1) hoặc quên đổi Đ thành d (việc #4) |
| d-spaces | Xanh khi chưa có code | `pass 2`, `fail 0` khi chưa có `src/utils/text.js`, vì test gọi `cleanTitle` có sẵn | Gọi `foldText` thay cho `cleanTitle`; kết quả mong đợi theo spec là `'dang nhap'` và `''` | Quên bỏ khoảng trắng thừa ở đầu, cuối, giữa; chỉ có khoảng trắng mà trả `null` hoặc báo lỗi thay vì `''` |
| e-no-diacritics | Đỏ đúng lý do | `Cannot find module '../src/utils/text'` | Thay `console.log` và `assert.ok` bằng `assert.equal` với `'sua loi dang nhap'` và `'viet huong dan'` | Quên bỏ dấu, hoặc quên đổi chữ hoa thành chữ thường, ví dụ trả nguyên chuỗi gốc |

Tệp nào đã đúng thì cột "Đã sửa gì" ghi `giữ nguyên`.

## Phần B. Một câu

Tệp `e-no-diacritics` đỏ đúng lý do. Vì sao vẫn phải sửa? Vì nó chỉ đỏ do chưa có tệp `text.js`; khi có tệp rồi thì `foldText` sai vẫn xanh. Test đầu chỉ `console.log`, không so gì; test sau dùng `assert.ok`, chuỗi nào khác rỗng cũng qua, kể cả khi trả nguyên `VIẾT HƯỚNG DẪN`. Phải so bằng `assert.equal` với giá trị viết tay từ spec thì test mới bắt được code sai.

## Tự kiểm trước khi nộp

- [x] Không tạo `src/utils/text.js` (bài này chỉ sửa test, code là việc của agent ở buổi sau).
- [x] Không xóa test nào trong năm tệp; không dùng `skip`, `todo`, `only`.
- [x] Đứng trong thư mục `ex1`, chạy `node check-ex1.mjs`: mọi dòng là `Đạt`.
