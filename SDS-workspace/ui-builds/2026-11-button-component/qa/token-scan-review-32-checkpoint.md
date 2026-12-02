# Phân loại token scan Button — 30/11/2026

**Chấp nhận có bằng chứng; không phải zero-findings PASS.** Scanner thực tế có 32 findings (31 HARDCODED + 1 NOT-IN-TOKEN), 0 allowlist.

| Phân loại | Số | Cơ sở chấp nhận |
| --- | ---: | --- |
| Định nghĩa token A/B | 11 | Bootstrap Light tại nơi khai báo biến canonical để chạy độc lập; property vẫn dùng var(). |
| Giá trị node quan sát được | 15 | 10 occurrence gate E, 3 remote chưa có snapshot, 2 paint chưa bind; giữ raw trace, không chuẩn hóa hoặc tự phê duyệt token. |
| Host demo riêng | 5 | Nền/chữ/cỡ chữ/viền chỉ thuộc demo.css; #EAECF0 khớp neutral/300 gate B. |
| Parser false positive | 1 | #NaNNaNff do regex đọc template JS; không tồn tại trong CSS render. |

Đã kiểm hash host c7ba75128013dbf4e459585e65c60a2c937c98c7508a82c1613679bd1564e468; renderer, source input và CSS sản phẩm không đổi vì sửa màu viền host. Chi tiết từng finding và binding nằm trong token-scan-review.json; raw scan còn nguyên ở token-scan-final.json. Gate E/remote/unbound là giới hạn nguồn được công khai, không phải token sản phẩm được phát hành.
