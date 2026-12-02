# Token review — Button interaction fix, 01/12/2026

ACCEPTED_WITH_DISCLOSED_FINDINGS:68 findings/0allowlist; giữ scanner exit1, không zero-findings claim.

| Nhóm | Occurrences | Cơ sở |
| --- | ---: | --- |
| A/B definitions | 15 | Canonical Light variables cần literal bootstrap để chạy standalone |
| Observed fallback | 46 | 31E +10NOT_FOUND +5UNBOUND; mỗi literal exact raw source node/state/binding |
| Demo host | 6 | Wrapper riêng, không là token sản phẩm |
| Parser false positive | 1 | rgba JS template bị đọc thành #NaNNaNff; CSS thực hữu hạn |

Chi tiết từng finding/node/variant/state/observed/binding ở token-review.json. Old50 chỉ thuộc bundle cũ. Không sửa snapshot, chọn token khác theo màu hoặc allowlist để né scanner.
