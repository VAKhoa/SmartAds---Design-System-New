# Đồng bộ quy tắc báo cáo chat và cập nhật GitHub

02/12/2026. Người dùng cho phép sub-agent chạy ngầm nhưng yêu cầu mọi phần việc/kết quả được báo vào đúng chat chuyên trách; đồng thời yêu cầu đưa folder lên GitHub.

- Repo thực tế: `SmartAds - SDS/`, remote `VAKhoa/SmartAds---Design-System-New`; repo cha không có remote và không thuộc lần push này.
- Được sửa: quy tắc điều phối/chat, hướng dẫn liên quan, Knowledge; chuẩn bị và build website, commit/push cập nhật repo hiện có.
- Không sửa Figma/token/component chỉ để phục vụ việc push; không reset/revert công việc đã có. Không đưa dependency/cache/secret vào commit; không force push.
- Source/Rules chạy ngầm: sở hữu AGENTS.md, agent-core.md, SESSIONS.md và các đoạn hướng dẫn/Knowledge cần đồng bộ. Báo phân công/kết quả vào chat SDS — Docs Core; không giao chat đó thực hiện cùng việc.
- Website Builder chạy ngầm: build website sau khi Source báo freeze, không sửa source ngoài lỗi build thực tế. Báo vào chat SDS — FE Website Builder.
- Rules Verifier chạy ngầm: kiểm độc lập rule mới và phạm vi commit, bí mật/file lớn/cache; báo PASS/FAIL vào chat SDS — UI QA & DESIGN AUDITOR. Chỉ ghi báo cáo trong thư mục task, không tự stage/commit/push.
- Agent Core: tổng hợp, gửi báo cáo vào chat chuyên trách; thực hiện Git sau kiểm tra. Ghi commit/branch/remote và trạng thái push thực tế khi kết thúc.
- Mức kiểm: một vòng kiểm rule/phạm vi và build; không quét lại toàn bộ UI đã kiểm ở task trước nếu không có thay đổi UI.

## Kiểm tra trước commit/push

- Source/Rules đã freeze 8 file hướng dẫn: cho phép chạy ngầm và bắt buộc Core ghi phân công + kết quả vào đúng chat hiện có; gom cập nhật, không tạo worker/chat trùng.
- Build website đạt exit 0, 20 bài / 32 trang; bằng chứng trong `build/`.
- Verifier kiểm staged snapshot đạt PASS: 3.445 thay đổi, 3.976 file trong index; không thấy cache/generated/log tạm website, đường dẫn nhạy cảm hoặc mẫu credential/signed-query phổ biến. File lớn nhất 7.339.142 bytes.
- Hai alias skill trùng được bỏ theo dõi bằng `git rm --cached`; nguồn chuẩn `skills-source/` và file local qua junction vẫn giữ nguyên. 16 file popup đã stage từ trước được bảo toàn.
- Branch phát hành cập nhật: `sds/agents-workspace-restructure`, remote `https://github.com/VAKhoa/SmartAds---Design-System-New.git`. Remote branch đã xác minh khớp HEAD nền `2729375`; push bình thường, không force. SHA và kết quả push thực tế được Agent Core báo sau khi GitHub xác nhận.
