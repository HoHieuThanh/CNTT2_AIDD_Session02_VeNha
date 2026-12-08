# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `8bfa330` | Auto (Codex) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân `filterByStatus`; 3 test phần A qua. Kiểm tra thêm `' Done '` chỉ ra việc đã xong; `ACTIVE`, status thiếu/null/số/không hợp lệ và `done: 'false'` cho kết quả đúng; danh sách gốc không đổi. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Hãy triển khai riêng Phần A trong `src/filters.js`, hàm `filterByStatus(tasks, status)`. Chuẩn hóa `status` bằng cách bỏ khoảng trắng ở hai đầu và chuyển chữ thường; chỉ chấp nhận `all`, `active` và `done`. Nếu `status` bị thiếu, không phải chuỗi hoặc không khớp ba giá trị này thì xử lý như `all`, không ném lỗi. Một việc chỉ được xem là đã xong khi `done === true`; các giá trị khác đều là chưa xong. Luôn trả về một mảng mới, giữ thứ tự ban đầu và không sửa danh sách hay các việc đầu vào. Không thay đổi tệp ngoài phạm vi. Sau khi làm, đọc diff, chạy `npm test` và báo rõ tệp đã sửa cùng số test qua/lỗi.
