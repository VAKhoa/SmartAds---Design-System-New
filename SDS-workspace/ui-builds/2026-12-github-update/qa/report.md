# QA — cập nhật GitHub, 02/12/2026

Trạng thái: **PASS — Rules, phạm vi staged và bằng chứng build**. Core có thể stage thêm QA/brief trạng thái cuối rồi thực hiện commit/push theo quyền đã có.

Phạm vi: repo con SmartAds - SDS, toàn bộ công việc hiện có được người dùng cho phép đồng bộ. Không bao gồm repo cha. Verifier chỉ đọc Git/source và ghi trong qa của task; không stage, commit, push, Figma hoặc UI sweep.

- Rules: 8 file freeze đồng nhất quy tắc worker chạy ngầm kể cả BUILD dài; Core mirror tối thiểu phân công và kết quả vào đúng chat hiện có, gom trạng thái có ý nghĩa; không tạo worker/chat trùng, không lưu thread IDs, thiếu công cụ phải ghi pending. Canonical agent-core §2, 3 alias legacy trong SESSIONS. Diff-check scope exit 0. Bằng chứng: rules-freeze-hashes.json.
- Inventory trước stage: 3.970 paths, 227.439.226 bytes. Không có candidate cache/dependency/generated-pattern, missing path, Git symlink, tên file credential hay mẫu secret/signed-query phổ biến. Scan heuristic không bảo đảm tuyệt đối không có bí mật. Bằng chứng: working-tree-risk-inventory.json, credential-context-review.json.
- Staged cuối: 3.445 file thay đổi, tổng index 3.976 file/227.765.235 bytes. Không unmerged/Git links/path thoát repo/cache/dependency/generated JSON hoặc website-root temporary hide-figma logs. Cached credential/signed-query grep exit1 nghĩa không có filename khớp; không in giá trị bí mật. Không có sensitive filenames. Bằng chứng: staged-manifest.json, staged-review.json, final-crosscheck.json. Secret scan là heuristic có giới hạn, không audit lịch sử Git hay bảo đảm tuyệt đối không có bí mật.
- File lớn nhất: 7.339.142 bytes; không file trên 10 MiB hoặc ngưỡng 100 MiB. Hai junction local .agents/skills và .claude/skills có đích skills-source tồn tại. Core chỉ bỏ 2 alias regular-file cũ khỏi index: canonical vẫn tracked, local alias tồn tại và cùng byte canonical; verifier không đổi index. Bằng chứng: large-links.json, final-crosscheck.json.
- 16 file popup đã stage từ trước vẫn có trong index. Không coi toàn bộ dirty work là thay đổi do task này tạo. Các artifact task source/out/QA được giữ theo quyền backup toàn folder.
- 8 rules hashes không đổi sau stage; cached diff-check scope exit0. Bằng chứng: rules-freeze-hashes.json, final-crosscheck.json.
- Build PASS theo evidence Builder: source freeze đã nhận, npm run build exit0, 20 documentation pages/32 static pages; đọc ../build/website-build-result.json và log. Không lấy PASS UI task cũ làm kiểm tra mới và không chạy UI mới.

Snapshot staged trước khi ghi bằng chứng cuối không có unstaged/untracked. QA metadata được ghi sau đó trong chính task để Core stage thêm. Aggregate: aggregate.json. Commit/branch/remote/push do Core ghi nhận khi thực hiện; verifier không thực hiện hoặc khẳng định đã push.
