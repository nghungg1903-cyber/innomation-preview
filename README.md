# innomation.vn

Website chính thức của Innomation (AgentFlow), web tĩnh chạy trên VPS 125.212.218.205 qua nginx.

- Trang tĩnh: thư mục gốc (`index.html`, `blog/`, `tuyen-dung/`, `ung-dung/`…), dùng chung `g5/`.
- Nội dung Sanity (project `vns1pmqd`, dataset `production`): `tools/build-content.mjs` sinh trang chi tiết bài viết `blog/<slug>/`, tin tuyển dụng `tuyen-dung/<slug>/`, `g5/insight.json`, `g5/blogs.json`, `g5/jobs.json`, `sitemap.xml`, `llms.txt`. Trên VPS, timer `innomation-content.timer` chạy lại mỗi 2 phút.
- Form: Đặt lịch Demo / Tư vấn, đăng ký nhận bài viết (FormSubmit AJAX) và ứng tuyển kèm CV (FormSubmit multipart, CC bộ phận tuyển dụng) gửi về hung.nguyen@innomation.vn.
- GA4 `G-BWWY8WS136`, nút gọi / Messenger nổi: `g5/sys/site.js`.
- API AgentFlow → Sanity (`/api/agentflow/*`) vẫn do Next.js cũ ở `/opt/innomation-web` phục vụ; nginx chỉ chuyển tiếp đường dẫn này.
- Cấu hình máy chủ: `infra/nginx/innomation-vn.conf` (kèm chuyển hướng 301 từ đường dẫn web cũ), `infra/systemd/`.

Deploy: `bash tools/deploy.sh` (thêm `--infra` khi đổi cấu hình nginx / timer).
Chạy thử nội dung Sanity tại máy: `node tools/build-content.mjs`.
