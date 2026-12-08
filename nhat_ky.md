# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `8bfa330` | Auto (Codex) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân `filterByStatus`; 3 test phần A qua. Kiểm tra thêm `' Done '` chỉ ra việc đã xong; `ACTIVE`, status thiếu/null/số/không hợp lệ và `done: 'false'` cho kết quả đúng; danh sách gốc không đổi. |
| 2 | B | `ae46905` | Auto (Codex) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa `src/report.js`; 2 test phần B và test tiêu đề đếm quá hạn qua. Kiểm tra thêm hạn rỗng/thiếu/ngày sai, `done: 'false'`, tên trống và `now` không hợp lệ. |
| 3 | C | `7e07b10` | Auto (Codex) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ sửa thân `renameTask`; 3 test phần C qua. Kiểm tra thêm tiêu đề sai kiểu/rỗng, độ dài 60/61, mã không tồn tại và danh sách gốc không đổi. |
| - | D | `4057440` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Diff chỉ dựng ba thẻ và lấy số lượng qua `filterByStatus`; hai test phần D qua. Kiểm tra thêm status `ACTIVE`, status không hợp lệ, `done: 'false'` và danh sách đầu vào không đổi. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Hãy triển khai riêng Phần A trong `src/filters.js`, hàm `filterByStatus(tasks, status)`. Chuẩn hóa `status` bằng cách bỏ khoảng trắng ở hai đầu và chuyển chữ thường; chỉ chấp nhận `all`, `active` và `done`. Nếu `status` bị thiếu, không phải chuỗi hoặc không khớp ba giá trị này thì xử lý như `all`, không ném lỗi. Một việc chỉ được xem là đã xong khi `done === true`; các giá trị khác đều là chưa xong. Luôn trả về một mảng mới, giữ thứ tự ban đầu và không sửa danh sách hay các việc đầu vào. Không thay đổi tệp ngoài phạm vi. Sau khi làm, đọc diff, chạy `npm test` và báo rõ tệp đã sửa cùng số test qua/lỗi.

### Lượt 2

Hãy triển khai riêng Phần B trong `src/report.js`, hàm `countOverdueByAssignee(tasks, now)`. Chỉ tính việc chưa xong (`done !== true`) có hạn dạng `YYYY-MM-DD` sớm hơn ngày hiện tại theo giờ máy; hạn đúng hôm nay, hạn rỗng, `null` hoặc không có trường `due` đều không được tính. Dùng ngày lịch địa phương của chính thời điểm `now`, không chuyển chuỗi hạn qua UTC. Chuẩn hóa tên người phụ trách bằng cách bỏ khoảng trắng hai đầu; nếu tên thiếu, `null` hoặc rỗng thì dùng khóa `Chưa giao`. Trả về object chỉ có người có ít nhất một việc quá hạn, hoặc `{}` nếu không có. Nếu `now` không phải thời điểm hợp lệ, ném `Error` với thông báo chính xác `Thời điểm không hợp lệ`. Không sửa dữ liệu đầu vào hoặc tệp ngoài phạm vi. Sau khi làm, đọc diff, chạy `npm test` và báo tệp đã sửa cùng số test qua/lỗi.

### Lượt 3

Hãy triển khai riêng Phần C trong `src/tasks.js`, hàm `renameTask(list, id, newTitle)`. `newTitle` phải là chuỗi; sau khi bỏ khoảng trắng hai đầu, tiêu đề không được rỗng và không được dài hơn 60 ký tự. Dùng thông báo lỗi chính xác: `Tiêu đề phải là chuỗi khác rỗng`, `Tiêu đề tối đa 60 ký tự` hoặc `Không có việc <id>` khi không tìm thấy mã việc. Khi thành công, trả về một mảng mới, chỉ đổi tiêu đề của việc khớp `id`, giữ nguyên các trường còn lại và không sửa danh sách ban đầu. Khi lỗi, danh sách ban đầu cũng phải giữ nguyên. Chỉ sửa tệp trong phạm vi. Sau khi làm, đọc diff, chạy `npm test` và báo tệp đã sửa cùng số test qua/lỗi.
